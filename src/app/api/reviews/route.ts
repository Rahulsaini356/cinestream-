import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  const limiter = checkRateLimit(`reviews_get_${ip}`, 60, 60000); // 60 requests per minute
  if (!limiter.success) {
    return NextResponse.json(
      { error: "Too many requests. Please wait 1 minute." },
      { status: 429 }
    );
  }

  const { searchParams } = new URL(request.url);
  const tmdbId = searchParams.get("tmdbId");
  const type = searchParams.get("type");

  if (!tmdbId || !type) {
    return NextResponse.json({ error: "Missing required parameters" }, { status: 400 });
  }

  try {
    const reviews = await prisma.review.findMany({
      where: { tmdbId, type },
      include: {
        user: { select: { id: true, name: true, image: true } }
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json(reviews, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("Fetch Reviews Error:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const limiter = checkRateLimit(`reviews_${session.user.id}`, 5, 60000);
  if (!limiter.success) {
    return NextResponse.json(
      { error: "Too many review attempts. Please wait 1 minute." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const { tmdbId, type, rating, content } = body;

    if (!tmdbId || !type || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    // Check if review already exists
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_tmdbId_type: {
          userId: session.user.id,
          tmdbId,
          type
        }
      }
    });

    // Upsert the review (Create if not exist, Update if it does)
    const review = await prisma.review.upsert({
      where: {
        userId_tmdbId_type: {
          userId: session.user.id,
          tmdbId,
          type
        }
      },
      update: {
        rating,
        content: content || null
      },
      create: {
        userId: session.user.id,
        tmdbId,
        type,
        rating,
        content: content || null
      }
    });

    // If it's a new review, award 50 points to the user
    if (!existingReview) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { points: { increment: 50 } }
      });
    }

    return NextResponse.json({ success: true, review });
  } catch (error) {
    console.error("Save Review Error:", error);
    return NextResponse.json({ error: "Failed to save review" }, { status: 500 });
  }
}
