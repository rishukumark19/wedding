"use client";

import { useState } from "react";
import { site } from "@/config/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CreatePage() {
  const [couple, setCouple] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [template, setTemplate] = useState(site.templates[0].name);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi! We'd like to create a wedding website.\nCouple: ${couple || "TBA"}\nDate: ${date || "TBA"}\nCity: ${city || "TBA"}\nTemplate: ${template}`;
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#fbf9f3] text-[#221e17]">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <p className="font-title text-xs uppercase tracking-[0.2em] text-[#b9902f]">
          — Create free invitation
        </p>
        <h1 className="font-display mt-3 text-4xl font-normal sm:text-5xl">
          Start your wedding website
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-[#221e17]/10 bg-white p-7 font-sans-ui text-sm shadow-sm">
          <div>
            <label className="mb-1.5 block font-semibold">Couple Names</label>
            <input
              type="text"
              value={couple}
              onChange={(e) => setCouple(e.target.value)}
              placeholder="e.g. Priya & Rahul"
              className="w-full rounded-xl border border-[#221e17]/20 px-4 py-2.5 outline-none focus:border-[#f07818]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-semibold">Wedding Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-[#221e17]/20 px-4 py-2.5 outline-none focus:border-[#f07818]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-semibold">City / Venue</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Udaipur"
              className="w-full rounded-xl border border-[#221e17]/20 px-4 py-2.5 outline-none focus:border-[#f07818]"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-semibold">Preferred Template</label>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="w-full rounded-xl border border-[#221e17]/20 px-4 py-2.5 outline-none focus:border-[#f07818]"
            >
              {site.templates.map((t) => (
                <option key={t.slug} value={t.name}>
                  {t.name} ({t.price})
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="btn-shine w-full cursor-pointer rounded-full bg-[#f07818] py-3.5 text-sm font-semibold text-white transition hover:bg-[#d4650e]"
          >
            Continue on WhatsApp →
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
