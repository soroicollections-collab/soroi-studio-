// Canonical property slugs shared across the Soroi sister apps (Media Portal,
// Graphic Designer, Quotation Maker) — kept in sync with
// `/Volumes/SOROI/Graphic Designer/CLAUDE.md`.
export const SOROI_PROPERTIES = [
  { slug: "mara-bush-camp", name: "Soroi Mara Bush Camp", region: "Maasai Mara" },
  { slug: "private-wing", name: "Soroi Private Wing", region: "Maasai Mara" },
  { slug: "luxury-migration-camp", name: "Soroi Luxury Migration Camp", region: "Maasai Mara" },
  { slug: "lions-bluff", name: "Soroi Lions Bluff Lodge", region: "Tsavo / Lumo Conservancy" },
  { slug: "leopards-lair", name: "Soroi Leopards Lair", region: "Tsavo / Lumo Conservancy" },
  { slug: "cheetah-tented-camp", name: "Soroi Cheetah Tented Camp", region: "Tsavo / Lumo Conservancy" },
  { slug: "larsens-camp", name: "Soroi Larsens Camp", region: "Samburu" },
  { slug: "samburu-lodge", name: "Soroi Samburu Lodge", region: "Samburu" },
  { slug: "amboseli", name: "Soroi Amboseli", region: "Amboseli" },
  { slug: "diani", name: "Soroi Blue Diani", region: "Coastal" },
  { slug: "nairobi", name: "Soroi Nairobi", region: "Nairobi" },
] as const;

export type SoroiPropertySlug = (typeof SOROI_PROPERTIES)[number]["slug"];

export const SOROI_PROPERTY_SLUGS = SOROI_PROPERTIES.map((p) => p.slug);

export const PHOTO_SECTIONS = [
  "room",
  "public_area",
  "wildlife",
  "gastronomy",
  "activities",
] as const;
