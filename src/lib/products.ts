import type { ImageName } from "@/components/Picture";

export const categories = [
  {
    id: "vegetables",
    filterLabel: "Vegetables",
    formLabel: "Vegetables",
    index: "01",
    kicker: "Fresh",
    title: "Fresh vegetables",
    summary: "Seasonal selection. Your specifications.",
    productsSummary: "Seasonal selection. Your specifications.",
    image: "vegetables",
    alt: "Assortment of fresh vegetables including aubergine, cabbage, broccoli, peppers, tomatoes and carrots",
  },
  {
    id: "rice",
    filterLabel: "Basmati rice",
    formLabel: "Basmati rice",
    index: "02",
    kicker: "Grains",
    title: "Basmati rice",
    summary: "Varieties and packing to discuss.",
    productsSummary: "Varieties and packing to discuss.",
    image: "basmati-rice",
    alt: "Bowl of long-grain basmati rice beside stalks of rice",
  },
  {
    id: "other",
    filterLabel: "Other enquiries",
    formLabel: "Other agricultural products",
    index: "03",
    kicker: "On request",
    title: "Other agricultural goods",
    summary: "A sourcing enquiry starts with your list.",
    productsSummary: "Availability confirmed per enquiry.",
    image: "other-agriculture",
    alt: "Bowls of chickpeas, red lentils, turmeric and cumin with dried chillies",
  },
] as const satisfies ReadonlyArray<{ id: string; image: ImageName } & Record<string, string>>;

export type CategoryId = (typeof categories)[number]["id"];

export const formCategories = [
  ...categories.map((c) => ({ value: c.id, label: c.formLabel })),
  { value: "enquiry", label: "Other enquiry" },
] as const;

export function isCategoryId(value: string | null | undefined): value is CategoryId {
  return categories.some((c) => c.id === value);
}

export const riceSpec = [
  { label: "Variety", value: "1121 / other requested varieties" },
  { label: "Processing", value: "Steam / white sella / golden sella" },
  { label: "Packing", value: "Retail / food-service / bulk enquiry" },
  { label: "Origin", value: "India or Pakistan — specify preference" },
] as const;
