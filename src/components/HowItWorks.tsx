"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { workflows, type Workflow } from "@/lib/workflows";

/**
 * Two journeys (local retail first, then export) as tabs. Each one is a vertical
 * timeline whose line fills as you scroll and whose steps light up as they
 * pass the middle of the screen. The timeline runs its own highlight and opts
 * out of the site-wide reveals, so its cards are never left hidden.
 */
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
        className="inline-flex w-full max-w-xl rounded-full border border-line bg-white p-1.5 shadow-[0_10px_30px_-22px_rgba(23,62,50,0.6)] sm:w-auto"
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
              className={`flex-1 whitespace-nowrap rounded-full px-4 py-3 text-sm font-bold transition-[background-color,color,box-shadow] duration-300 sm:flex-none sm:px-6 ${
                selected ? "bg-forest text-ivory shadow-[0_8px_20px_-10px_rgba(23,62,50,0.8)]" : "text-forest hover:bg-ivory"
              }`}
            >
              {w.label}
              <span className={`ml-2 hidden rounded-full px-2 py-0.5 text-[0.6875rem] sm:inline ${selected ? "bg-lime text-forest" : "bg-ivory text-muted"}`}>
                {w.steps.length} steps
              </span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="mt-8 md:mt-10">
        <p className="max-w-2xl text-lead text-muted">{current.intro}</p>
        <Timeline key={current.id} workflow={current} />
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

function Timeline({ workflow }: { workflow: Workflow }) {
  const listRef = useRef<HTMLDivElement>(null);

  // Fill the line, slide cards in as they enter, and light up steps as they cross 60% of the viewport.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const mark = window.innerHeight * 0.6;
      const rect = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mark - rect.top) / rect.height));
      list.style.setProperty("--hiw-p", p.toFixed(4));
      // Cards slide in a little earlier (near the bottom of the screen) than the step lights up.
      const enter = window.innerHeight * 0.88;
      for (const node of list.querySelectorAll<HTMLElement>("[data-hiw-step]")) {
        const top = node.getBoundingClientRect().top;
        node.toggleAttribute("data-on", top < mark);
        node.toggleAttribute("data-in", top < enter);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={listRef} className="hiw mt-10 md:mt-14" data-no-animate>
      <span className="hiw-line" aria-hidden="true">
        <span className="hiw-line-fill" />
      </span>
      <ol className="hiw-list">
      {workflow.steps.map((step, i) => (
        <li key={step.title} className={`hiw-step ${i % 2 ? "hiw-step--right" : "hiw-step--left"}`} data-hiw-step>
          <span className="hiw-node" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="hiw-card">
            {step.phase ? <p className="hiw-phase">{step.phase}</p> : null}
            <h3 className="text-[1.25rem] font-medium leading-snug tracking-[-0.005em] md:text-[1.375rem]">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
            {step.chips ? (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {step.chips.map((c) => (
                  <li key={c} className="rounded-full border border-forest/10 bg-ivory px-2.5 py-1 text-[0.75rem] font-bold">
                    {c}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {i < workflow.steps.length - 1 ? (
            <svg className="hiw-arrow" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
            </svg>
          ) : null}
        </li>
      ))}
      </ol>
    </div>
  );
}
