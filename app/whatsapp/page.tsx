import { site } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SplitWords } from "@/components/SplitWords";
import { WhatsAppFrame } from "@/components/WhatsAppFrame";

export default function WhatsappPage() {
  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#221e17]">
      <Header />
      <main className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
            — {site.whatsapp.eyebrow}
          </p>
          <h1 className="font-display mt-3 text-4xl font-normal sm:text-6xl">
            <SplitWords words={site.whatsapp.titleWords} />
          </h1>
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
        </div>
        <WhatsAppFrame />
      </main>
      <Footer />
    </div>
  );
}
