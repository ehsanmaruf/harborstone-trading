import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Floating round WhatsApp button (icon only) shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hello ${site.shortName}, I have an enquiry.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
      className="wa-float fixed bottom-4 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4c] text-white shadow-[0_6px_24px_rgba(15,44,35,0.28)] transition-[background-color,transform] duration-300 hover:scale-105 hover:bg-[#17633d] md:bottom-6 md:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
