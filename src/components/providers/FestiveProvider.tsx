"use client";

import dynamic from "next/dynamic";

const FestiveOverlay = dynamic(() => import("@/components/ui/FestiveOverlay"), {
  ssr: false,
});

export default function FestiveProvider() {
  return <FestiveOverlay />;
}
