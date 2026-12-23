import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Floating "Chat on WhatsApp" button shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hello ${site.shortName}, I have an enquiry.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-30 inline-flex h-14 items-center gap-3 rounded-full bg-[#1f7a4c] pl-4 pr-4 text-[0.9375rem] font-bold text-white shadow-[0_6px_24px_rgba(23,62,50,0.28)] transition-colors hover:bg-[#17633d] sm:pr-5 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="sr-only sm:not-sr-only">WhatsApp us</span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
