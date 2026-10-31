import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import ProfileClient from "@/components/profile/ProfileClient";
import { unstable_cache } from "next/cache";

export const dynamic = "force-dynamic";

const getCachedTopUserId = unstable_cache(
  async () => {
    const topUser = await prisma.user.findFirst({
      orderBy: { points: "desc" },
      select: { id: true },
    });
    return topUser?.id || null;
  },
  ["leaderboard-top-user-id"],
  { revalidate: 300 } // Cache for 5 minutes
);

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id && !session?.user?.email) {
    redirect("/login");
  }

  // Find user by ID or Email (handles Google OAuth provider sub vs database ID)
  let user = await prisma.user.findFirst({
    where: {
      OR: [
        ...(session?.user?.id ? [{ id: session.user.id }] : []),
        ...(session?.user?.email ? [{ email: session.user.email }] : []),
      ],
    },
  });

  // If user authenticated but DB record is missing, auto-create to prevent login bounce
  if (!user && session?.user?.email) {
    user = await prisma.user.create({
      data: {
        email: session.user.email,
        name: session.user.name || "",
        image: session.user.image || "",
        password: "",
      },
    });
  }

  if (!user) {
    redirect("/login");
  }

  const [watchlistCount, reviewCount, topUserId] = await Promise.all([
    prisma.watchlist.count({
      where: { userId: user.id },
    }),
    prisma.review.count({
      where: { userId: user.id },
    }),
    getCachedTopUserId(),
  ]);

  const isKing = topUserId === user.id;

  return (
    <main className="min-h-screen pt-24 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <ProfileClient
        user={{
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          createdAt: user.createdAt ? user.createdAt.toISOString() : null,
          points: user.points || 0,
          watchTime: user.watchTime || 0,
          isKing,
        }}
        stats={{ watchlistCount, reviewCount }}
      />
    </main>
  );
}
