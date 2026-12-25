"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function Preloader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const holdMs = prefersReduced ? 50 : 280;

    let removeTimer: number | undefined;
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      removeTimer = window.setTimeout(() => {
        setGone(true);
      }, 320);
    }, holdMs);

    return () => {
      window.clearTimeout(fadeTimer);
      if (removeTimer !== undefined) window.clearTimeout(removeTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden={fading}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070707] transition-all duration-300 ease-out ${
        fading ? "pointer-events-none scale-[1.01] opacity-0" : "opacity-100"
      }`}
    >
      <div className="chart-grid pointer-events-none absolute inset-0 opacity-20" />
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(235,188,79,0.6) 0%, transparent 70%)" }}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="preloader-logo">
          <Image
            src="/images/fxsarkar-logo.png"
            alt="FXSarKar"
            width={475}
            height={218}
            priority
            className="h-20 w-auto object-contain mix-blend-lighten select-none sm:h-24"
          />
        </div>

        <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/10 sm:w-56">
          <div className="preloader-bar h-full w-full origin-left bg-gradient-to-r from-[#a0680c] via-[#ebbc4f] to-[#fbe89a]" />
        </div>

        <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#ebbc4f]/85">
          Master The Market · Control The Risk
        </p>
      </div>
    </div>
  );
}
