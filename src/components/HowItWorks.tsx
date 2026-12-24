"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { Device } from "@/components/Device";
import { Picture } from "@/components/Picture";
import { workflows, type Workflow } from "@/lib/workflows";

/** Two journeys (local retail first, then export) as tabs, each read step by step beside a pinned display. */
export function HowItWorks() {
  const [active, setActive] = useState<Workflow["id"]>("retail");
  const base = useId();
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const current = workflows.find((w) => w.id === active)!;

  // Links to /#export-steps (e.g. the Documentation support card) open the export journey.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#export-steps") setActive("export");
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? workflows.length - 1 : (i + dir + workflows.length) % workflows.length;
    const w = workflows[next];
    if (!w) return;
    setActive(w.id);
    tabsRef.current[next]?.focus();
  };

  return (
    <div>
      <span id="export-steps" className="block scroll-mt-28" aria-hidden="true" />
      <div
        role="tablist"
        aria-label="Choose a journey"
        className="inline-flex w-full max-w-xl rounded-full border border-line bg-paper p-1 sm:w-auto"
        data-no-animate
      >
        {workflows.map((w, i) => {
          const selected = w.id === active;
          return (
            <button
              key={w.id}
              ref={(el) => {
                tabsRef.current[i] = el;
              }}
              id={`${base}-tab-${w.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(w.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex-1 whitespace-nowrap rounded-full px-3 py-3 text-[0.8125rem] font-medium transition-[background-color,color] duration-300 sm:flex-none sm:px-6 sm:text-[0.9375rem] ${
                selected ? "bg-forest text-paper" : "text-forest hover:bg-stone"
              }`}
            >
              {w.label}
              <span className={`ml-2 hidden rounded-full px-2 py-0.5 text-[0.6875rem] sm:inline ${selected ? "text-on-night-muted" : "text-muted"}`}>
                {w.steps.length} steps
              </span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="mt-8 md:mt-10">
        <p className="max-w-2xl text-lead text-body">{current.intro}</p>
        <Steps key={current.id} workflow={current} />
        <div className="mt-12 flex flex-col gap-4 sm:flex-row md:mt-16 md:justify-center">
          <ButtonLink href={current.cta.href}>{current.cta.label}</ButtonLink>
          <ButtonLink href="/quote/" variant="secondary">
            Request a quote
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

/**
 * Steps beside a pinned phone whose photo and caption follow the step being
 * read. On small screens the phone is pinned above the steps instead.
 */
function Steps({ workflow }: { workflow: Workflow }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children);
    let ticking = false;
    const update = () => {
      ticking = false;
      const mark = window.innerHeight * (window.innerWidth < 1024 ? 0.74 : 0.55);
      let at = 0;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < mark) at = i;
      });
      setActive(at);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const step = workflow.steps[active]!;
  const photos = [...new Set(workflow.steps.map((s) => s.image))];

  return (
    <div className="mt-4 flex flex-col lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-x-6" data-no-animate>
      <ol ref={listRef} className="lg:col-span-7">
        {workflow.steps.map((s, i) => (
          <li key={s.title} className="how-step" data-on={i === active || undefined}>
            <p className="flex gap-3 text-[0.9375rem] text-muted">
              <span className="tabular-nums" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.phase}
            </p>
            <h3 className="mt-3 text-[clamp(1.875rem,1.2rem+2.4vw,3.5rem)] leading-none tracking-[-0.02em]">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-4 max-w-[46ch] text-lead text-body">{s.body}</p>
            {s.chips ? (
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {s.chips.map((c) => (
                  <li key={c} className="rounded-full border border-stone-line px-3 py-1 text-[0.8125rem]">
                    {c}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="how-side order-first lg:order-none lg:col-span-4 lg:col-start-9" aria-hidden="true">
        <div className="how-pin" style={{ "--tilt": `${active % 2 ? 4 : -4}deg` } as CSSProperties}>
          <Device
            counter={`${active + 1} / ${workflow.steps.length}`}
            panel={<p className="text-[0.8125rem] font-medium leading-tight tracking-[-0.02em] lg:text-[1.0625rem]">{step.title}</p>}
          >
            {photos.map((name) => (
              <div key={name} className="shot" data-on={step.image === name || undefined}>
                <Picture name={name} alt="" sizes="560px" imgClassName="h-full w-full object-cover" focus={name === "hero-container" ? "88% 50%" : undefined} />
              </div>
            ))}
          </Device>
        </div>
      </div>
    </div>
  );
}
