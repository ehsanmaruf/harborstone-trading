"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ButtonLink } from "@/components/ButtonLink";
import { StageMark } from "@/components/Device";
import { HeroCards } from "@/components/HeroCards";
import { LogoMark } from "@/components/Logo";
import { heroServices } from "@/lib/business";
import { quoteHref } from "@/lib/site";

/** Scroll distances, in stage heights. Keep in step with .stage in globals.css. */
const INTRO = 0.6;
const SCENE = 0.85;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const headline = [
  ["Good", "food."],
  ["Ready", "for", "the", "world."],
];

/**
 * Home hero and services in one pinned stage. It opens on the headline with
 * the five service cards over the mark. Scrolling floods the ground with the
 * mark's lime, then steps through the services one by one, local retail first:
 * its card moves to the centre and grows, on its own colour, with its name
 * sliding past behind it.
 */
export function ServiceStage() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  /** -1 is the opening; 0… are the services. `half` picks the first or second photo. */
  const [scene, setScene] = useState({ at: -1, half: 0 });

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    if (!root || !pin) return;
    const html = document.documentElement;
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = root.getBoundingClientRect();
      const h = pin.offsetHeight || 1;
      const p = Math.max(0, -rect.top / h);
      const intro = Math.min(1, p / INTRO);
      const s = (p - INTRO) / SCENE;
      const at = p < INTRO ? -1 : Math.min(heroServices.length - 1, Math.floor(s));
      const local = at < 0 ? 0 : Math.min(1, s - at);
      pin.style.setProperty("--intro", intro.toFixed(4));
      pin.style.setProperty("--local", local.toFixed(4));
      pin.style.setProperty("--total", Math.min(1, Math.max(0, s / heroServices.length)).toFixed(4));
      const half = local >= 0.5 ? 1 : 0;
      setScene((c) => (c.at === at && c.half === half ? c : { at, half }));

      // The header is clear and takes the scene's tone while the stage is pinned. Once the
      // stage scrolls away, its text passes under the header, which turns solid again.
      if (rect.bottom > h - 24) html.dataset.stage = at < 0 ? "light" : heroServices[at]!.tone;
      else delete html.dataset.stage;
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
      delete html.dataset.stage;
    };
  }, []);

  const service = scene.at >= 0 ? heroServices[scene.at]! : null;

  return (
    <section
      ref={rootRef}
      data-hero="stage"
      data-no-animate
      aria-labelledby="hero-title"
      className="stage"
      style={{ "--scenes": heroServices.length } as CSSProperties}
    >
      <div
        ref={pinRef}
        className="stage-pin"
        data-at={scene.at}
        style={service ? ({ "--bg": service.bg, "--fg": service.fg, "--name": service.accent } as CSSProperties) : undefined}
      >
        <StageMark />

        {heroServices.map((s, i) => (
          <span key={s.id} className="stage-name" data-on={scene.at === i || undefined} aria-hidden="true">
            <span>{s.name}</span>
          </span>
        ))}

        <HeroCards at={scene.at} half={scene.half} />

        {/* Opening copy */}
        <div
          className="stage-open container-page"
          data-on={scene.at < 0 || undefined}
          style={{ opacity: "calc(1 - var(--intro, 0) * 2.6)" }}
        >
          <div className="stage-open-text">
            <p className="fade-up stage-pill" style={delay(0)}>
              <span className="pulse-dot relative inline-block h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
              Agricultural trading from Bangladesh
            </p>
            <h1 id="hero-title" className="stage-title">
              {headline.map((line, li) => (
                <span key={li} className="hero-line">
                  {line.map((word, wi) => (
                    <span key={word}>
                      <span className={`hero-word ${li === 1 ? "text-[#3a7049]" : ""}`} style={delay(120 + (li * 2 + wi) * 85)}>
                        {word}
                      </span>
                      {wi < line.length - 1 ? " " : null}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="stage-lead fade-up" style={delay(520)}>
              Rice, pulses, spices, jute products and more: sold in local retail, packed under your brand, supplied in bulk and
              exported with the paperwork handled.
            </p>
            <div className="fade-up stage-actions" style={delay(640)}>
              <ButtonLink href="/products/">Explore products</ButtonLink>
              <ButtonLink href={quoteHref} variant="secondary">
                Request a quote
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* One block per service */}
        {heroServices.map((s, i) => (
          <div key={s.id} className="stage-copy container-page" data-on={scene.at === i || undefined}>
            <div className="max-w-[24rem]">
              <h2 className="text-[clamp(1.75rem,1.19rem+1.7vw,2.75rem)] leading-[1.08]">{s.title}</h2>
              <p className="eyebrow mt-3 opacity-80">{s.tag}</p>
              <p className="stage-lead !mt-2">{s.body}</p>
            </div>
            <Link href={s.href} className="stage-cta btn-arc">
              {s.action}
              <ArrowRight />
            </Link>
          </div>
        ))}

        <div className="stage-progress container-page" aria-hidden="true">
          <LogoMark className="stage-h" />
          <span className="stage-track" />
          <span className="stage-track stage-track--on" />
        </div>
      </div>

      {heroServices.map((s, i) => (
        <span key={s.id} id={`stage-${s.id}`} className="stage-anchor" style={{ "--i": i } as CSSProperties} aria-hidden="true" />
      ))}
    </section>
  );
}
