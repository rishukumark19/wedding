"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site.config";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#221e17]/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight text-[#221e17]">
          {site.brand.name}
          <span className="text-[#f07818]">.</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="font-sans-ui text-sm font-medium text-[#5c564b] transition hover:text-[#221e17]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/create/"
            prefetch={false}
            className="btn-shine font-sans-ui rounded-full bg-[#f07818] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d4650e]"
          >
            {site.hero.primaryCta.label}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-lg p-2 text-[#221e17] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#221e17]/10 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-sans-ui py-1.5 text-sm font-medium text-[#221e17]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/create"
              onClick={() => setOpen(false)}
              className="font-sans-ui mt-2 rounded-full bg-[#f07818] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              {site.hero.primaryCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
