import { site } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const waHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;
  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#221e17]">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">— Contact</p>
        <h1 className="font-display mt-3 text-4xl font-normal sm:text-5xl">Get in touch</h1>
        <div className="mt-8 space-y-4 rounded-2xl border border-[#221e17]/10 bg-white p-8 font-sans-ui text-sm">
          <p>
            Email:{" "}
            <a href={`mailto:${site.contact.email}`} className="font-semibold text-[#d4650e] hover:underline">
              {site.contact.email}
            </a>
          </p>
          <p>
            WhatsApp:{" "}
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#d4650e] hover:underline">
              Message us on WhatsApp →
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
