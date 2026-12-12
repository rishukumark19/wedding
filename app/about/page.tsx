import { site } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SplitWords } from "@/components/SplitWords";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#221e17]">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">— About</p>
        <h1 className="font-display mt-3 text-4xl font-normal sm:text-6xl">
          <SplitWords words={["Built", "for", "multi-day", "Indian", "weddings."]} />
        </h1>
        <p className="font-sans-ui mt-6 text-base leading-relaxed text-[#5c564b]">
          {site.seo.description}
        </p>
      </main>
      <Footer />
    </div>
  );
}
