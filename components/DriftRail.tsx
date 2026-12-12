"use client";

import { useEffect, useRef } from "react";

interface DriftRailProps {
  children: React.ReactNode;
  speed?: number;
}

export function DriftRail({ children, speed = 0.45 }: DriftRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ paused: false, dragging: false, startX: 0, startScroll: 0, dir: 1, accum: 0 });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let rafId = 0;
    const tick = () => {
      const s = stateRef.current;
      if (!s.paused && !s.dragging && rail.scrollWidth > rail.clientWidth) {
        s.accum += speed * s.dir;
        if (Math.abs(s.accum) >= 1) {
          const step = Math.trunc(s.accum);
          s.accum -= step;
          rail.scrollLeft += step;
          if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2) s.dir = -1;
          else if (rail.scrollLeft <= 1) s.dir = 1;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [speed]);

  return (
    <div
      ref={railRef}
      className="no-scrollbar flex cursor-grab gap-5 overflow-x-auto py-3 active:cursor-grabbing"
      style={{
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)",
        maskImage: "linear-gradient(90deg, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)",
      }}
      onMouseEnter={() => { stateRef.current.paused = true; }}
      onMouseLeave={() => { stateRef.current.paused = false; stateRef.current.dragging = false; }}
      onMouseDown={(e) => {
        const rail = railRef.current;
        if (!rail) return;
        stateRef.current.dragging = true;
        stateRef.current.paused = true;
        stateRef.current.startX = e.pageX - rail.offsetLeft;
        stateRef.current.startScroll = rail.scrollLeft;
      }}
      onMouseUp={() => { stateRef.current.dragging = false; stateRef.current.paused = false; }}
      onMouseMove={(e) => {
        const rail = railRef.current;
        if (!rail || !stateRef.current.dragging) return;
        e.preventDefault();
        const x = e.pageX - rail.offsetLeft;
        rail.scrollLeft = stateRef.current.startScroll - (x - stateRef.current.startX) * 1.2;
      }}
    >
      {children}
    </div>
  );
}
