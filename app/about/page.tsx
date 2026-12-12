import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function AboutPage() {
  const html = loadWedenceHtml("about");
  return (
    <WedencePage
      html={html}
      extraCss={["/legacy-next/static/chunks/0kjklyvx_~9f9.css"]}
    />
  );
}
