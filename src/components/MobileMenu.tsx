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
        className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-btn lg:hidden"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="sr-only">Open menu</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 7h16M4 12h16M4 17h16" />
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
        className="on-dark m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-forest p-0 text-ivory backdrop:bg-forest/40 lg:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 pb-8 pt-4">
          <div className="flex items-center justify-between">
            <h2 id={titleId} className="eyebrow text-lime">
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
            <ul className="divide-y divide-ivory/15 border-y border-ivory/15">
              {items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between py-4 text-[1.75rem]"
                    >
                      <span className={active ? "underline decoration-lime decoration-2 underline-offset-8" : ""}>{item.label}</span>
                      <ArrowIcon className="h-5 w-5 text-lime" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className="mt-auto text-sm text-ivory/70">Retail, market-ready products, supply and export.</p>
        </div>
      </dialog>
    </>
  );
}
