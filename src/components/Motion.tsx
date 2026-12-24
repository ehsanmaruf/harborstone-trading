"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Site-wide motion, mounted once in the root layout:
 *
 * - Smooth scrolling (Lenis) for mouse and trackpad; native scrolling on touch.
 * - Scroll reveals. Elements are tagged here in JS, never in the HTML, so the
 *   page is fully visible without JavaScript. Elements already on screen at
 *   first load are shown at once (no flash); everything else animates in.
 *     auto:              main h2, eyebrows, pictures, forms, definition lists…
 *     data-animate="…"   up | fade | clip | scale (opt in / choose an effect)
 *     data-stagger       on a list: its children reveal one after another
 *     data-no-animate    on an element: skip it and everything inside
 * - Parallax: data-parallax="0.12" moves an element with scroll.
 * - Header: light once scrolled, hidden while scrolling down; scroll progress bar.
 *
 * Everything is skipped when the user prefers reduced motion.
 */

const AUTO = [
  "main [data-animate]",
  "main [data-stagger] > *",
  "main h2",
  "main .eyebrow",
  "main picture",
  "main form",
  "main dl",
].join(",");

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const scanRef = useRef<(initial: boolean) => void>(() => {});

  /* ---------------- Smooth scroll ---------------- */
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      wheelMultiplier: 1,
      anchors: true,
      prevent: (node) => node.closest?.("dialog, [data-lenis-prevent]") != null,
    });
    lenisRef.current = lenis;

    // Pause smooth scrolling while the page itself is locked (mobile menu).
    const html = document.documentElement;
    const mo = new MutationObserver(() => {
      if (html.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    mo.observe(html, { attributes: true, attributeFilter: ["style"] });

    return () => {
      mo.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* ---------------- Reveals ---------------- */
  useEffect(() => {
    if (reducedMotion()) return;

    // A fully clipped element never registers as intersecting (and its lazy
    // image never loads), so clip reveals watch the parent instead.
    const watched = new Map<Element, HTMLElement[]>();
    const watch = (el: HTMLElement) => {
      const target = el.dataset.reveal === "clip" && el.parentElement ? el.parentElement : el;
      const list = watched.get(target);
      if (list) list.push(el);
      else {
        watched.set(target, [el]);
        io.observe(target);
      }
      // The browser also skips lazy-loading clipped images, so start them early ourselves.
      if (el.tagName === "PICTURE") preload.observe(el.parentElement ?? el);
    };
    const preload = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          preload.unobserve(e.target);
          e.target.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        }
      },
      { rootMargin: "1000px 0px" },
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          for (const el of watched.get(e.target) ?? []) {
            el.classList.add("is-in");
            settle(el);
          }
          watched.delete(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    // Once revealed, drop the reveal styles so hover transitions and the like are unaffected.
    const timers = new Set<number>();
    const settle = (el: HTMLElement) => {
      const delay = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
      const t = window.setTimeout(() => {
        timers.delete(t);
        el.classList.remove("is-in");
        el.removeAttribute("data-reveal");
        el.style.removeProperty("--reveal-delay");
        el.dataset.revealed = "";
      }, delay + 1500);
      timers.add(t);
    };

    const scan = (initial: boolean) => {
      const vh = window.innerHeight;
      const els = document.querySelectorAll<HTMLElement>(AUTO);
      for (const el of els) {
        if (el.dataset.reveal || el.dataset.revealed != null) continue;
        if (el.closest("[data-no-animate]")) continue;
        // Only the outermost element animates, to avoid double motion.
        if (el.parentElement?.closest("[data-reveal], [data-revealed]")) continue;

        const parent = el.parentElement;
        let delay = 0;
        if (parent?.hasAttribute("data-stagger")) {
          delay = Math.min(Array.prototype.indexOf.call(parent.children, el), 6) * 90;
        }
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.dataset.reveal = el.dataset.animate ?? (el.tagName === "PICTURE" ? "clip" : "up");

        // On first load, content already on screen is shown without animating.
        if (initial && el.getBoundingClientRect().top < vh) {
          el.classList.add("is-in");
          settle(el);
        } else watch(el);
      }
    };
    scanRef.current = scan;
    scan(true);

    // Pages rendered after client-side navigation, or content that appears later.
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        scan(false);
      });
    });
    const main = document.getElementById("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      preload.disconnect();
      watched.clear();
      mo.disconnect();
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    lenisRef.current?.resize();
    scanRef.current(false);
  }, [pathname]);

  /* ---------------- Scroll-linked: header, progress, parallax ---------------- */
  useEffect(() => {
    const html = document.documentElement;
    const bar = document.getElementById("scroll-progress");
    const motion = !reducedMotion();
    let ticking = false;
    let lastY = window.scrollY;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.transform = `scaleX(${Math.min(1, y / max).toFixed(4)})`;

      html.toggleAttribute("data-scrolled", y > 24);
      // Header hides while reading down the page and returns on the way back up.
      if (Math.abs(y - lastY) > 6) {
        html.dataset.scrollDir = y > lastY && y > 320 ? "down" : "up";
        lastY = y;
      }

      if (!motion) return;
      const vh = window.innerHeight;
      for (const el of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) continue;
        const speed = Number(el.dataset.parallax) || 0.1;
        const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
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

  return null;
}
