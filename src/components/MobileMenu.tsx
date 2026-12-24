"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { nav, quoteHref } from "@/lib/site";
import { ArrowIcon } from "./ButtonLink";
import { isActive } from "./NavLinks";

const items = [{ href: "/", label: "Home" }, ...nav, { href: quoteHref, label: "Request a quote" }];

/**
 * Accessible mobile navigation: native <dialog> gives a focus trap, inert
 * background and top-layer rendering for free. Escape closes it, focus
 * returns to the toggle button, and route changes dismiss it.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const titleId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Close on navigation (render-time state adjustment, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-[0.9375rem] lg:hidden"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="sr-only">Open menu</span>
        <span aria-hidden="true">Menu</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M4 9h16M4 15h16" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        data-lenis-prevent
        onClose={() => {
          setOpen(false);
          document.documentElement.style.overflow = "";
          toggleRef.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none bg-forest p-0 text-on-night backdrop:bg-forest/40 lg:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-4 md:px-8">
          <div className="flex items-center justify-between">
            <h2 id={titleId} className="eyebrow text-on-night-muted">
              Menu
            </h2>
            <button type="button" onClick={close} className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-btn" autoFocus>
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6">
            <ul className="flex flex-col items-start">
              {items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center gap-3 py-1 text-[clamp(1.75rem,2.286vw+1.19rem,3.25rem)] font-medium leading-[1.2] tracking-[-0.04em]"
                    >
                      <span className={active ? "underline decoration-1 underline-offset-8" : ""}>{item.label}</span>
                      <ArrowIcon className="h-5 w-5 text-on-night-muted opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className="mt-auto pt-8 text-[0.9375rem] text-on-night-muted">Retail, market-ready products, supply and export.</p>
        </div>
      </dialog>
    </>
  );
}
