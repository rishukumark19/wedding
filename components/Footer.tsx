import Link from "next/link";
import { site } from "@/config/site.config";

export function Footer() {
  const waHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    site.contact.whatsappMessage
  )}`;

  return (
    <footer className="bg-[#141e19] px-4 py-16 text-[#fbf9f3] sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <Link href="/" className="font-display text-3xl font-semibold text-white">
            {site.brand.name}
            <span className="text-[#f07818]">.</span>
          </Link>
          <p className="font-sans-ui mt-3 text-sm leading-relaxed text-[#cfd8ce]">
            {site.seo.description}
          </p>
          <div className="font-sans-ui mt-4 flex flex-col gap-1.5 text-sm text-[#cfd8ce]">
            <a href={`mailto:${site.contact.email}`} className="hover:text-white">
              {site.contact.email}
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="text-[#f4b860] hover:underline">
              Chat on WhatsApp →
            </a>
          </div>
        </div>

        {site.footerCols.map((col) => (
          <div key={col.heading}>
            <h4 className="font-title text-xs uppercase tracking-[0.16em] text-[#b9902f]">
              {col.heading}
            </h4>
            <ul className="font-sans-ui mt-4 space-y-2.5 text-sm text-[#cfd8ce]">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-white"
                    >
                      {link.label} ↗
                    </a>
                  ) : (
                    <Link href={link.href} prefetch={false} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="font-sans-ui mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#cfd8ce]/70">
        <span>© {new Date().getFullYear()} {site.brand.name}. All rights reserved.</span>
        <span>Built with love for Indian weddings.</span>
      </div>
    </footer>
  );
}
