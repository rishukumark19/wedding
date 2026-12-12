"use client";

import { useEffect, useRef, useState } from "react";

interface SplitWordsProps {
  words: string[];
  className?: string;
}

export function SplitWords({ words, className = "" }: SplitWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setShown(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="mr-[0.26em] inline-block overflow-hidden align-bottom">
          <span
            className="inline-block transition-all duration-500 ease-out"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? "translateY(0)" : "translateY(105%)",
              transitionDelay: `${Math.min(i * 45, 320)}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}
