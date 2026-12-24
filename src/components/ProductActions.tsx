"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { EnquiryFormPrefilled } from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories, type CategoryId } from "@/lib/products";
import { site } from "@/lib/site";

type Panel = "spec" | "rfq" | null;

const pill =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-[background-color,box-shadow,transform,color] duration-300 ease-out active:scale-[0.97]";

function DocIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 2.75h6.5L15 6.25v11H5z" />
      <path d="M11.25 2.75v3.75H15M7.5 10h5M7.5 13h5" />
    </svg>
  );
}

/**
 * Quote / Spec sheet / RFQ actions for a product card. Spec sheet and RFQ open
 * in a native <dialog> (focus trap, Escape to close, inert background), and
 * the RFQ goes out through the same WhatsApp hand-off as every other form.
 */
export function ProductActions({ id }: { id: CategoryId }) {
  const category = categories.find((c) => c.id === id)!;
  const [panel, setPanel] = useState<Panel>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (panel && dialog && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
  }, [panel]);

  // Closing a modal <dialog> returns focus to the button that opened it.
  const open = (p: Exclude<Panel, null>) => () => setPanel(p);

  return (
    <>
      <div className="grid grid-cols-[1fr_auto_auto] gap-2">
        <Link
          href={`/quote/?category=${category.id}`}
          className={`${pill} bg-forest text-on-night shadow-[0_10px_24px_-14px_rgba(18,16,16,0.7)] hover:bg-night-2`}
          aria-label={`Get a quote for ${category.title}`}
        >
          Quote
        </Link>
        <button
          type="button"
          onClick={open("spec")}
          aria-haspopup="dialog"
          className={`${pill} bg-white text-forest ring-1 ring-inset ring-forest/15 hover:ring-forest/50`}
          aria-label={`Spec sheet: ${category.title}`}
        >
          <DocIcon />
          <span>Spec sheet</span>
        </button>
        <button
          type="button"
          onClick={open("rfq")}
          aria-haspopup="dialog"
          className={`${pill} border border-forest/25 text-forest hover:border-forest`}
          aria-label={`Request for quotation (RFQ): ${category.title}`}
        >
          RFQ
        </button>
      </div>

      {panel ? (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          data-lenis-prevent
          data-no-animate
          onClose={() => {
            setPanel(null);
            document.documentElement.style.overflow = "";
          }}
          onClick={(e) => {
            // Close on a click on the backdrop (outside the box), not on its scrollbar.
            const r = e.currentTarget.getBoundingClientRect();
            const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
            if (e.target === e.currentTarget && outside) close();
          }}
          className="product-dialog m-auto max-h-[min(92dvh,56rem)] w-[min(100%-1.5rem,46rem)] scroll-pt-32 overflow-y-auto overscroll-contain rounded-[10px] bg-paper p-0 text-forest shadow-[0_40px_120px_-30px_rgba(18,16,16,0.6)] backdrop:bg-forest/55 backdrop:backdrop-blur-sm max-sm:mb-0 max-sm:w-full max-sm:rounded-b-none"
        >
          <DialogHeader titleId={titleId} onClose={close} kicker={panel === "spec" ? "Spec sheet" : "Request for quotation"}>
            {category.title}
          </DialogHeader>
          <div className="px-5 pb-7 pt-5 sm:px-8 sm:pb-9">
            {panel === "spec" ? <SpecSheet id={id} onRfq={() => setPanel("rfq")} /> : <Rfq id={id} />}
          </div>
        </dialog>
      ) : null}
    </>
  );
}

function DialogHeader({ titleId, kicker, onClose, children }: { titleId: string; kicker: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="on-dark sticky top-0 z-10 flex items-start justify-between gap-4 overflow-hidden bg-forest px-5 py-5 text-on-night sm:px-8 sm:py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,197,140,0.22),transparent_65%)]"
      />
      <div className="relative">
        <p className="eyebrow text-on-night-muted">{kicker}</p>
        <h2 id={titleId} className="mt-2 text-[1.75rem] font-medium leading-tight tracking-[-0.01em]">
          {children}
        </h2>
      </div>
      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="relative -mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-on-night/10 transition-colors hover:bg-on-night/20"
      >
        <span className="sr-only">Close</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
  );
}

function SpecSheet({ id, onRfq }: { id: CategoryId; onRfq: () => void }) {
  const c = categories.find((x) => x.id === id)!;
  return (
    <div className="spec-sheet">
      <p className="text-[0.9375rem] leading-relaxed text-muted">{c.summary}</p>

      <dl className="mt-6 overflow-hidden rounded-[6px] border border-line bg-white">
        {c.spec.map((row) => (
          <div key={row.label} className="grid gap-1 border-b border-line px-5 py-3.5 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="eyebrow pt-0.5 text-muted">{row.label}</dt>
            <dd className="text-[0.9375rem]">{row.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="eyebrow mt-7 text-muted">Products in this range</h3>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {c.items.map((item) => (
          <li key={item} className="rounded-full border border-line bg-white px-3 py-1 text-[0.8125rem]">
            {item}
          </li>
        ))}
      </ul>

      <p className="mt-7 rounded-[6px] bg-stone px-5 py-4 text-sm leading-relaxed">
        Final grade, packing, origin and any certificates or lab tests are agreed with you and written into your quotation.
        Samples can be arranged on request.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap print:hidden">
        <button type="button" onClick={onRfq} className={`${pill} h-12 bg-forest px-6 text-on-night hover:bg-night-2`}>
          Request a quotation
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className={`${pill} h-12 bg-white px-6 text-forest ring-1 ring-inset ring-forest/15 hover:ring-forest/50`}
        >
          <DocIcon />
          Print or save as PDF
        </button>
      </div>
    </div>
  );
}

function Rfq({ id }: { id: CategoryId }) {
  return (
    <>
      <p className="mb-6 flex items-start gap-3 text-sm leading-relaxed text-muted">
        <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#1f9d55]" />
        <span>
          Fill in the details and your request opens as a WhatsApp message to {site.contact.phone}, with the product already
          added. Press send in WhatsApp to finish.
        </span>
      </p>
      <EnquiryFormPrefilled formId="rfq" initial={{ product: [id] }} />
    </>
  );
}
