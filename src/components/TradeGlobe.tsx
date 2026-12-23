"use client";

import { useEffect, useRef, useState } from "react";
import { exportRoutes } from "@/lib/business";

/**
 * Interactive 3D globe with animated trade routes. three.js is loaded only
 * when the globe comes near the viewport, rendering pauses while it is off
 * screen or the tab is hidden, and a static disc is shown until it is ready
 * (or if WebGL is unavailable).
 */
export function TradeGlobe({
  className = "",
  label = "Trade routes from Bangladesh to major import markets",
  glow,
}: {
  className?: string;
  label?: string;
  /** Halo strength (0–1). */
  glow?: number;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;

    let globe: Awaited<ReturnType<typeof import("./globe/scene")["createGlobe"]>> | null = null;
    let cancelled = false;
    let inView = false;
    const cleanups: Array<() => void> = [];

    const sync = () => {
      if (!globe) return;
      if (inView && document.visibilityState === "visible") globe.start();
      else globe.stop();
    };

    const load = async () => {
      try {
        const { createGlobe } = await import("./globe/scene");
        if (cancelled) return;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        globe = createGlobe({
          canvas,
          labels: labelsRef.current,
          origin: exportRoutes.origin,
          destinations: exportRoutes.destinations,
          reducedMotion,
          glow,
        });
        const ro = new ResizeObserver((entries) => {
          const entry = entries[0];
          if (!entry) return;
          const { width, height } = entry.contentRect;
          globe?.resize(width, height);
        });
        ro.observe(box);
        cleanups.push(() => ro.disconnect());
        setState("ready");
        sync();
      } catch {
        if (!cancelled) setState("failed");
      }
    };

    let requested = false;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView && !requested) {
          requested = true;
          void load();
        }
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(box);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cleanups.forEach((fn) => fn());
      globe?.dispose();
    };
  }, [glow]);

  return (
    <div ref={boxRef} className={`relative isolate aspect-square w-full select-none ${className}`} role="img" aria-label={label}>
      {/* Placeholder disc until the 3D globe is ready (and the fallback without WebGL). */}
      <div
        aria-hidden="true"
        className={`globe-placeholder absolute inset-[9%] rounded-full transition-opacity duration-1000 ${state === "ready" ? "opacity-0" : "opacity-100"}`}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full touch-pan-y transition-opacity duration-1000 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
      />
      <div ref={labelsRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" />
    </div>
  );
}
