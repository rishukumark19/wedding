import type { Metadata } from "next";
import { site, withBase } from "@/config/site.config";

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
};

const FONT_CLASSES = [
  "cinzel_28a327c3-module__L855HG__variable",
  "cinzel_decorative_7a6e6020-module__2_mTOq__variable",
  "cormorant_garamond_ac1b2e65-module__hFswQq__variable",
  "gelasio_2fa732a5-module__iV3Sha__variable",
  "lato_2a0d723a-module__U9vbdW__variable",
  "raleway_affbe7b-module__omE2Qa__variable",
  "great_vibes_c986248a-module__Wn_LuG__variable",
  "amiri_a3adb31-module__w_NKOq__variable",
  "italiana_9f142e12-module__RI-rUq__variable",
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={FONT_CLASSES}>
      <head>
        <link rel="stylesheet" href={withBase("/legacy-next/static/chunks/123.717til_4y.css")} />
        <link rel="stylesheet" href={withBase("/legacy-next/static/chunks/0ldlgouy~fi0x.css")} />
        <link rel="stylesheet" href={withBase("/legacy-next/static/chunks/0p6jn~4e.ku49.css")} />
        <link rel="icon" href={withBase("/favicon.ico")} />
      </head>
      <body>{children}</body>
    </html>
  );
}
