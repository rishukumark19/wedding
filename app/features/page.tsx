import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function FeaturesPage() {
  const html = loadWedenceHtml("features");
  return (
    <WedencePage
      html={html}
      extraCss={["/legacy-next/static/chunks/0rlf4a3iayu45.css"]}
    />
  );
}
