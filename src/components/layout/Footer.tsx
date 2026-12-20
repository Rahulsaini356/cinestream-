import Link from "next/link";
import { Send } from "lucide-react";
import CineLogo from "@/components/ui/CineLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#050507] border-t border-white/8 text-zinc-500 py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <CineLogo size={26} />
          <span className="text-lg font-black tracking-tight">
            <span className="text-white">Cine</span>
            <span className="gradient-accent-text">Stream</span>
          </span>
        </div>

        <p className="text-sm">
          &copy; {currentYear} CineStream. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm">
          <Link href="/terms" prefetch={false} className="whitespace-nowrap hover:text-white transition-colors">
            Terms & Conditions
          </Link>
          <Link href="/privacy" prefetch={false} className="whitespace-nowrap hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/disclaimer" prefetch={false} className="whitespace-nowrap hover:text-white transition-colors">
            Disclaimer
          </Link>
          <a
            href={process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/telegram"}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap flex items-center gap-1.5 text-zinc-400 hover:text-[#229ED9] hover:scale-105 active:scale-95 transition-all font-semibold"
          >
            <Send className="w-3.5 h-3.5" />
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
