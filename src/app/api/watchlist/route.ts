import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { inWatchlist: false },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { searchParams } = new URL(req.url);
  const movieId = searchParams.get("movieId");
  const type = searchParams.get("type");

  if (!movieId || !type) {
    return NextResponse.json(
      { inWatchlist: false },
      { status: 400, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  try {
    const existing = await prisma.watchlist.findUnique({
      where: {
        userId_movieId_type: {
          userId: session.user.id,
          movieId: String(movieId),
          type,
        },
      },
      select: { id: true },
    });

    return NextResponse.json(
      { inWatchlist: Boolean(existing) },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("Watchlist Check Error:", error);
    return NextResponse.json(
      { inWatchlist: false },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user || !session.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limiter = checkRateLimit(`watchlist_${session.user.id}`, 15, 60000);
  if (!limiter.success) {
    return NextResponse.json(
      { error: "Too many watchlist actions. Please wait 1 minute." },
      { status: 429 }
    );
  }

  try {
    const { movieId, title, poster, type } = await req.json();

    if (!movieId) {
      return NextResponse.json({ error: "Missing movieId" }, { status: 400 });
    }

    // Pre-flight check: ensure user exists in the database
    const userExists = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!userExists) {
      return NextResponse.json(
        { error: "User profile not found in current database. Please register/signup again." },
        { status: 400 }
      );
    }

    // Check if already in watchlist
    const existing = await prisma.watchlist.findUnique({
      where: {
        userId_movieId_type: {
          userId: session.user.id,
          movieId: String(movieId),
          type,
        },
      },
    });

    if (existing) {
      // Remove from watchlist and decrement points
      await prisma.$transaction([
        prisma.watchlist.delete({
          where: { id: existing.id },
        }),
        prisma.user.update({
          where: { id: session.user.id },
          data: { points: { decrement: 15 } },
        }),
      ]);
      return NextResponse.json({ message: "Removed from watchlist", added: false });
    } else {
      // Add to watchlist and increment points
      await prisma.$transaction([
        prisma.watchlist.create({
          data: {
            userId: session.user.id,
            movieId: String(movieId),
            title,
            poster,
            type,
          },
        }),
        prisma.user.update({
          where: { id: session.user.id },
          data: { points: { increment: 15 } },
        }),
      ]);
      return NextResponse.json({ message: "Added to watchlist", added: true });
    }
  } catch (error) {
    console.error("Watchlist API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
