"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site.config";

export function ChaosToOrder() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [counts, setCounts] = useState<number[]>(site.chaosToOrder.functions.map(() => 0));

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const trigger = () => {
      setActive(true);
      const targets = site.chaosToOrder.functions.map((f) => f.count);
      const start = performance.now();
      const dur = 950;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setCounts(targets.map((t) => Math.round(t * eased)));
        if (p < 1) requestAnimationFrame(step);
      };
      setTimeout(() => requestAnimationFrame(step), 450);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trigger();
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative min-h-[390px] overflow-hidden rounded-3xl border border-[#221e17]/10 bg-[#fbf9f3] p-5 sm:p-7"
    >
      {/* Chaotic WhatsApp bubbles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {site.chaosToOrder.bubbles.map((b, i) => (
          <span
            key={b.text}
            className={`font-sans-ui absolute rounded-2xl border border-[#221e17]/10 px-3 py-1.5 text-xs shadow-sm transition-all duration-700 ${
              b.right ? "bg-[#dcf8c6] text-[#141e19]" : "bg-white text-[#221e17]"
            }`}
            style={{
              left: b.left,
              top: b.top,
              opacity: active ? 0.18 : 0.95,
              transform: active
                ? `scale(0.84) translateY(-10px) rotate(${b.rotate})`
                : `rotate(${b.rotate})`,
              transitionDelay: `${i * 45}ms`,
            }}
          >
            {b.text}
          </span>
        ))}
      </div>

      {/* Ordered Headcount Card */}
      <div
        className="relative z-10 mx-auto mt-6 max-w-md rounded-2xl border border-[#221e17]/10 bg-white p-5 shadow-xl transition-all duration-700"
        style={{
          opacity: active ? 1 : 0,
          transform: active ? "translateY(0) scale(1)" : "translateY(24px) scale(0.96)",
          transitionDelay: "260ms",
        }}
      >
        <div className="font-sans-ui flex items-center justify-between border-b border-[#221e17]/10 pb-3 text-xs font-semibold text-[#221e17]">
          <span>Coming, per function</span>
          <span className="inline-flex items-center gap-1.5 text-[#15803d]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#22c55e]" />
            Live
          </span>
        </div>

        <ul className="mt-4 space-y-3">
          {site.chaosToOrder.functions.map((fn, idx) => (
            <li
              key={fn.name}
              className="font-sans-ui flex items-center gap-3 text-sm transition-all duration-500"
              style={{
                opacity: active ? 1 : 0,
                transform: active ? "translateX(0)" : "translateX(-12px)",
                transitionDelay: `${420 + idx * 90}ms`,
              }}
            >
              <span className="w-20 font-medium text-[#221e17]">{fn.name}</span>
              <span className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[#221e17]/10">
                <i
                  className="block h-full origin-left rounded-full bg-gradient-to-r from-[#f07818] to-[#b9902f] transition-transform duration-1000"
                  style={{
                    transform: active ? `scaleX(${fn.ratio})` : "scaleX(0)",
                    transitionDelay: `${480 + idx * 90}ms`,
                  }}
                />
              </span>
              <b className="w-9 text-right tabular-nums text-[#221e17]">{counts[idx]}</b>
            </li>
          ))}
        </ul>

        <p className="font-sans-ui mt-4 border-t border-[#221e17]/10 pt-3 text-xs text-[#5c564b]">
          12 still quiet · <b className="text-[#f07818]">reminder sent</b>
        </p>
      </div>
    </div>
  );
}
