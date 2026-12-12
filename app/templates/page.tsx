import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function TemplatesPage() {
  const html = loadWedenceHtml("templates");
  return (
    <WedencePage
      html={html}
      extraCss={["/legacy-next/static/chunks/0d._bhr5huy7j.css"]}
    />
  );
}
