"use client";

import { useState, useEffect, type CSSProperties } from "react";
import { Snowflake } from "lucide-react";

const SNOWFLAKES = [
  // Far layer (tiny crisp distant flakes)
  { left: "4%", size: 2.5, dur: "16s", delay: "0s", op: 0.45, dir: "left", blur: false, mobile: true },
  { left: "15%", size: 2, dur: "19s", delay: "3.2s", op: 0.4, dir: "right", blur: false, mobile: false },
  { left: "27%", size: 2.5, dur: "17s", delay: "1.5s", op: 0.48, dir: "left", blur: false, mobile: true },
  { left: "39%", size: 2, dur: "20s", delay: "5s", op: 0.38, dir: "right", blur: false, mobile: false },
  { left: "51%", size: 2.5, dur: "16.5s", delay: "2.1s", op: 0.45, dir: "left", blur: false, mobile: true },
  { left: "63%", size: 2, dur: "18.5s", delay: "4.4s", op: 0.4, dir: "right", blur: false, mobile: false },
  { left: "75%", size: 2.5, dur: "17.5s", delay: "0.7s", op: 0.48, dir: "left", blur: false, mobile: true },
  { left: "87%", size: 2, dur: "19.5s", delay: "3.8s", op: 0.42, dir: "right", blur: false, mobile: false },
  // Mid layer (cozy glowing snow)
  { left: "8%", size: 4, dur: "12.5s", delay: "0.8s", op: 0.82, dir: "right", blur: false, mobile: true },
  { left: "21%", size: 4.5, dur: "11.5s", delay: "2.6s", op: 0.78, dir: "left", blur: false, mobile: false },
  { left: "33%", size: 4, dur: "13s", delay: "4.1s", op: 0.84, dir: "right", blur: false, mobile: true },
  { left: "46%", size: 4.5, dur: "11.8s", delay: "0.3s", op: 0.76, dir: "left", blur: false, mobile: false },
  { left: "58%", size: 4, dur: "12.8s", delay: "3.4s", op: 0.82, dir: "right", blur: false, mobile: true },
  { left: "70%", size: 4.5, dur: "11.2s", delay: "1.9s", op: 0.78, dir: "left", blur: false, mobile: false },
  { left: "82%", size: 4, dur: "13.2s", delay: "4.9s", op: 0.84, dir: "right", blur: false, mobile: true },
  { left: "93%", size: 4.5, dur: "12s", delay: "1.2s", op: 0.8, dir: "left", blur: false, mobile: true },
  // Foreground bokeh layer (soft cinematic depth flakes — desktop/tablet only)
  { left: "12%", size: 8, dur: "9.5s", delay: "1.4s", op: 0.32, dir: "right", blur: true, mobile: false },
  { left: "36%", size: 7, dur: "10.2s", delay: "4.2s", op: 0.28, dir: "left", blur: true, mobile: false },
  { left: "61%", size: 9, dur: "9.2s", delay: "2.3s", op: 0.3, dir: "right", blur: true, mobile: false },
  { left: "85%", size: 7.5, dur: "10.5s", delay: "0.6s", op: 0.28, dir: "left", blur: true, mobile: false },
];

const FAIRY_LIGHTS = [
  { color: "#ff4d6d", glow: "rgba(255,77,109,0.85)", dur: "2.1s", delay: "0s" },
  { color: "#ffd166", glow: "rgba(255,209,102,0.85)", dur: "2.6s", delay: "0.3s" },
  { color: "#34d399", glow: "rgba(52,211,153,0.85)", dur: "2.3s", delay: "0.7s" },
  { color: "#60a5fa", glow: "rgba(96,165,250,0.85)", dur: "2.8s", delay: "0.15s" },
  { color: "#ff4d6d", glow: "rgba(255,77,109,0.85)", dur: "2.4s", delay: "0.9s" },
  { color: "#ffd166", glow: "rgba(255,209,102,0.85)", dur: "2.0s", delay: "0.4s" },
  { color: "#34d399", glow: "rgba(52,211,153,0.85)", dur: "2.7s", delay: "1.1s" },
  { color: "#60a5fa", glow: "rgba(96,165,250,0.85)", dur: "2.2s", delay: "0.55s" },
  { color: "#ff4d6d", glow: "rgba(255,77,109,0.85)", dur: "2.5s", delay: "0.2s" },
  { color: "#ffd166", glow: "rgba(255,209,102,0.85)", dur: "2.9s", delay: "0.8s" },
  { color: "#34d399", glow: "rgba(52,211,153,0.85)", dur: "2.1s", delay: "0.45s" },
  { color: "#60a5fa", glow: "rgba(96,165,250,0.85)", dur: "2.6s", delay: "1.0s" },
  { color: "#ff4d6d", glow: "rgba(255,77,109,0.85)", dur: "2.3s", delay: "0.35s" },
  { color: "#ffd166", glow: "rgba(255,209,102,0.85)", dur: "2.5s", delay: "0.75s" },
];

const STORAGE_KEY = "cinestream_winter_fx";

export default function FestiveOverlay() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "off") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEnabled(false);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleFestive = () => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <>
      {enabled && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none overflow-hidden select-none"
        >
          {/* Top Twinkling Christmas Fairy Lights */}
          <div className="fixed top-0 inset-x-0 flex items-start justify-around px-2 h-6 opacity-90">
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            {FAIRY_LIGHTS.map((bulb, i) => (
              <div
                key={i}
                className={`flex flex-col items-center ${i % 2 === 1 ? "hidden sm:flex" : "flex"}`}
              >
                <span className="w-[1px] h-1.5 bg-white/30" />
                <span
                  className="animate-fairy-twinkle w-2 h-2 rounded-full"
                  style={
                    {
                      backgroundColor: bulb.color,
                      boxShadow: `0 0 10px 2px ${bulb.glow}`,
                      animationDelay: bulb.delay,
                      "--twinkle-dur": bulb.dur,
                    } as CSSProperties
                  }
                />
              </div>
            ))}
          </div>

          {/* 3-Layer Depth-of-Field Winter Snowfall */}
          {SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              className={`${
                flake.dir === "left" ? "animate-snow-left" : "animate-snow-right"
              } absolute -top-6 rounded-full bg-white ${
                flake.blur ? "blur-[1.5px]" : "shadow-[0_0_8px_rgba(255,255,255,0.65)]"
              } ${flake.mobile ? "block" : "hidden sm:block"}`}
              style={
                {
                  left: flake.left,
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  animationDelay: flake.delay,
                  "--snow-dur": flake.dur,
                  "--snow-op": flake.op,
                } as CSSProperties
              }
            />
          ))}

          {/* Cute Figma-Generated Snowman & Glowing Tree in Bottom-Right (desktop/tablet) */}
          <div className="hidden md:block fixed bottom-1 right-4 opacity-95">
            <div className="relative">
              {/* Warm golden star lantern aura */}
              <div className="animate-lantern-pulse absolute left-[46%] top-[44%] w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/25 blur-xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/festive/snowman-lantern.svg"
                alt=""
                width={108}
                height={108}
                decoding="async"
                className="animate-snowman-sway w-[108px] h-[108px] drop-shadow-[0_8px_18px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>

          {/* Figma-Generated Santa driving his Candy-Red Christmas Car across the bottom */}
          <div className="animate-santa-drive fixed bottom-1 sm:bottom-2 left-0">
            <div className="relative flex items-end">
              {/* Soft snow puffs trailing from rear wheel */}
              <span className="animate-snow-puff absolute left-4 bottom-2 w-3.5 h-3.5 rounded-full bg-white/70 blur-[2px]" />
              <span
                className="animate-snow-puff absolute left-1 bottom-1 w-2.5 h-2.5 rounded-full bg-sky-100/60 blur-[2px]"
                style={{ animationDelay: "0.4s" }}
              />
              {/* Animated twinkling stardust behind gifts */}
              <span className="animate-sparkle-float absolute -left-2 bottom-10 w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_10px_#fde047]" />
              <span
                className="animate-sparkle-float absolute left-2 bottom-16 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
                style={{ animationDelay: "0.6s" }}
              />
              {/* Warm headlight ground glow */}
              <div className="absolute -right-5 bottom-3 w-20 h-10 rounded-full bg-amber-200/25 blur-xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/festive/santa-car.svg"
                alt=""
                width={192}
                height={120}
                decoding="async"
                className="animate-car-bounce w-[128px] h-[80px] sm:w-[192px] sm:h-[120px] drop-shadow-[0_10px_22px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Subtle Floating Winter Toggle Pill (bottom-left) */}
      <button
        type="button"
        onClick={toggleFestive}
        title={enabled ? "Pause winter animation" : "Enable winter animation"}
        aria-label={enabled ? "Pause winter animation" : "Enable winter animation"}
        className={`fixed bottom-3 left-3 z-40 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur-xl border transition-all duration-200 cursor-pointer shadow-lg ${
          enabled
            ? "bg-[#0d0d16]/75 border-sky-400/30 text-sky-200 hover:bg-[#0d0d16]/95"
            : "bg-[#0d0d16]/60 border-white/15 text-zinc-400 hover:text-white hover:bg-[#0d0d16]/90"
        }`}
      >
        <Snowflake className={`w-3.5 h-3.5 ${enabled ? "text-sky-300 animate-spin" : "text-zinc-500"}`} style={enabled ? { animationDuration: "9s" } : undefined} />
        <span className="hidden sm:inline">{enabled ? "Winter On" : "Winter Off"}</span>
      </button>
    </>
  );
}
