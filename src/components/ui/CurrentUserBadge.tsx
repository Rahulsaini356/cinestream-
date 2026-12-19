"use client";

import { useSession } from "next-auth/react";

export default function CurrentUserBadge({ userId }: { userId: string }) {
  const { data: session } = useSession();

  if (!session?.user?.id || session.user.id !== userId) {
    return null;
  }

  return (
    <span className="text-[10px] bg-red-500/20 border border-red-500/30 text-red-400 font-bold px-1.5 py-0.5 rounded-md">
      You
    </span>
  );
}
