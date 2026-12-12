import Link from "next/link";
import { CheckCircle2, Star, QrCode, Bell, Hotel } from "lucide-react";
import { site, withBase } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollRail } from "@/components/ScrollRail";
import { SplitWords } from "@/components/SplitWords";
import { HeroPhone } from "@/components/HeroPhone";
import { DriftRail } from "@/components/DriftRail";
import { ChaosToOrder } from "@/components/ChaosToOrder";
import { JourneyThread } from "@/components/JourneyThread";
import { ConciergeSection } from "@/components/ConciergeSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppFrame } from "@/components/WhatsAppFrame";

const PETALS = [
  { left: "8%", delay: "0s", dur: "12s" },
  { left: "24%", delay: "3s", dur: "14s" },
  { left: "72%", delay: "1.5s", dur: "13s" },
  { left: "88%", delay: "5s", dur: "15s" },
];

export default function HomePage() {
  return (
    <div className="relative bg-white text-[#221e17]">
      <Header />
      <ScrollRail />

      <main>
        {/* 1. #top — HERO */}
        <section id="top" className="relative overflow-hidden bg-white px-4 pb-20 pt-12 sm:px-6 lg:pt-20">
          {/* Floating petals */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {PETALS.map((p, i) => (
              <span
                key={i}
                className="petal-fall absolute top-0 h-3 w-2.5 rounded-full bg-[#e6c478]/70"
                style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur }}
              />
            ))}
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
                {site.hero.eyebrow}
              </p>

              <h1 className="font-display mt-4 text-5xl font-normal leading-[1.05] tracking-tight text-[#221e17] sm:text-6xl">
                <SplitWords words={site.hero.headlineWords} />{" "}
                <span className="font-script block pt-1 text-5xl text-[#f07818] sm:text-6xl">
                  {site.hero.headlineScript}
                </span>
              </h1>

              <p className="font-sans-ui mt-6 max-w-xl text-base leading-relaxed text-[#5c564b] sm:text-lg">
                {site.hero.sub}
              </p>

              <ul className="font-sans-ui mt-6 space-y-2.5 text-sm text-[#221e17]">
                {site.hero.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f07818]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={site.hero.primaryCta.href}
                  prefetch={false}
                  className="btn-shine font-sans-ui rounded-full bg-[#f07818] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#d4650e]"
                >
                  {site.hero.primaryCta.label}
                </Link>
                <Link
                  href={site.hero.secondaryCta.href}
                  prefetch={false}
                  className="font-sans-ui rounded-full border border-[#221e17]/20 px-6 py-3.5 text-sm font-semibold text-[#221e17] transition hover:border-[#221e17]"
                >
                  {site.hero.secondaryCta.label}
                </Link>
              </div>

              <div className="font-sans-ui mt-6 flex flex-wrap items-center gap-4 text-xs text-[#5c564b]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#22c55e]" />
                  {site.hero.liveCount}
                </span>
                <span>·</span>
                <span>{site.hero.note}</span>
              </div>
            </div>

            <HeroPhone />
          </div>
        </section>

        {/* 2. #demos — TEMPLATES DRIFT RAIL */}
        <section id="demos" className="sheet-section bg-[#fbf9f3] px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — Templates
            </p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-4xl font-normal text-[#221e17] sm:text-5xl">
                <SplitWords words={["Crafted", "invitations", "for", "every", "tradition."]} />
              </h2>
              <Link href="/templates/" prefetch={false} className="font-sans-ui text-sm font-semibold text-[#d4650e] hover:underline">
                View all {site.templates.length} templates →
              </Link>
            </div>

            <div className="mt-10">
              <DriftRail>
                {site.templates.map((tpl) => {
                  const href = tpl.external ? tpl.previewUrl : withBase(tpl.previewUrl);
                  return (
                    <a
                      key={tpl.slug}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[#221e17]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative h-[320px] overflow-hidden bg-[#141e19]">
                        <img
                          src={withBase(tpl.image)}
                          alt={tpl.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="font-sans-ui absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#221e17]">
                          {tpl.tone}
                        </span>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display text-xl font-medium text-[#221e17]">{tpl.name}</h3>
                          <span className="font-sans-ui text-xs font-semibold text-[#d4650e]">{tpl.price}</span>
                        </div>
                        <div className="font-sans-ui mt-1.5 flex items-center gap-1 text-xs text-[#5c564b]">
                          <Star className="h-3.5 w-3.5 fill-[#f07818] text-[#f07818]" />
                          <span className="font-semibold text-[#221e17]">{tpl.rating}</span>
                          <span>({tpl.reviews})</span>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </DriftRail>
            </div>
          </div>
        </section>

        {/* 3. #features — CHAOS TO ORDER */}
        <section id="features" className="sheet-section bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — {site.chaosToOrder.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
              <SplitWords words={site.chaosToOrder.titleWords} />
            </h2>
            <p className="font-sans-ui mt-4 text-base text-[#5c564b]">{site.chaosToOrder.lede}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {site.chaosToOrder.chips.map((c) => (
                <span
                  key={c}
                  className="font-sans-ui rounded-full border border-[#221e17]/15 bg-[#fbf9f3] px-3.5 py-1.5 text-xs font-medium text-[#221e17]"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
              <ChaosToOrder />

              <div className="space-y-4">
                {site.chaosToOrder.rows.map((r) => (
                  <div
                    key={r.num}
                    className="flex gap-4 rounded-2xl border border-[#221e17]/10 bg-[#fbf9f3] p-5"
                  >
                    <span className="font-title text-sm font-semibold text-[#f07818]">{r.num}</span>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[#221e17]">{r.title}</h3>
                      <p className="font-sans-ui mt-1 text-sm leading-relaxed text-[#5c564b]">{r.desc}</p>
                    </div>
                  </div>
                ))}
                <Link
                  href="/features/"
                  prefetch={false}
                  className="font-sans-ui inline-block pt-2 text-sm font-semibold text-[#d4650e] hover:underline"
                >
                  Explore all guest management features →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. #whatsapp — ON WHATSAPP */}
        <section id="whatsapp" className="sheet-section bg-[#fbf9f3] px-4 py-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
                — {site.whatsapp.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
                <SplitWords words={site.whatsapp.titleWords} />
              </h2>
              <p className="font-sans-ui mt-4 text-base leading-relaxed text-[#5c564b]">
                {site.whatsapp.lede}
              </p>

              <div className="mt-8 space-y-4">
                {site.whatsapp.steps.map((st) => (
                  <div key={st.num} className="font-sans-ui flex gap-4 rounded-xl border border-[#221e17]/10 bg-white p-4 text-sm">
                    <span className="font-title font-semibold text-[#f07818]">{st.num}</span>
                    <span>
                      <b className="text-[#221e17]">{st.bold}</b> — {st.text}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/whatsapp/"
                prefetch={false}
                className="font-sans-ui mt-6 inline-block text-sm font-semibold text-[#d4650e] hover:underline"
              >
                See how WhatsApp invites work →
              </Link>
            </div>

            <WhatsAppFrame />
          </div>
        </section>

        {/* 5. #how — END TO END JOURNEY THREAD */}
        <section id="how" className="sheet-section bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — {site.journey.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
              <SplitWords words={site.journey.titleWords} />
            </h2>
            <p className="font-sans-ui mt-4 max-w-2xl text-base text-[#5c564b]">{site.journey.lede}</p>

            <JourneyThread />
          </div>
        </section>

        {/* 6. #day — WEDDING DAY */}
        <section id="day" className="sheet-section bg-[#fbf9f3] px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — Wedding day
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
              <SplitWords words={["Calm", "welcome", "at", "every", "gate."]} />
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {site.dayCards.map((card, i) => {
                const Icon = i === 0 ? QrCode : i === 1 ? Hotel : Bell;
                return (
                  <div key={card.kicker} className="flex flex-col justify-between rounded-2xl border border-[#221e17]/10 bg-white p-6 shadow-sm">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-title text-[11px] uppercase tracking-[0.14em] text-[#b9902f]">
                          {card.kicker}
                        </span>
                        <Icon className="h-5 w-5 text-[#f07818]" />
                      </div>
                      <h3 className="font-display mt-3 text-2xl font-medium text-[#221e17]">{card.title}</h3>
                      <p className="font-sans-ui mt-2 text-sm leading-relaxed text-[#5c564b]">{card.desc}</p>
                    </div>
                    <span className="font-sans-ui mt-6 inline-block w-fit rounded-full bg-[#f07818]/10 px-3 py-1 text-xs font-semibold text-[#d4650e]">
                      {card.badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. #stories — TESTIMONIALS DRIFT RAIL */}
        <section id="stories" className="sheet-section bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — Stories
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
              <SplitWords words={["Loved", "by", "couples", "&", "parents."]} />
            </h2>

            <div className="mt-10">
              <DriftRail speed={0.35}>
                {site.stories.map((s) => (
                  <div
                    key={s.who}
                    className="w-[330px] shrink-0 rounded-2xl border border-[#221e17]/10 bg-[#fbf9f3] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-[10px] uppercase tracking-[0.14em] text-[#b9902f]">
                        {s.useCase}
                      </span>
                      <span className="font-sans-ui inline-flex items-center gap-1 text-xs font-semibold text-[#221e17]">
                        <Star className="h-3.5 w-3.5 fill-[#f07818] text-[#f07818]" />
                        {s.rating}
                      </span>
                    </div>
                    <p className="font-display mt-4 text-xl leading-relaxed text-[#221e17]">{s.quote}</p>
                    <p className="font-sans-ui mt-4 text-xs font-medium text-[#5c564b]">{s.who}</p>
                  </div>
                ))}
              </DriftRail>
            </div>
          </div>
        </section>

        {/* 8. #concierge — NIGHT SKY SECTION */}
        <ConciergeSection />

        {/* 9. #pricing — PLANS */}
        <section id="pricing" className="sheet-section bg-[#fbf9f3] px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — Plans
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
              <SplitWords words={["Start", "free.", "Upgrade", "only", "if", "you", "need."]} />
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {site.pricing.map((p) => (
                <div
                  key={p.name}
                  className={`flex flex-col justify-between rounded-2xl border p-7 ${
                    p.highlight
                      ? "border-[#f07818] bg-white shadow-xl"
                      : "border-[#221e17]/10 bg-white"
                  }`}
                >
                  <div>
                    <span className="font-title text-[11px] uppercase tracking-[0.16em] text-[#b9902f]">
                      {p.tier}
                    </span>
                    <h3 className="font-display mt-2 text-2xl font-medium text-[#221e17]">{p.name}</h3>
                    <div className="font-display mt-3 text-4xl font-semibold text-[#221e17]">{p.price}</div>
                    <p className="font-sans-ui mt-1 text-xs text-[#5c564b]">{p.tag}</p>
                    <ul className="font-sans-ui mt-6 space-y-2.5 text-sm text-[#221e17]">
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
          </div>
        </section>

        {/* 10. #faq — FAQ ACCORDION */}
        <section id="faq" className="sheet-section bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — FAQ
            </p>
            <h2 className="font-display mt-3 text-4xl font-normal text-[#221e17] sm:text-5xl">
              <SplitWords words={["Questions", "families", "ask."]} />
            </h2>
            <FaqAccordion />
          </div>
        </section>

        {/* 11. #start — FINAL CTA */}
        <section id="start" className="sheet-section bg-[#141e19] px-4 py-24 text-center text-[#fbf9f3] sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
              — Get started
            </p>
            <h2 className="font-display mt-4 text-4xl font-normal text-white sm:text-6xl">
              <SplitWords words={["Your", "wedding", "website,", "ready", "in", "minutes."]} />
            </h2>
            <p className="font-script mt-3 text-4xl text-[#f4b860]">free forever</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/create/"
                prefetch={false}
                className="btn-shine font-sans-ui rounded-full bg-[#f07818] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d4650e]"
              >
                Create free invitation
              </Link>
              <Link
                href="/templates/"
                prefetch={false}
                className="font-sans-ui rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white"
              >
                Browse templates
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
