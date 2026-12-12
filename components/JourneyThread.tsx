"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site.config";

export function JourneyThread() {
  const bodyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stationRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [lit, setLit] = useState<boolean[]>(site.journey.stations.map((_, i) => i === 0));
  const [trackH, setTrackH] = useState(800);

  useEffect(() => {
    const update = () => {
      const body = bodyRef.current;
      const track = trackRef.current;
      if (!body) return;
      if (track) setTrackH(track.offsetHeight);

      const rect = body.getBoundingClientRect();
      const tipY = window.innerHeight * 0.82;
      const triggerY = window.innerHeight * 0.88;
      const p = Math.min(1, Math.max(0, (tipY - rect.top) / Math.max(1, rect.height)));
      setProgress(p);

      setLit(
        stationRefs.current.map((st, idx) => {
          if (!st) return idx === 0;
          return st.getBoundingClientRect().top <= triggerY;
        })
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="mt-10">
      <div className="font-sans-ui mb-6 flex flex-wrap gap-5 text-xs text-[#5c564b]">
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm bg-[#f07818]" /> With Wedence
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="h-2.5 w-2.5 rounded-sm bg-[#2b2350]" /> With our Concierge team
        </span>
      </div>

      <div ref={bodyRef} className="relative grid grid-cols-[36px_minmax(0,1fr)] gap-4 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-6">
        {/* Track + Marigold Thread + Glowing Tip */}
        <div ref={trackRef} className="relative" aria-hidden="true">
          <div
            className="absolute bottom-2 left-1/2 top-2 w-[2px] -ml-[1px]"
            style={{ background: "repeating-linear-gradient(rgba(34,30,23,0.16) 0 5px, transparent 5px 10px)" }}
          />
          <div
            className="absolute bottom-2 left-1/2 top-2 w-[4px] -ml-[2px] origin-top rounded-full"
            style={{
              background: "repeating-linear-gradient(to bottom, #f07818 0 11px, #b9902f 11px 14px, #f4a340 14px 25px, #b9902f 25px 28px)",
              transform: `scaleY(${progress})`,
            }}
          />
          <span
            className="absolute -top-1 left-1/2 -ml-[11px] h-[22px] w-[22px] rounded-full shadow-[0_0_0_5px_rgba(240,120,24,0.16)]"
            style={{
              background: "radial-gradient(circle at 40% 35%, #ffc36b, #f07818 55%, #c95a08)",
              transform: `translateY(${progress * Math.max(0, trackH - 16)}px)`,
            }}
          />
        </div>

        {/* 7 Stations */}
        <ol className="grid gap-5">
          {site.journey.stations.map((st, idx) => {
            const active = lit[idx];
            return (
              <li
                key={st.step}
                ref={(el) => { stationRefs.current[idx] = el; }}
                className="relative grid gap-3 rounded-2xl border border-[#221e17]/10 bg-[#f6f5f2] p-5 transition-all duration-500 sm:grid-cols-[1.1fr_1fr_1fr] sm:items-center"
                style={{
                  opacity: active ? 1 : 0.25,
                  transform: active ? "translateX(0)" : "translateX(16px)",
                }}
              >
                {/* Station Bead */}
                <span
                  className={`absolute -left-[33px] top-6 h-3 w-3 rounded-full border-2 border-[#f07818] transition-transform duration-300 sm:-left-[39px] ${
                    active ? "scale-125 bg-[#f07818] shadow-[0_0_0_4px_rgba(240,120,24,0.2)]" : "bg-white"
                  }`}
                />

                <div>
                  <span className="font-title block text-[11px] uppercase tracking-[0.14em] text-[#b9902f]">
                    {st.step}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-medium text-[#221e17]">
                    {st.title}
                  </h3>
                </div>

                <div className="font-sans-ui rounded-xl border border-[#f07818]/20 bg-[#f07818]/5 p-3 text-xs leading-relaxed text-[#221e17]">
                  <b className="mb-1 block text-[10px] uppercase tracking-wider text-[#d4650e]">
                    With Wedence
                  </b>
                  {st.you}
                </div>

                <div className="font-sans-ui rounded-xl border border-[#2b2350]/15 bg-[#2b2350]/5 p-3 text-xs leading-relaxed text-[#221e17]">
                  <b className="mb-1 block text-[10px] uppercase tracking-wider text-[#2b2350]">
                    Our Team
                  </b>
                  {st.team}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
