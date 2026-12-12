"use client";

import { useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { site, withBase } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SplitWords } from "@/components/SplitWords";

const FILTERS = ["All", "Free", "Hindu", "Nikah", "Destination", "South Indian", "Royal"];

export default function TemplatesPage() {
  const [filter, setFilter] = useState("All");

  const filtered = site.templates.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Free") return t.price === "Free";
    return `${t.tone} ${t.tag} ${t.name}`.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#221e17]">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
          — Templates
        </p>
        <h1 className="font-display mt-3 text-4xl font-normal sm:text-6xl">
          <SplitWords words={["Wedding", "invitation", "templates."]} />
        </h1>
        <p className="font-sans-ui mt-4 max-w-2xl text-base text-[#5c564b]">
          Animated, mobile-first wedding websites tailored for Indian ceremonies, regional traditions, and destination celebrations.
        </p>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`font-sans-ui cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === f
                  ? "bg-[#221e17] text-white"
                  : "border border-[#221e17]/15 bg-white text-[#5c564b] hover:border-[#221e17]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tpl) => {
            const href = tpl.external ? tpl.previewUrl : withBase(tpl.previewUrl);
            return (
              <div
                key={tpl.slug}
                className="group overflow-hidden rounded-2xl border border-[#221e17]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <a href={href} target="_blank" rel="noopener noreferrer" className="relative block h-[320px] overflow-hidden bg-[#141e19]">
                  <img
                    src={withBase(tpl.image)}
                    alt={tpl.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="font-sans-ui absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#221e17]">
                    {tpl.tone}
                  </span>
                </a>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-medium text-[#221e17]">{tpl.name}</h2>
                    <span className="font-sans-ui text-xs font-semibold text-[#d4650e]">{tpl.price}</span>
                  </div>
                  <div className="font-sans-ui mt-1.5 flex items-center gap-1 text-xs text-[#5c564b]">
                    <Star className="h-3.5 w-3.5 fill-[#f07818] text-[#f07818]" />
                    <span className="font-semibold text-[#221e17]">{tpl.rating}</span>
                    <span>({tpl.reviews})</span>
                  </div>
                  <div className="mt-5 flex gap-3">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans-ui inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#221e17]/20 py-2.5 text-xs font-semibold text-[#221e17] transition hover:border-[#221e17]"
                    >
                      View <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={withBase("/create")}
                      className="font-sans-ui inline-flex flex-1 items-center justify-center rounded-full bg-[#f07818] py-2.5 text-xs font-semibold text-white transition hover:bg-[#d4650e]"
                    >
                      Use
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
