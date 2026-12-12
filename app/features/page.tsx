import { site } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SplitWords } from "@/components/SplitWords";
import { ChaosToOrder } from "@/components/ChaosToOrder";
import { JourneyThread } from "@/components/JourneyThread";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white text-[#221e17]">
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
            — Features
          </p>
          <h1 className="font-display mt-3 text-4xl font-normal sm:text-6xl">
            <SplitWords words={["Built", "for", "every", "function", "&", "guest."]} />
          </h1>
          <p className="font-sans-ui mt-4 max-w-2xl text-base text-[#5c564b]">
            {site.chaosToOrder.lede} {site.chaosToOrder.chips.join(" · ")}.
          </p>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <ChaosToOrder />
            <div className="space-y-4">
              {site.chaosToOrder.rows.map((r) => (
                <div key={r.num} className="flex gap-4 rounded-2xl border border-[#221e17]/10 bg-[#fbf9f3] p-5">
                  <span className="font-title text-sm font-semibold text-[#f07818]">{r.num}</span>
                  <div>
                    <h2 className="font-display text-2xl font-medium">{r.title}</h2>
                    <p className="font-sans-ui mt-1 text-sm text-[#5c564b]">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fbf9f3] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-3xl font-normal sm:text-5xl">
              <SplitWords words={site.journey.titleWords} />
            </h2>
            <JourneyThread />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
