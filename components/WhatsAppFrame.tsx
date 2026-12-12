"use client";

import { useEffect, useRef, useState } from "react";
import { site, withBase } from "@/config/site.config";

export function WhatsAppFrame() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(860);

  useEffect(() => {
    const sync = () => {
      try {
        const doc = frameRef.current?.contentDocument;
        if (doc?.documentElement?.scrollHeight) {
          setHeight(Math.max(840, doc.documentElement.scrollHeight));
        }
      } catch {
        // Ignore cross-origin
      }
    };
    const t1 = setTimeout(sync, 600);
    const t2 = setTimeout(sync, 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="flex w-full justify-center">
      <div className="w-full max-w-[430px] overflow-hidden" style={{ height }}>
        <iframe
          ref={frameRef}
          src={withBase(site.whatsapp.iframeSrc)}
          title="Wedence WhatsApp guest journey demo"
          className="h-full w-full border-0"
          loading="eager"
          onLoad={() => {
            try {
              const h = frameRef.current?.contentDocument?.documentElement?.scrollHeight;
              if (h) setHeight(Math.max(840, h));
            } catch {}
          }}
        />
      </div>
    </div>
  );
}
