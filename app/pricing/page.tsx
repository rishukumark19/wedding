import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function PricingPage() {
  const html = loadWedenceHtml("pricing");
  return (
    <WedencePage
      html={html}
      extraCss={[
        "/legacy-next/static/chunks/0o8f2_qy6zo~2.css",
        "/legacy-next/static/chunks/0kjklyvx_~9f9.css",
        "/legacy-next/static/chunks/0uc93i8anf5e0.css",
      ]}
    />
  );
}
