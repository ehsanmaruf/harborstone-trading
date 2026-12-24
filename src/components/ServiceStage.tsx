"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ButtonLink } from "@/components/ButtonLink";
import { Laptop, StageMark } from "@/components/Device";
import { Picture } from "@/components/Picture";
import { heroServices } from "@/lib/business";
import { quoteHref } from "@/lib/site";

/** Scroll distances, in stage heights. Keep in step with .stage in globals.css. */
const INTRO = 0.6;
const SCENE = 0.85;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

/** Every photo in the display, in order, with the service it belongs to. */
const shots = heroServices.flatMap((s, service) => s.images.map((img, i) => ({ ...img, service, i })));
const first = shots.findIndex((s) => s.name === "hero-container");

/**
 * Home hero and services in one pinned stage. It opens on the headline with
 * the display turning through every service; scrolling floods the ground with
 * the mark's lime, then steps through the services one by one: own colour,
 * own photos, the name sliding past behind the display.
 */
export function ServiceStage() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  /** -1 is the opening; 0… are the services. `half` picks the first or second photo. */
  const [scene, setScene] = useState({ at: -1, half: 0 });
  const [auto, setAuto] = useState(first);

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

      // The header takes its colour from whatever is under it while the stage is on screen.
      if (rect.bottom > 90) html.dataset.stage = at < 0 ? "light" : heroServices[at]!.tone;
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

  // In the opening the display turns through every photo by itself.
  useEffect(() => {
    if (scene.at >= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setAuto((a) => (a + 1) % shots.length), 2400);
    return () => window.clearInterval(t);
  }, [scene.at]);

  const service = scene.at >= 0 ? heroServices[scene.at]! : null;
  const active = service
    ? shots.findIndex((s) => s.service === scene.at && s.i === Math.min(scene.half, service.images.length - 1))
    : auto;
  const shown = shots[active]!.service;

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

        <div className="stage-device">
          <div className="media-in" style={delay(150)}>
            <Laptop
              counter={`${pad(shown + 1)} / ${pad(heroServices.length)}`}
              panel={
                <>
                  <div className="min-w-0">
                    <p className="truncate text-[0.6875rem] opacity-75 max-sm:hidden">{heroServices[shown]!.tag}</p>
                    <p className="truncate text-[0.875rem] font-bold sm:text-[1rem]">{heroServices[shown]!.name}</p>
                  </div>
                  <ul className="flex shrink-0 gap-1.5 sm:gap-2" aria-label="Go to a service">
                    {heroServices.map((s, i) => (
                      <li key={s.id}>
                        <a href={`#stage-${s.id}`} className="swatch" data-on={shown === i || undefined} aria-label={s.title}>
                          <Picture name={s.images[0].name} alt="" sizes="48px" imgClassName="h-full w-full object-cover" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              }
            >
              {shots.map((s, i) => (
                <div key={s.name} className="shot" data-on={active === i || undefined}>
                  <Picture
                    name={s.name}
                    alt={active === i ? s.alt : ""}
                    priority={i === first}
                    sizes="(min-width: 1024px) 56vw, 90vw"
                    focus={s.focus}
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              ))}
            </Laptop>
          </div>
        </div>

        {/* Opening copy */}
        <div className="stage-copy container-page" data-on={scene.at < 0 || undefined} style={{ opacity: "calc(1 - var(--intro, 0) * 2.6)" }}>
          <div className="max-w-[44rem]">
            <h1 id="hero-title" className="text-[clamp(2rem,1.2rem+2.4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em]">
              {["Good food.", "Ready for the world."].map((line, i) => (
                <span key={line} className="hero-line lg:inline-block">
                  <span className="hero-word" style={delay(120 + i * 110)}>
                    {line}
                  </span>
                  {i === 0 ? " " : null}
                </span>
              ))}
            </h1>
            <p className="stage-lead fade-up" style={delay(360)}>
              Rice, pulses, spices, jute and more: sold in retail, packed under your brand, supplied in bulk and exported from
              Bangladesh.
            </p>
          </div>
          <div className="fade-up shrink-0" style={delay(480)}>
            <ButtonLink href={quoteHref}>Request a quote</ButtonLink>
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
