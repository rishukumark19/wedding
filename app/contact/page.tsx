import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function ContactPage() {
  const html = loadWedenceHtml("contact");
  return (
    <WedencePage
      html={html}
      extraCss={["/legacy-next/static/chunks/0kjklyvx_~9f9.css"]}
    />
  );
}
