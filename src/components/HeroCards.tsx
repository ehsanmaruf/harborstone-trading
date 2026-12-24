"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowIcon } from "@/components/ButtonLink";
import { Picture, type ImageName } from "@/components/Picture";
import { heroServices } from "@/lib/business";

/**
 * Hero service cards. Each one has its own silhouette (svc--<id> in
 * globals.css), enters in turn, and turns over in 3D: on hover or keyboard
 * focus where a pointer can hover, and on tap on touch screens. The back is
 * always in the DOM, so screen readers get every card's text without flipping.
 */
export function HeroCards() {
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <ul className="svc-grid" aria-label="What we do">
      {heroServices.map((s, i) => {
        const isFlipped = flipped === s.id;
        return (
          <li
            key={s.id}
            className={`svc svc--${s.id}`}
            data-flipped={isFlipped || undefined}
            style={{ "--i": i } as CSSProperties}
          >
            <div className="svc-float">
              <div className="svc-inner">
                {/* Front: photo (or video) and title */}
                <div className="svc-face svc-front" aria-hidden="true">
                  {s.video ? (
                    <video className="svc-media" src={s.video} autoPlay muted loop playsInline preload="metadata" />
                  ) : (
                    <Picture
                      name={s.image as ImageName}
                      alt=""
                      priority={s.id === "export"}
                      sizes={s.id === "export" ? "(min-width: 1024px) 34vw, 100vw" : "(min-width: 1024px) 18vw, 50vw"}
                      className="svc-media"
                      imgClassName="h-full w-full object-cover"
                    />
                  )}
                  <span className="svc-shade" />
                  <span className="svc-sheen" />
                  <span className="svc-label">
                    <span className="svc-tag">{s.tag}</span>
                    <span className="svc-title">{s.title}</span>
                  </span>
                  <span className="svc-turn">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M2.5 8a5.5 5.5 0 0 1 9.6-3.7M13.5 8a5.5 5.5 0 0 1-9.6 3.7" />
                      <path d="M12.5 1.5v3h-3M3.5 14.5v-3h3" />
                    </svg>
                  </span>
                  {/* Touch: tap the front to turn the card over */}
                  <button
                    type="button"
                    tabIndex={-1}
                    className="absolute inset-0 z-10 cursor-pointer"
                    // No focus on tap: focus would also turn the card (focus-within) and swallow the click.
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setFlipped(isFlipped ? null : s.id)}
                  />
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
