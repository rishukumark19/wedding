"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/config/site.config";
import { SplitWords } from "./SplitWords";

const STARS = [
  { top: "12%", left: "15%", delay: "0s" },
  { top: "22%", left: "78%", delay: "0.7s" },
  { top: "36%", left: "88%", delay: "1.4s" },
  { top: "18%", left: "48%", delay: "2.1s" },
  { top: "68%", left: "12%", delay: "0.9s" },
  { top: "74%", left: "82%", delay: "1.8s" },
];

export function ConciergeSection() {
  const [wordIdx, setWordIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % site.concierge.rotatingWords.length);
        setFade(true);
      }, 300);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="concierge"
      className="sheet-section relative overflow-hidden bg-[#141e19] px-4 py-24 text-[#fbf9f3] sm:px-6"
    >
      {/* Twinkling stars */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star-twinkle absolute h-1.5 w-1.5 rounded-full bg-[#f4b860]"
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl">
        <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
          — {site.concierge.eyebrow}
        </p>
        <h2 className="font-display mt-3 text-4xl font-normal leading-[1.12] sm:text-5xl">
          <SplitWords words={site.concierge.title.split(" ")} />{" "}
          <span
            className="inline-block italic text-[#f4b860] transition-all duration-300"
            style={{
              opacity: fade ? 1 : 0,
              transform: fade ? "translateY(0)" : "translateY(6px)",
            }}
          >
            {site.concierge.rotatingWords[wordIdx]}
          </span>
        </h2>

        <p className="font-sans-ui mt-5 max-w-2xl text-base leading-relaxed text-[#cfd8ce]">
          {site.concierge.lede}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.concierge.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <h3 className="font-display text-2xl text-white">{item.title}</h3>
              <p className="font-sans-ui mt-2 text-sm leading-relaxed text-[#cfd8ce]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/pricing/"
            prefetch={false}
            className="btn-shine font-sans-ui rounded-full bg-[#f07818] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d4650e]"
          >
            Explore Concierge plans
          </Link>
          <a
            href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans-ui text-sm font-medium text-[#f4b860] hover:underline"
          >
            Talk to our team on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
