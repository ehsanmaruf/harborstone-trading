/** Purpose statements, shown on the home and About pages. */
export const mission =
  "To nourish homes, businesses and markets with quality agricultural products: sourced responsibly, made market-ready with care, and delivered as promised.";

/** The three promises inside the mission statement, shown on the home page. */
export const missionPillars = [
  {
    title: "Sourced responsibly",
    body: "Trusted growers and suppliers, checked against the specification you agree with us.",
  },
  {
    title: "Made market-ready",
    body: "Cleaned, graded, packed and labelled for the shelf, the kitchen or the container.",
  },
  {
    title: "Delivered as promised",
    body: "Clear terms in writing, agreed lead times and one contact from enquiry to delivery.",
  },
];

export const vision =
  "To be Bangladesh’s most trusted bridge between the people who grow food and the markets that need it, at home and around the world.";

export const values = [
  {
    title: "Growing responsibly",
    body: "We grow with our partners: quick to adapt in how we work, careful in how we source.",
  },
  {
    title: "Integrity first",
    body: "Honest specifications, clear terms in writing, and decisions we can stand behind.",
  },
  {
    title: "Committed to customers",
    body: "Every order matters, from a single shop’s first carton to a full container.",
  },
  {
    title: "Partners along the chain",
    body: "Lasting relationships with growers, processors, shippers and buyers.",
  },
] as const;

/** What Harbourstone does: the four lines of business shown across the site. */
export const services = [
  {
    id: "retail",
    index: "01",
    title: "Retail",
    short: "Everyday food products, packed for homes.",
    body: "We sell our own range of food products, packed and labelled for everyday kitchens and sold through shops and online.",
    points: ["Consumer-size packs", "Consistent quality", "Available through partner shops"],
    href: "/retailers/",
    action: "Stock our range",
  },
  {
    id: "market-ready",
    index: "02",
    title: "Market-ready",
    short: "From raw product to shelf-ready.",
    body: "We take a product from raw material to the shelf: sorting, grading, processing, packing, labelling and branding. That includes private label for your own brand.",
    points: ["Sorting, grading and processing", "Packing and labelling", "Private label and custom packaging"],
    href: "/corporate/",
    action: "Ask about packaging",
  },
  {
    id: "supply",
    index: "03",
    title: "Supply",
    short: "Reliable supply, from cartons to commodities.",
    body: "We supply retailers, wholesalers, restaurants and corporate buyers in planned volumes, and trade agri-commodities (grains, pulses, sugar and edible nuts) in bulk for mills and processors.",
    points: ["Retail and wholesale supply", "Corporate and bulk orders", "Agri-commodities for mills and processors"],
    href: "/corporate/",
    action: "Get a corporate quote",
  },
  {
    id: "export",
    index: "04",
    title: "Export",
    short: "Jute products and food powders for importers.",
    body: "We export jute products and food powders from Bangladesh, with packing, documents and shipping terms agreed for each order.",
    points: ["Jute products", "Food powders and spices", "Samples, documents and shipping terms"],
    href: "/export/",
    action: "Request an export quote",
  },
] as const;

/** The three customer paths, each with its own form. */
export const audiences = [
  {
    id: "corporate",
    eyebrow: "For companies",
    title: "Corporate orders",
    body: "Gift packs, staff and office supply, canteens and custom-branded products. Tell us the quantity and delivery date and we’ll send a quote.",
    href: "/corporate/",
    action: "Get a corporate quote",
  },
  {
    id: "retailer",
    eyebrow: "For shops",
    title: "Become a retailer",
    body: "Grocery stores, super shops, online sellers and distributors can apply to stock our products at trade prices.",
    href: "/retailers/",
    action: "Apply as a retailer",
  },
  {
    id: "importer",
    eyebrow: "For importers",
    title: "Import from us",
    body: "Jute products and food powders, packed to your specification and shipped on agreed terms. Request a quotation.",
    href: "/export/",
    action: "Request an export quote",
  },
] as const;

/** Globe routes: illustrative major import markets, not a list of current shipments. */
export const exportRoutes = {
  origin: { name: "Chattogram", lat: 22.33, lng: 91.83 },
  destinations: [
    { name: "Rotterdam", lat: 51.92, lng: 4.48 },
    { name: "London", lat: 51.51, lng: -0.13 },
    { name: "New York", lat: 40.71, lng: -74.0 },
    { name: "Dubai", lat: 25.2, lng: 55.27 },
    { name: "Singapore", lat: 1.35, lng: 103.82 },
    { name: "Tokyo", lat: 35.68, lng: 139.69 },
    { name: "Sydney", lat: -33.87, lng: 151.21 },
  ],
} as const;

/** Export range, kept short until the full catalogue is confirmed. */
export const exportRange = [
  {
    id: "jute",
    index: "01",
    kicker: "Natural fibre",
    title: "Jute products",
    body: "Bangladesh jute: biodegradable, strong and in demand as a replacement for plastic packaging.",
    items: [
      "Jute shopping and tote bags",
      "Hessian sacks and bags",
      "Hessian cloth",
      "Jute yarn and twine",
      "Jute rope",
      "Promotional and gift bags",
      "Home décor, rugs and mats",
    ],
    spec: [
      { label: "Customisation", value: "Size, print, logo, handles, lining" },
      { label: "Packing", value: "Bales or cartons, per order" },
      { label: "MOQ", value: "Confirmed per product and finish" },
    ],
  },
  {
    id: "powders",
    index: "02",
    kicker: "Food ingredients",
    title: "Food powders",
    body: "Ground spices and food powders for importers, distributors, food manufacturers and private-label brands.",
    items: [
      "Turmeric powder",
      "Red chilli powder",
      "Coriander powder",
      "Cumin powder",
      "Ginger powder",
      "Garlic powder",
      "Mixed spice and curry blends",
    ],
    spec: [
      { label: "Packing", value: "Bulk bags, retail packs or private label" },
      { label: "Quality", value: "Specification and lab tests agreed per order" },
      { label: "Samples", value: "Available on request" },
    ],
  },
] as const;

/**
 * Hero flip cards: the five things we do, front (photo) and back (detail).
 * `video` is optional: drop a short, muted .mp4 in public/video/ and set it
 * here to play it on the front instead of the photo.
 */
export const heroServices = [
  {
    id: "retail",
    title: "Retail",
    tag: "Everyday staples",
    body: "Our own range of rice, pulses, sugar and spices, packed for homes and sold through partner shops.",
    href: "/retailers/",
    action: "Stock our range",
    image: "service-retail",
    alt: "Shop shelves stocked with jars of spices, pulses and dried goods",
    video: null as string | null,
  },
  {
    id: "packaging",
    title: "Custom branding & packaging",
    tag: "Your brand, our care",
    body: "Sorting, grading, packing and labelling, including private label and custom-branded packs for your business.",
    href: "/corporate/",
    action: "Ask about packaging",
    image: "service-packaging",
    alt: "Cardboard cartons packed with fresh produce, ready for dispatch",
    video: null as string | null,
  },
  {
    id: "sourcing",
    title: "Product sourcing & supply",
    tag: "From the field",
    body: "Planned supply for shops, wholesalers and companies, and agri-commodities in bulk for mills and processors.",
    href: "/corporate/",
    action: "Get a corporate quote",
    image: "service-sourcing",
    alt: "Warehouse aisles of stocked shelves with supply-chain icons",
    video: null as string | null,
  },
  {
    id: "export",
    title: "International export",
    tag: "Bangladesh to the world",
    body: "Jute products and food powders from Bangladesh, packed to your specification and shipped on agreed terms.",
    href: "/export/",
    action: "Request an export quote",
    image: "hero-container",
    alt: "A Harbourstone-branded shipping container suspended from cables, its open doors spilling fresh vegetables",
    video: null as string | null,
  },
  {
    id: "documents",
    title: "Documentation support",
    tag: "Paperwork, handled",
    body: "Invoices, packing lists and the certificates each order needs, such as certificate of origin or phytosanitary, prepared with you.",
    href: "/#export-steps",
    action: "See how export works",
    image: "service-documents",
    alt: "A hand signing trade documents with a pen",
    video: null as string | null,
  },
] as const;
