export const site = {
  name: "Harborstone Trading",
  shortName: "Harborstone",
  tagline: "Good products. Clear conversations.",
  description:
    "Harborstone Trading sources fresh vegetables, basmati rice and other agricultural products for importers and food businesses. Tell us what your market needs.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.harborstonetrading.com",
  locale: "en_GB",
  // TODO before launch: replace placeholders with real, verified details.
  contact: {
    email: null as string | null,
    phone: null as string | null,
    location: null as string | null,
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products" },
  { href: "/about/", label: "About" },
] as const;

export const quoteHref = "/quote/";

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
      href: site.contact.phone ? `tel:${site.contact.phone.replace(/[^+\d]/g, "")}` : undefined,
    },
    {
      label: "Location",
      value: site.contact.location ?? "[Add business location]",
      href: undefined,
    },
  ];
}
