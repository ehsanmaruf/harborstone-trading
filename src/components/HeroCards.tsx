"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowIcon } from "@/components/ButtonLink";
import { Picture } from "@/components/Picture";
import { heroServices } from "@/lib/business";

/**
 * The five service cards of the home stage, each with its own silhouette
 * (svc--<id> in globals.css).
 *
 * Opening (`at` is -1): a cluster beside the headline. On large screens a card
 * turns over on hover, focus or tap; on small ones a tap goes to its service.
 * Services: the current card moves to the centre and grows, keeping its shape;
 * the others wait in a rail at the side and jump to their service when clicked.
 */
export function HeroCards({ at, half }: { at: number; half: number }) {
  const [flipped, setFlipped] = useState<string | null>(null);
  const open = at < 0;

  return (
    <ul className="stage-cards" data-open={open || undefined} aria-label="What we do">
      {heroServices.map((s, i) => {
        const isFlipped = open && flipped === s.id;
        const current = at === i;
        const shown = current ? s.images[Math.min(half, s.images.length - 1)]!.name : s.image;
        return (
          <li
            key={s.id}
            className={`svc svc--${s.id}`}
            data-flipped={isFlipped || undefined}
            data-on={current || undefined}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="svc-float">
              <div className="svc-inner">
                {/* Front: photos and title */}
                <div className="svc-face svc-front">
                  <div className="svc-media" aria-hidden={!current}>
                    {s.images.map((img) => (
                      <div key={img.name} className="shot" data-on={shown === img.name || undefined}>
                        <Picture
                          name={img.name}
                          alt={current && shown === img.name ? img.alt : ""}
                          priority={img.name === s.image && (s.id === "export" || s.id === "retail")}
                          sizes="(min-width: 1024px) 640px, 90vw"
                          focus={img.focus}
                          imgClassName="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="svc-shade" />
                  <span className="svc-sheen" />
                  <span className="svc-label" aria-hidden="true">
                    <span className="svc-tag">{s.tag}</span>
                    <span className="svc-title">{s.title}</span>
                  </span>
                  <span className="svc-turn" aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2.5 8a5.5 5.5 0 0 1 9.6-3.7M13.5 8a5.5 5.5 0 0 1-9.6 3.7" />
                      <path d="M12.5 1.5v3h-3M3.5 14.5v-3h3" />
                    </svg>
                  </span>
                  {/* Touch, large screens: tap the front to turn the card over */}
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="svc-flip"
                    // No focus on tap: focus would also turn the card (focus-within) and swallow the click.
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setFlipped(isFlipped ? null : s.id)}
                  />
                  {/* Rail and small screens: go to the service */}
                  <a href={`#stage-${s.id}`} className="svc-jump" aria-label={`Go to ${s.title}`} />
                </div>

                {/* Back: what it is and where to go next */}
                <div
                  className="svc-face svc-back on-dark"
                  onClick={(e) => {
                    if (!(e.target as HTMLElement).closest("a")) setFlipped(null);
                  }}
                >
                  <span className="svc-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="svc-back-title">{s.title}</h3>
                  <p className="svc-body">{s.body}</p>
                  <Link href={s.href} className="svc-link">
                    {s.action}
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
