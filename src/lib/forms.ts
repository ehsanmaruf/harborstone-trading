import { formCategories } from "./products";

/**
 * Form definitions. Every enquiry form on the site is rendered by
 * <EnquiryForm> from one of these, so validation, the WhatsApp hand-off and
 * the endpoint POST behave the same everywhere.
 */

export type Option = { value: string; label: string; group?: string };

export type FieldKind = "text" | "email" | "tel" | "textarea" | "select" | "checkboxes" | "radios";

export type FieldDef = {
  name: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
  /** Character limit; defaults by kind. */
  max?: number;
  /** Span both columns on wide screens. */
  wide?: boolean;
  options?: readonly Option[];
  /** Message shown when a required field is empty. */
  requiredMessage?: string;
};

export type FormDef = {
  id: FormId;
  /** Heading of the WhatsApp message and the email subject. */
  title: string;
  /** Field whose value is appended to the email subject. */
  subjectField: string;
  legend: string;
  fields: readonly FieldDef[];
  submitLabel: string;
  consentLabel: string;
  successTitle: string;
  successBody: string;
};

export type FormId = "general" | "corporate" | "retailer" | "export" | "rfq";

const opts = (...labels: string[]): Option[] => labels.map((label) => ({ value: label, label }));

const retailRange = opts(
  "Rice",
  "Pulses (lentils, chickpeas)",
  "Sugar",
  "Food powders and spices",
  "Fresh vegetables",
  "Jute bags and packaging",
  "Gift packs",
  "Other",
);

/* ----------------------------------------------------------------------------
 * Shared contact fields
 * ------------------------------------------------------------------------- */

const fullName: FieldDef = {
  name: "fullName",
  label: "Full name",
  kind: "text",
  required: true,
  autoComplete: "name",
  placeholder: "Your name",
  max: 120,
  requiredMessage: "Enter your full name.",
};

const phone = (required: boolean, hint?: string): FieldDef => ({
  name: "phone",
  label: "Phone / WhatsApp",
  kind: "tel",
  required,
  autoComplete: "tel",
  placeholder: "e.g. +880 1XXX-XXXXXX",
  hint,
  requiredMessage: "Enter a phone or WhatsApp number.",
});

const email = (required: boolean, label = "Business email"): FieldDef => ({
  name: "email",
  label,
  kind: "email",
  required,
  autoComplete: "email",
  placeholder: "you@company.com",
  requiredMessage: "Enter your email address.",
});

const details = (placeholder: string, label = "Anything else we should know"): FieldDef => ({
  name: "details",
  label,
  kind: "textarea",
  wide: true,
  placeholder,
});

/* ----------------------------------------------------------------------------
 * Forms
 * ------------------------------------------------------------------------- */

export const forms: Record<FormId, FormDef> = {
  general: {
    id: "general",
    title: "General enquiry",
    subjectField: "company",
    legend: "Enquiry details",
    submitLabel: "Send enquiry",
    consentLabel: "You may contact me about this enquiry.",
    successTitle: "Your enquiry has been sent.",
    successBody: "We’ll contact you using the details provided.",
    fields: [
      fullName,
      { name: "company", label: "Company", kind: "text", required: true, autoComplete: "organization", placeholder: "Company name", requiredMessage: "Enter your company name." },
      email(true),
      phone(false, "Include the country code."),
      {
        name: "category",
        label: "Product category",
        kind: "select",
        required: true,
        options: formCategories,
        requiredMessage: "Select a product category.",
      },
      { name: "destination", label: "Destination country / city", kind: "text", required: true, autoComplete: "country-name", placeholder: "Country, city or port", requiredMessage: "Enter the destination." },
      { name: "quantity", label: "Estimated quantity", kind: "text", placeholder: "Quantity and unit, e.g. tonnes" },
      { name: "timing", label: "Preferred timing", kind: "text", placeholder: "Month or date range" },
      details("Variety, grade, origin preference, pack sizes…", "Specifications and packaging"),
    ],
  },

  corporate: {
    id: "corporate",
    title: "Corporate order quote request",
    subjectField: "company",
    legend: "Corporate order details",
    submitLabel: "Request a quote",
    consentLabel: "You may contact me about this quote request.",
    successTitle: "Your quote request has been sent.",
    successBody: "We’ll review the quantity and delivery date and reply with a quotation.",
    fields: [
      fullName,
      { name: "designation", label: "Designation", kind: "text", autoComplete: "organization-title", placeholder: "e.g. Admin Manager, HR, Procurement" },
      { name: "company", label: "Company / organisation", kind: "text", required: true, autoComplete: "organization", placeholder: "Company name", requiredMessage: "Enter your company or organisation name." },
      email(true, "Work email"),
      phone(true),
      {
        name: "orderType",
        label: "Type of order",
        kind: "select",
        required: true,
        requiredMessage: "Select the type of order.",
        options: opts(
          "Corporate gifts (Eid, festivals, events)",
          "Staff or office supply",
          "Canteen or food service",
          "Custom-branded products",
          "Bulk purchase",
          "Other",
        ),
      },
      {
        name: "products",
        label: "Products needed",
        kind: "checkboxes",
        required: true,
        wide: true,
        requiredMessage: "Select at least one product.",
        options: retailRange,
      },
      { name: "quantity", label: "Quantity", kind: "text", required: true, placeholder: "e.g. 500 gift packs, 2 tonnes rice", requiredMessage: "Enter the quantity you need." },
      { name: "budget", label: "Budget (optional)", kind: "text", placeholder: "Per pack or total, in BDT" },
      { name: "deliveryLocation", label: "Delivery location", kind: "text", required: true, autoComplete: "address-level2", placeholder: "City and area", requiredMessage: "Enter the delivery location." },
      { name: "deliveryDate", label: "Needed by", kind: "text", required: true, placeholder: "Date or week, e.g. 15 March", requiredMessage: "Enter when you need the order." },
      {
        name: "branding",
        label: "Branding",
        kind: "radios",
        options: opts("No branding", "Our logo on packaging", "Fully custom packaging"),
      },
      {
        name: "frequency",
        label: "How often",
        kind: "radios",
        options: opts("One-time order", "Monthly", "Quarterly", "Seasonal"),
      },
      details("Pack contents, sizes, delivery instructions, invoice/VAT requirements…"),
    ],
  },

  retailer: {
    id: "retailer",
    title: "Retailer application",
    subjectField: "shopName",
    legend: "Retailer application",
    submitLabel: "Submit application",
    consentLabel: "You may contact me about this application. The details I have given are correct.",
    successTitle: "Your application has been sent.",
    successBody: "We’ll review it and call you to discuss trade prices, delivery and the next steps.",
    fields: [
      { ...fullName, label: "Owner / contact name" },
      { name: "shopName", label: "Shop / business name", kind: "text", required: true, autoComplete: "organization", placeholder: "Business name", requiredMessage: "Enter your shop or business name." },
      phone(true, "We’ll call or message you on this number."),
      email(false, "Email (optional)"),
      {
        name: "businessType",
        label: "Type of business",
        kind: "select",
        required: true,
        requiredMessage: "Select your type of business.",
        options: opts(
          "Grocery shop",
          "Super shop / supermarket",
          "Online shop / F-commerce",
          "Wholesaler / distributor",
          "Restaurant / café",
          "Pharmacy / convenience store",
          "Other",
        ),
      },
      { name: "district", label: "District", kind: "text", required: true, autoComplete: "address-level1", placeholder: "e.g. Dhaka", requiredMessage: "Enter your district." },
      { name: "address", label: "Shop address", kind: "text", required: true, wide: true, autoComplete: "street-address", placeholder: "Area, road, market name", requiredMessage: "Enter your shop address." },
      {
        name: "yearsInBusiness",
        label: "Years in business",
        kind: "select",
        options: opts("Less than 1 year", "1–3 years", "3–5 years", "More than 5 years"),
      },
      {
        name: "outlets",
        label: "Number of outlets",
        kind: "select",
        options: opts("1", "2–5", "6–20", "More than 20", "Online only"),
      },
      { name: "tradeLicence", label: "Trade licence number (optional)", kind: "text", placeholder: "If available", max: 60 },
      {
        name: "monthlyPurchase",
        label: "Expected monthly purchase",
        kind: "select",
        options: opts("Under ৳50,000", "৳50,000 – ৳2 lakh", "৳2 – 5 lakh", "Over ৳5 lakh", "Not sure yet"),
      },
      {
        name: "products",
        label: "Products you want to stock",
        kind: "checkboxes",
        required: true,
        wide: true,
        requiredMessage: "Select at least one product.",
        options: retailRange,
      },
      {
        name: "heardFrom",
        label: "How did you hear about us?",
        kind: "select",
        wide: true,
        options: opts("Facebook", "Our sales team", "Another retailer", "Search", "Other"),
      },
      details("Delivery needs, credit terms, questions…"),
    ],
  },

  export: {
    id: "export",
    title: "Export quote request",
    subjectField: "company",
    legend: "Import quotation details",
    submitLabel: "Request a quotation",
    consentLabel: "You may contact me about this quotation request.",
    successTitle: "Your quotation request has been sent.",
    successBody: "We’ll review the products, quantity and destination and reply with a quotation or questions.",
    fields: [
      fullName,
      { name: "company", label: "Company", kind: "text", required: true, autoComplete: "organization", placeholder: "Company name", requiredMessage: "Enter your company name." },
      email(true),
      phone(false, "Include the country code."),
      { name: "country", label: "Country", kind: "text", required: true, autoComplete: "country-name", placeholder: "Importing country", requiredMessage: "Enter your country." },
      { name: "companyWebsite", label: "Company website (optional)", kind: "text", autoComplete: "url", placeholder: "www.example.com" },
      {
        name: "buyerType",
        label: "Your business",
        kind: "select",
        required: true,
        requiredMessage: "Select your type of business.",
        options: opts(
          "Importer",
          "Distributor / wholesaler",
          "Retail chain",
          "Brand (private label)",
          "Food manufacturer",
          "Buying agent",
          "Other",
        ),
      },
      {
        name: "range",
        label: "Product range",
        kind: "checkboxes",
        required: true,
        requiredMessage: "Select jute products, food powders or both.",
        options: [
          { value: "jute", label: "Jute products" },
          { value: "powders", label: "Food powders" },
        ],
      },
      {
        name: "products",
        label: "Products",
        kind: "checkboxes",
        wide: true,
        hint: "Select all that apply. Add anything else in the notes.",
        options: [
          ...[
            "Jute shopping / tote bags",
            "Hessian sacks and bags",
            "Hessian cloth",
            "Jute yarn and twine",
            "Jute rope",
            "Promotional / gift bags",
            "Home décor, rugs and mats",
          ].map((label) => ({ value: label, label, group: "Jute products" })),
          ...[
            "Turmeric powder",
            "Red chilli powder",
            "Coriander powder",
            "Cumin powder",
            "Ginger powder",
            "Garlic powder",
            "Mixed spice / curry blends",
          ].map((label) => ({ value: label, label, group: "Food powders" })),
        ],
      },
      { name: "quantity", label: "Quantity", kind: "text", required: true, placeholder: "e.g. 1 × 20ft container, 10,000 pcs, 5 MT", requiredMessage: "Enter the quantity." },
      { name: "destinationPort", label: "Destination port", kind: "text", required: true, placeholder: "Port and country", requiredMessage: "Enter the destination port." },
      {
        name: "incoterm",
        label: "Shipping terms",
        kind: "select",
        options: opts("FOB", "CFR", "CIF", "EXW", "DAP", "Not sure — please advise"),
      },
      {
        name: "packaging",
        label: "Packaging",
        kind: "select",
        options: opts("Bulk", "Retail packs", "Private label (your brand)", "To discuss"),
      },
      { name: "certifications", label: "Certificates or tests required", kind: "text", wide: true, placeholder: "e.g. phytosanitary, certificate of origin, lab analysis, Halal" },
      {
        name: "samples",
        label: "Samples",
        kind: "radios",
        options: opts("Yes, I’d like samples", "Not at this stage"),
      },
      { name: "timing", label: "Shipment timing", kind: "text", placeholder: "Month or date range" },
      { name: "targetPrice", label: "Target price (optional)", kind: "text", placeholder: "Price, currency and unit" },
      details("Specifications, sizes, GSM, colours, printing, mesh size, moisture, pack sizes…", "Specifications and notes"),
    ],
  },

  rfq: {
    id: "rfq",
    title: "Request for quotation (RFQ)",
    subjectField: "product",
    legend: "Request for quotation",
    submitLabel: "Send request",
    consentLabel: "You may contact me about this request.",
    successTitle: "Your request has been sent.",
    successBody: "We’ll review the product, quantity and packaging and reply with a quotation or questions.",
    fields: [
      fullName,
      { name: "company", label: "Company", kind: "text", required: true, autoComplete: "organization", placeholder: "Company name", requiredMessage: "Enter your company name." },
      email(true, "Email"),
      { ...phone(true, "Include the country code."), label: "WhatsApp / phone" },
      { name: "country", label: "Country", kind: "text", required: true, autoComplete: "country-name", placeholder: "e.g. Bangladesh, UAE, Germany", requiredMessage: "Enter your country." },
      {
        name: "product",
        label: "Product",
        kind: "select",
        required: true,
        options: formCategories,
        requiredMessage: "Select a product.",
      },
      { name: "quantity", label: "Quantity", kind: "text", required: true, placeholder: "e.g. 5 MT, 1 × 20ft container, 2,000 packs", requiredMessage: "Enter the quantity you need." },
      {
        name: "packaging",
        label: "Preferred packaging",
        kind: "select",
        options: opts("Bulk", "Retail packs", "Private label (your brand)", "Custom branded packaging", "To discuss"),
      },
      details("Variety or grade, pack sizes, destination port, timing, target price…", "Message"),
    ],
  },
};
