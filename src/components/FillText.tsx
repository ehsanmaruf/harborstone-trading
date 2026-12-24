"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Part = string | { accent: string };

/**
 * A statement whose words light up as the reader scrolls past them. Without
 * JavaScript, or with reduced motion, the text is simply shown in full: the
 * dimmed state only applies once html.js-fill is set here.
 *
 * Pass plain strings, plus { accent } for the phrase that gets a line drawn
 * under it once it lights up.
 */
export function FillText({ parts, className = "", as: Tag = "p" }: { parts: Part[]; className?: string; as?: "p" | "h2" }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-fill");
    const words = Array.from(root.querySelectorAll<HTMLElement>(".w"));
    const accents = Array.from(root.querySelectorAll<HTMLElement>(".accent-line"));
    let ticking = false;

    const update = () => {
      ticking = false;
      // A word lights once it rises above 62% of the viewport height.
      const line = window.innerHeight * 0.62;
      for (const w of words) w.classList.toggle("on", w.getBoundingClientRect().top < line);
      for (const a of accents) {
        const last = a.querySelector<HTMLElement>(".w:last-child");
        a.classList.toggle("on", !!last?.classList.contains("on"));
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const split = (text: string, keyBase: string): ReactNode[] =>
    text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((t, i) => (/^\s+$/.test(t) ? t : <span key={`${keyBase}-${i}`} className="w">{t}</span>));

  return (
    <Tag ref={ref as never} className={`fill-text ${className}`}>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          split(p, String(i))
        ) : (
          <span key={i} className="accent-line">
            {split(p.accent, `a${i}`)}
          </span>
        ),
      )}
    </Tag>
  );
}
