import fs from "fs";
import path from "path";
import { BASE_PATH } from "@/config/site.config";

export function loadWedenceHtml(pageKey: string): string {
  const filePath = path.join(process.cwd(), "config", "pages", `${pageKey}.html`);
  let html = fs.readFileSync(filePath, "utf8");

  if (BASE_PATH) {
    html = html
      .replace(
        /(["'(\s=;])\/(legacy-next|assets|themes|landing|demos|videos|audio|images|template-preview|templates|features|whatsapp|pricing|blog|about|contact|support|privacy|terms|refund-policy|eur1|auth|create|vendors|setup-guide|digital-wedding-invitation|whatsapp-wedding-invitation|whatsapp-guest-messaging|wedding-rsvp|guest-list-management|free-wedding-website)/g,
        `$1${BASE_PATH}/$2`
      )
      .replace(/href="\/"/g, `href="${BASE_PATH}/"`)
      .replace(/href="\/#/g, `href="${BASE_PATH}/#`);
  }

  return html;
}
