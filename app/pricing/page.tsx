import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SplitWords } from "@/components/SplitWords";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#221e17]">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
          — Plans & Pricing
        </p>
        <h1 className="font-display mt-3 text-4xl font-normal sm:text-6xl">
          <SplitWords words={["Start", "free.", "Upgrade", "only", "if", "you", "need."]} />
        </h1>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.pricing.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col justify-between rounded-2xl border p-7 ${
                p.highlight ? "border-[#f07818] bg-white shadow-xl" : "border-[#221e17]/10 bg-white"
              }`}
            >
              <div>
                <span className="font-title text-[11px] uppercase tracking-[0.16em] text-[#b9902f]">
                  {p.tier}
                </span>
                <h2 className="font-display mt-2 text-2xl font-medium">{p.name}</h2>
                <div className="font-display mt-3 text-4xl font-semibold">{p.price}</div>
                <p className="font-sans-ui mt-1 text-xs text-[#5c564b]">{p.tag}</p>
                <ul className="font-sans-ui mt-6 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f07818]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/create/"
                prefetch={false}
                className={`font-sans-ui mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                  p.highlight
                    ? "btn-shine bg-[#f07818] text-white hover:bg-[#d4650e]"
                    : "border border-[#221e17]/20 text-[#221e17] hover:border-[#221e17]"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-3xl">
          <h2 className="font-display text-3xl font-normal sm:text-4xl">Common questions</h2>
          <FaqAccordion />
        </div>
      </main>
      <Footer />
    </div>
  );
}
