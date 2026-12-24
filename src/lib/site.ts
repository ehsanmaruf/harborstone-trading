export const site = {
  name: "Harbourstone Trading",
  shortName: "Harbourstone",
  tagline: "Good products. Clear conversations.",
  description:
    "Harbourstone Trading sells food staples in retail, makes products market-ready, supplies retailers, corporates and processors with rice, pulses, grains, sugar, edible nuts and more, and exports jute products and food powders from Bangladesh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.harbourstonetrading.com",
  locale: "en_GB",
  // TODO before launch: add the business email.
  contact: {
    email: null as string | null,
    phone: "+880 1410-005269" as string | null,
    /** International format, digits only, for wa.me links. */
    whatsapp: "8801410005269",
    location: "South Kuril, Dhaka 1229, Bangladesh" as string | null,
  },
} as const;

export const nav = [
  { href: "/services/", label: "What we do" },
  { href: "/products/", label: "Products" },
  { href: "/export/", label: "Export" },
  { href: "/retailers/", label: "Retailers" },
  { href: "/corporate/", label: "Corporate" },
  { href: "/about/", label: "About" },
] as const;

export const quoteHref = "/quote/";

/** wa.me link that opens a WhatsApp chat with the business, optionally with a pre-filled message. */
export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function contactItems() {
  return [
    {
      label: "Email",
      value: site.contact.email ?? "[Add business email]",
      href: site.contact.email ? `mailto:${site.contact.email}` : undefined,
    },
    {
      label: "Phone / WhatsApp",
      value: site.contact.phone ?? "[Add phone number]",
      href: whatsappLink("Hello Harbourstone, I have an enquiry."),
    },
    {
      label: "Location",
      value: site.contact.location ?? "[Add business location]",
      href: site.contact.location
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.location)}`
        : undefined,
    },
  ];
}
