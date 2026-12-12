import { loadWedenceHtml } from "@/lib/loadWedencePage";
import { WedencePage } from "@/components/WedencePage";

export default function HomePage() {
  const html = loadWedenceHtml("home");
  return <WedencePage html={html} />;
}
