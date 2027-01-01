export type Tone = "butter" | "caramel" | "navy" | "cream";

export type Flavour = {
  id: string;
  name: string;
  /** Shorter name for the home page. */
  short: string;
  /** Which home page illustration to draw. */
  kind: "classic" | "chip" | "dipped";
  description: string;
  tags: string[];
  tone: Tone;
  /** Path under /public, e.g. "/images/brown-butter.jpg". Leave empty to show a placeholder. */
  image?: string;
  featured?: boolean;
};

// TODO: replace these sample flavours, descriptions with the real menu.
export const flavours: Flavour[] = [
  {
    id: "classic-buttermelt",
    name: "Classic Buttermelts",
    short: "Classic",
    kind: "classic",
    description:
      "Soft, buttery, and gone in one melt.",
    tags: ["Signature"],
    tone: "caramel",
    image: "/images/classic-buttermelt.jpg",
    featured: true,
  },
  {
    id: "chocolate-chip-buttermelt",
    name: "Chocolate Chip Buttermelts",
    short: "Chocolate Chip",
    kind: "chip",
    description:
      "Our classic melt, packed with chocolate chips.",
    tags: [],
    tone: "butter",
    featured: true,
  },
  {
    id: "chocolate-dipped-buttermelts",
    name: "Chocolate Dipped Buttermelts",
    short: "Chocolate Dipped",
    kind: "dipped",
    description:
      "Our classic melt, dipped in Belgian chocolate.",
    tags: ["Rich"],
    tone: "navy",
    featured: true,
  },
];

export const featuredFlavours = flavours.filter((f) => f.featured);
