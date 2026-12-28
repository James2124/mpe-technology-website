import type { CreateProductInput } from "../product-store-types";

export type InfoGroup = { title: string; items: string[] };

export type InfoSection =
  | { kind: "list"; eyebrow: string; intro?: string; items: string[]; paragraphs?: string[] }
  | { kind: "groups"; eyebrow: string; intro?: string[]; subheading?: string; groups: InfoGroup[]; paragraphs?: string[] }
  | { kind: "text"; eyebrow?: string; paragraphs: string[] }
  | { kind: "images"; eyebrow?: string; images: { src: string; alt: string }[] };

export type InfoProductGroup = {
  title?: string;
  logo?: { src: string; alt: string };
  products: CreateProductInput[];
  photos: string[];
};

export type ProductInfo = {
  path: string;
  title: string;
  description: string;
  logo?: { src: string; alt: string };
  productGroups: InfoProductGroup[];
  sections: InfoSection[];
  /** Overrides the product groups' photos when photos are organised differently. */
  photoGroups?: { title?: string; photos: string[] }[];
  simplyPut?: { label: string; text: string };
};

export function productSlug(name: string) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function infoProduct(
  input: Pick<CreateProductInput, "name" | "category" | "subtitle" | "description" | "features" | "specs" | "imagePath"> & {
    galleryImages?: string[];
  },
): CreateProductInput {
  return { ...input, externalUrl: null, featured: false };
}

type RangeBase = Pick<CreateProductInput, "category" | "description" | "features">;

/** Products cut from a supplier catalogue (see db/catalog-range.ts). */
export function rangeProduct(
  item: { name: string; subtitle: string; imagePath: string; specs?: Record<string, string> },
  base: RangeBase,
): CreateProductInput {
  return infoProduct({
    ...base,
    name: item.name,
    subtitle: item.subtitle,
    specs: { Type: item.subtitle, ...item.specs },
    imagePath: item.imagePath,
    galleryImages: [],
  });
}

/** One product group per catalogue section (the items' subtitle). */
export function rangeGroups(products: CreateProductInput[]): InfoProductGroup[] {
  const titles = [...new Set(products.map((product) => product.subtitle))];
  return titles.map((title) => ({ title, products: products.filter((product) => product.subtitle === title), photos: [] }));
}
