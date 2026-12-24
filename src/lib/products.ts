import type { ImageName } from "@/components/Picture";

/**
 * Product groups. A category can sit in more than one group
 * (food powders are both a food staple and an export line).
 */
export const productGroups = [
  { id: "food", label: "Food staples", summary: "Packed for retail, corporate orders and food service." },
  { id: "commodities", label: "Agri-commodities", summary: "Traded and supplied in bulk for mills, processors and wholesalers." },
  { id: "export", label: "Bangladesh exports", summary: "Jute products and food powders for importers." },
] as const;

export type GroupId = (typeof productGroups)[number]["id"];

/** Background style for categories without photography yet (see CategoryVisual). */
export type Tone = "jute" | "spice" | "grain" | "seed" | "sand" | "cotton" | "lime" | "forest";

type CategoryDef = {
  id: string;
  /** Label in the quote form's category list */
  formLabel: string;
  kicker: string;
  title: string;
  summary: string;
  items: readonly string[];
  groups: readonly GroupId[];
  image: ImageName | null;
  alt: string;
  tone: Tone;
  /** Spec-sheet rows. Only what the business already states; the rest is confirmed per quotation. */
  spec: ReadonlyArray<{ label: string; value: string }>;
};

export const categories = [
  {
    id: "rice",
    formLabel: "Rice",
    kicker: "Grains",
    title: "Rice",
    summary: "Basmati, aromatic and everyday rice, from retail packs to bulk.",
    items: ["Basmati rice (1121, steam, sella)", "Aromatic rice (Chinigura, Kalijira)", "Miniket and non-basmati rice", "Parboiled rice", "Broken rice"],
    groups: ["food", "commodities"],
    image: "basmati-rice",
    alt: "Close-up of long, slender grains of uncooked basmati rice",
    tone: "grain",
    spec: [
      { label: "Variety", value: "1121 basmati, aromatic, miniket or as requested" },
      { label: "Processing", value: "Steam / white sella / golden sella / parboiled" },
      { label: "Packing", value: "Retail packs, food service or bulk" },
      { label: "Origin", value: "Bangladesh, India or Pakistan: tell us your preference" },
    ],
  },
  {
    id: "pulses",
    formLabel: "Pulses",
    kicker: "Protein",
    title: "Pulses",
    summary: "Lentils, chickpeas, peas and beans, whole or split.",
    items: ["Red lentils (masoor)", "Green lentils", "Chickpeas (kabuli and desi)", "Mung beans", "Yellow and green peas", "Black matpe (urad)", "Chana dal", "Faba beans", "Pigeon peas"],
    groups: ["food", "commodities"],
    image: "other-agriculture",
    alt: "Open sacks of lentils, pulses and grains at a market stall",
    tone: "sand",
    spec: [
      { label: "Form", value: "Whole or split, cleaned and sorted" },
      { label: "Grade", value: "Agreed against your specification" },
      { label: "Packing", value: "Retail packs, food service or bulk bags" },
      { label: "Origin", value: "Confirmed in your quotation" },
    ],
  },
  {
    id: "powders",
    formLabel: "Food powders and spices",
    kicker: "Spices",
    title: "Food powders",
    summary: "Turmeric, chilli, coriander, cumin and blends.",
    items: ["Turmeric powder", "Red chilli powder", "Coriander powder", "Cumin powder", "Ginger powder", "Garlic powder", "Mixed spice and curry blends"],
    groups: ["food", "export"],
    image: "food-powders",
    alt: "Steel spice tin holding turmeric, chilli, coriander and other ground spices",
    tone: "spice",
    spec: [
      { label: "Form", value: "Ground single spices and blends" },
      { label: "Packing", value: "Bulk bags, retail packs or private label" },
      { label: "Quality", value: "Specification and lab tests agreed per order" },
      { label: "Samples", value: "Available on request" },
    ],
  },
  {
    id: "sugar",
    formLabel: "Sugar",
    kicker: "Sweeteners",
    title: "Sugar",
    summary: "White and raw sugar, from bags to bulk.",
    items: ["White refined sugar", "Raw sugar", "Retail packs", "50 kg bags and bulk"],
    groups: ["food", "commodities"],
    image: "sugar",
    alt: "Clay bowl filled with white granulated sugar",
    tone: "cotton",
    spec: [
      { label: "Type", value: "White refined or raw sugar" },
      { label: "Packing", value: "Retail packs, 50 kg bags or bulk" },
      { label: "Grade", value: "Agreed against your specification" },
      { label: "Origin", value: "Confirmed in your quotation" },
    ],
  },
  {
    id: "vegetables",
    formLabel: "Fresh vegetables",
    kicker: "Fresh",
    title: "Fresh vegetables",
    summary: "Seasonal selection to your specifications.",
    items: ["Potatoes and onions", "Seasonal vegetables", "Graded and packed to order"],
    groups: ["food"],
    image: "vegetables",
    alt: "Market stall with fresh peppers, tomatoes, cucumbers and melons",
    tone: "lime",
    spec: [
      { label: "Range", value: "Potatoes, onions and seasonal vegetables" },
      { label: "Grading", value: "Graded and packed to order" },
      { label: "Availability", value: "Seasonal: confirmed per enquiry" },
      { label: "Origin", value: "Confirmed in your quotation" },
    ],
  },
  {
    id: "grains",
    formLabel: "Grains (wheat, maize)",
    kicker: "Cereals",
    title: "Grains",
    summary: "Milling wheat and coarse grains for mills and feed.",
    items: ["Milling wheat", "Maize (corn)", "Barley", "Sorghum", "Millet"],
    groups: ["commodities"],
    image: "grains",
    alt: "Dried maize kernels spread on hessian cloth",
    tone: "grain",
    spec: [
      { label: "Range", value: "Milling wheat, maize, barley, sorghum, millet" },
      { label: "Use", value: "Milling, processing and feed" },
      { label: "Packing", value: "Bags or bulk, per order" },
      { label: "Origin", value: "Confirmed in your quotation" },
    ],
  },
  {
    id: "nuts",
    formLabel: "Edible nuts",
    kicker: "Nuts",
    title: "Edible nuts",
    summary: "Raw and processed cashew, and groundnuts.",
    items: ["Raw cashew nuts (RCN)", "Cashew kernels", "Peanuts (groundnuts)"],
    groups: ["commodities"],
    image: "edible-nuts",
    alt: "Glass bowl of mixed nuts including cashews, almonds and peanuts",
    tone: "sand",
    spec: [
      { label: "Form", value: "Raw cashew nuts, cashew kernels, peanuts" },
      { label: "Grade", value: "Agreed against your specification" },
      { label: "Packing", value: "Confirmed per order" },
      { label: "Origin", value: "Confirmed in your quotation" },
    ],
  },
  {
    id: "jute",
    formLabel: "Jute products",
    kicker: "Natural fibre",
    title: "Jute products",
    summary: "Bags, hessian, yarn, rope and décor.",
    items: ["Shopping and tote bags", "Hessian sacks and cloth", "Jute yarn and twine", "Jute rope", "Promotional and gift bags", "Home décor, rugs and mats"],
    groups: ["export"],
    image: "jute-products",
    alt: "Bundles of jute sticks stacked to dry along a village path in Bangladesh",
    tone: "jute",
    spec: [
      { label: "Customisation", value: "Size, print, logo, handles, lining" },
      { label: "Packing", value: "Bales or cartons, per order" },
      { label: "MOQ", value: "Confirmed per product and finish" },
      { label: "Origin", value: "Bangladesh" },
    ],
  },
  {
    id: "other",
    formLabel: "Other agricultural products",
    kicker: "On request",
    title: "Something else",
    summary: "Send us your list. We confirm availability per enquiry.",
    items: ["Sourcing on request"],
    groups: ["food", "commodities"],
    image: null,
    alt: "",
    tone: "lime",
    spec: [
      { label: "Range", value: "Send us your product list" },
      { label: "Availability", value: "Confirmed per enquiry" },
    ],
  },
] as const satisfies ReadonlyArray<CategoryDef>;

export type Category = (typeof categories)[number];
export type CategoryId = Category["id"];

/** Two-digit position, shown on cards. */
export const categoryIndex = (id: CategoryId) => String(categories.findIndex((c) => c.id === id) + 1).padStart(2, "0");

export const formCategories: ReadonlyArray<{ value: string; label: string }> = [
  ...categories.map((c) => ({ value: c.id, label: c.formLabel })),
  { value: "enquiry", label: "Other enquiry" },
];

export function isCategoryId(value: string | null | undefined): value is CategoryId {
  return categories.some((c) => c.id === value);
}

export function isGroupId(value: string | null | undefined): value is GroupId {
  return productGroups.some((g) => g.id === value);
}

export const riceSpec = categories[0].spec;
