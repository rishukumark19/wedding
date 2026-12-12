import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function WhatsappPage() {
  const html = loadWedenceHtml("whatsapp");
  return (
    <WedencePage
      html={html}
      extraCss={["/legacy-next/static/chunks/0uc93i8anf5e0.css"]}
    />
  );
}
