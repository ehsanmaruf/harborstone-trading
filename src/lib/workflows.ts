import type { ImageName } from "@/components/Picture";

/**
 * "How it works" journeys on the home page. Edit freely: each step needs a
 * title and body; `phase` starts a new phase label, `chips` are optional, `image` is the photo shown beside it.
 */
export type WorkflowStep = {
  title: string;
  body: string;
  image: ImageName;
  phase?: string;
  chips?: readonly string[];
};

export type Workflow = {
  id: "export" | "retail";
  label: string;
  intro: string;
  steps: readonly WorkflowStep[];
  cta: { label: string; href: string };
};

export const workflows: readonly Workflow[] = [
  {
    id: "retail",
    label: "Local retail and supply",
    intro: "How an order for shops, offices and food businesses in Bangladesh comes together.",
    cta: { label: "Apply as a retailer", href: "/retailers/" },
    steps: [
      {
        phase: "Order",
        title: "Tell us what you need",
        image: "service-retail",
        body: "Call, message us on WhatsApp or use a form on this site with the products, quantity and delivery area.",
        chips: ["WhatsApp", "Phone", "Website form"],
      },
      {
        title: "Price and order confirmed",
        image: "service-documents",
        body: "We confirm the price, pack sizes and delivery date with you before anything is packed.",
      },
      {
        phase: "Prepare",
        title: "Sourcing",
        image: "other-agriculture",
        body: "Products come from growers, mills and suppliers we work with, chosen for consistent quality.",
      },
      {
        title: "Quality check",
        image: "basmati-rice",
        body: "Each batch is checked for grade, cleanliness and condition before packing.",
      },
      {
        title: "Packing and labelling",
        image: "service-packaging",
        body: "Packed in consumer, trade or bulk sizes and labelled clearly. Your own branding is available on request.",
        chips: ["Retail packs", "Trade cartons", "Custom branding"],
      },
      {
        phase: "Deliver",
        title: "Delivery",
        image: "service-sourcing",
        body: "Delivered to your shop, office or warehouse on the agreed date.",
      },
      {
        title: "Restock and follow-up",
        image: "food-powders",
        body: "We check in on how the products are selling and plan your next order with you.",
      },
    ],
  },
  {
    id: "export",
    label: "International export",
    intro: "Fourteen steps from the first conversation to a delivered container, and the next order.",
    cta: { label: "Request an export quote", href: "/export/" },
    steps: [
      {
        phase: "Plan",
        title: "Market research and buyer agreement",
        image: "service-documents",
        body: "We study demand, rules and prices in the destination market, then agree the product, specification and terms with the buyer.",
        chips: ["Specification", "Price and Incoterm", "Payment terms"],
      },
      {
        title: "Licences and registrations",
        image: "service-retail",
        body: "Exporting from Bangladesh needs the right registrations in place and current before an order is confirmed.",
        chips: ["Trade licence", "TIN and BIN (VAT)", "Export Registration Certificate", "Authorised-dealer bank"],
      },
      {
        phase: "Source and prepare",
        title: "Farm and supplier selection",
        image: "jute-products",
        body: "Growers and processors are chosen for quality and consistency, so every lot can be traced back to its source.",
        chips: ["Supplier checks", "Traceability"],
      },
      {
        title: "Pre-harvest planning",
        image: "grains",
        body: "Crop timing, volumes and quality targets are planned with growers to match the shipment date.",
      },
      {
        title: "Harvesting",
        image: "vegetables",
        body: "Produce is harvested at the right maturity and handled with care to protect its quality.",
      },
      {
        title: "Cleaning, sorting and grading",
        image: "basmati-rice",
        body: "Products are cleaned, sorted and graded to the agreed specification before they are packed.",
      },
      {
        title: "Packing and labelling",
        image: "service-packaging",
        body: "Export-grade packing, labelled for the destination: bulk, retail packs or the buyer’s own brand.",
        chips: ["Bulk", "Retail packs", "Private label"],
      },
      {
        title: "Storage and cold chain",
        image: "service-sourcing",
        body: "Goods are stored clean and dry. Fresh produce is pre-cooled and kept at the right temperature until loading.",
      },
      {
        phase: "Check and clear",
        title: "Quality inspection and certificates",
        image: "food-powders",
        body: "Each lot is inspected before it ships, with the certificates the buyer and the destination country require.",
        chips: ["Phytosanitary certificate", "Certificate of origin", "Lab tests if required"],
      },
      {
        title: "Export documents",
        image: "service-documents",
        body: "The shipping paperwork is prepared and checked against the buyer’s requirements, and the letter of credit where there is one.",
        chips: ["Commercial invoice", "Packing list", "EXP form", "Bill of lading or air waybill", "Insurance (CIF)"],
      },
      {
        title: "Customs clearance",
        image: "service-sourcing",
        body: "A licensed C&F agent lodges the bill of export and clears the goods through Bangladesh customs.",
      },
      {
        phase: "Ship and settle",
        title: "Shipment and tracking",
        image: "hero-container",
        body: "Goods leave by sea from Chattogram or by air, and the buyer receives the details to track the consignment.",
        chips: ["Sea freight", "Air freight"],
      },
      {
        title: "Payment and settlement",
        image: "service-documents",
        body: "Payment arrives through the bank on the agreed terms, and export proceeds are realised under Bangladesh Bank rules.",
        chips: ["Advance", "Letter of credit", "DP / DA"],
      },
      {
        title: "After-delivery follow-up",
        image: "service-retail",
        body: "We check the goods arrived as agreed, take the buyer’s feedback and plan the next shipment together.",
      },
    ],
  },
];
