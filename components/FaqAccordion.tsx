"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { site } from "@/config/site.config";

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mt-10 divide-y divide-[#221e17]/10 rounded-2xl border border-[#221e17]/10 bg-white">
      {site.faqs.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.q} className="px-6 py-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <span className="font-display text-xl font-medium text-[#221e17]">
                {item.q}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#221e17]/15 text-[#221e17]">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <p className="font-sans-ui mt-3 text-sm leading-relaxed text-[#5c564b]">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
