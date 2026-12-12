"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "top", label: "Top" },
  { id: "demos", label: "Templates" },
  { id: "features", label: "Guests" },
  { id: "whatsapp", label: "On WhatsApp" },
  { id: "how", label: "The journey" },
  { id: "day", label: "Wedding day" },
  { id: "stories", label: "Stories" },
  { id: "concierge", label: "Concierge" },
  { id: "pricing", label: "Plans" },
  { id: "faq", label: "FAQ" },
  { id: "start", label: "Get started" },
];

export function ScrollRail() {
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDark, setIsDark] = useState(false);
  const [dotAts, setDotAts] = useState<number[]>(SECTIONS.map((_, i) => i / (SECTIONS.length - 1)));
  const topsRef = useRef<number[]>([]);

  useEffect(() => {
    const measure = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const tops = SECTIONS.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return 0;
        const prevPos = el.style.position;
        el.style.position = "static";
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY);
        el.style.position = prevPos;
        return top;
      });
      topsRef.current = tops;
      setDotAts(tops.map((t, i) => (i === 0 ? 0 : Math.min(1, Math.max(0, t / maxScroll)))));
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress(p);

      const triggerY = window.scrollY + window.innerHeight * 0.35;
      let idx = 0;
      topsRef.current.forEach((top, i) => {
        if (top <= triggerY) idx = i;
      });
      setActiveIdx(idx);

      const activeId = SECTIONS[idx]?.id;
      setIsDark(activeId === "concierge" || activeId === "start");
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      onScroll();
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const railHeight = "min(400px, 50vh)";

  return (
    <div
      className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 sm:right-5 sm:block"
      style={{ height: railHeight }}
      data-dark={isDark ? "true" : undefined}
    >
      <nav className="relative mx-auto block h-full w-[3px] rounded-full bg-[#221e17]/15" aria-label="Page sections">
        {/* Orange Fill */}
        <span
          className="absolute inset-0 origin-top rounded-full shadow-[0_0_10px_rgba(240,120,24,0.55)]"
          style={{
            background: "linear-gradient(180deg, #f07818, #d4650e)",
            transform: `scaleY(${progress})`,
          }}
        />

        {/* Sun Bead + Spinning Petals */}
        <span
          className="absolute left-1/2 top-0 h-[18px] w-[18px] -ml-[9px] -mt-[9px]"
          style={{ transform: `translateY(calc(${progress} * ${railHeight}))` }}
        >
          <span
            className="halo-pulse absolute -inset-[14px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(240,120,24,0.38), transparent 66%)" }}
          />
          <span
            className="absolute -inset-[7px] rounded-full opacity-90"
            style={{
              background: "repeating-conic-gradient(from 0deg, #f07818 0deg 15deg, transparent 15deg 45deg)",
              transform: `rotate(${progress * 900}deg)`,
              WebkitMask: "radial-gradient(circle, transparent 44%, black 49%)",
              mask: "radial-gradient(circle, transparent 44%, black 49%)",
            }}
          />
          <span
            className="absolute inset-0 rounded-full shadow-[0_0_0_2.5px_rgba(255,255,255,0.92),0_6px_16px_-4px_rgba(240,120,24,0.9)]"
            style={{ background: "radial-gradient(circle at 50% 38%, #ffdcae, #f07818 58%, #d4650e)" }}
          />
        </span>

        {/* Section Dots */}
        {SECTIONS.map((sec, idx) => {
          const state = idx < activeIdx ? "past" : idx === activeIdx ? "active" : "next";
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => window.scrollTo({ top: topsRef.current[idx] || 0, behavior: "smooth" })}
              aria-label={`Go to ${sec.label}`}
              aria-current={state === "active" ? "true" : undefined}
              className="group pointer-events-auto absolute left-1/2 -ml-[11px] -mt-[11px] grid h-[22px] w-[22px] cursor-pointer place-items-center"
              style={{ top: `${(dotAts[idx] || 0) * 100}%` }}
            >
              <span
                className={`h-[9px] w-[9px] rounded-full transition-all duration-300 ${
                  state === "active"
                    ? "scale-[1.7] bg-[#f07818] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.95),0_0_0_3px_rgba(240,120,24,0.3),0_0_14px_rgba(240,120,24,0.75)]"
                    : state === "past"
                      ? "bg-[#d4650e] shadow-[inset_0_0_0_2px_#d4650e]"
                      : "bg-white shadow-[inset_0_0_0_2px_rgba(34,30,23,0.18)] group-hover:scale-125"
                }`}
              />
              <span
                className={`font-title pointer-events-none absolute right-[24px] top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.12em] opacity-0 shadow-md transition group-hover:translate-x-0 group-hover:opacity-100 ${
                  isDark ? "bg-[#fbf9f3] text-[#221e17]" : "bg-[#221e17] text-[#fbf9f3]"
                }`}
              >
                {sec.label}
              </span>
            </button>
          );
        })}

        {/* Percentage */}
        <span
          className={`font-title absolute left-1/2 top-[calc(100%+14px)] -translate-x-1/2 text-[10px] tracking-[0.14em] tabular-nums transition-colors ${
            isDark ? "text-[#cfd8ce]" : "text-[#5c564b]"
          }`}
        >
          {Math.round(progress * 100)}%
        </span>
      </nav>
    </div>
  );
}
