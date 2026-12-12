"use client";

import { useState } from "react";
import { Play, CalendarCheck, BellRing, BedDouble, QrCode } from "lucide-react";
import { site, withBase } from "@/config/site.config";

const badgeIcons = [CalendarCheck, BellRing, BedDouble, QrCode];

export function HeroPhone() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px]">
      {/* Free Forever Ribbon */}
      <span className="font-title pointer-events-none absolute -left-5 top-5 z-30 -rotate-12 rounded-md bg-[#f07818] px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white shadow-md">
        FREE FOREVER
      </span>

      {/* Floating Badges */}
      {site.hero.floatingBadges.map((b, i) => {
        const Icon = badgeIcons[i % badgeIcons.length];
        const posClass =
          i === 0
            ? "-left-10 top-16"
            : i === 1
              ? "-right-12 top-36"
              : i === 2
                ? "-left-12 bottom-28"
                : "-right-10 bottom-12";
        return (
          <div
            key={b.label}
            className={`font-sans-ui pointer-events-none absolute z-30 hidden items-center gap-2.5 rounded-xl border border-[#221e17]/10 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:flex ${posClass}`}
          >
            <Icon className="h-4 w-4 text-[#f07818]" />
            <div className="leading-tight">
              <div className="text-[11px] font-bold text-[#221e17]">{b.label}</div>
              <div className="text-[10px] text-[#5c564b]">{b.value}</div>
            </div>
          </div>
        );
      })}

      {/* Phone Bezel */}
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[40px] border-[7px] border-[#1a2234] bg-[#0d1323] shadow-[0_28px_70px_-18px_rgba(20,30,25,0.45)]">
        {/* Speaker notch */}
        <div className="pointer-events-none absolute left-1/2 top-2.5 z-30 h-1.5 w-16 -translate-x-1/2 rounded-full bg-[#4a4134]/70" />

        {!opened ? (
          <button
            type="button"
            onClick={() => setOpened(true)}
            aria-label="Open the live invitation demo"
            className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-end overflow-hidden pb-8 text-white"
          >
            <img
              src={withBase("/landing/hero.webp")}
              alt="Live wedding invitation preview"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
            <span className="relative z-10 mb-auto mt-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e5b84b]/95 text-[#1a2234] shadow-xl transition group-hover:scale-110">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
            <span className="font-title relative z-10 text-xs uppercase tracking-[0.2em] text-white/95">
              Tap to open the invite
            </span>
          </button>
        ) : (
          <iframe
            src={withBase("/eur1/")}
            title="Live wedding invitation demo"
            className="h-full w-full border-0 bg-[#0d1323]"
          />
        )}
      </div>
    </div>
  );
}
