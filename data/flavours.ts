export type Tone = "butter" | "caramel" | "navy" | "cream";

export type Flavour = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  /** Price per cookie in CAD. */
  price: number;
  tone: Tone;
  /** Path under /public, e.g. "/images/brown-butter.jpg". Leave empty to show a placeholder. */
  image?: string;
  featured?: boolean;
};

// TODO: replace these sample flavours, descriptions and prices with the real menu.
export const flavours: Flavour[] = [
  {
    id: "classic-buttermelt",
    name: "Classic Buttermelt",
    description:
      "Buttery cookie that melts in first bite.",
    tags: ["Signature"],
    price: 4.5,
    tone: "caramel",
    image: "/images/classic-buttermelt.jpg",
    featured: true,
  },
  {
    id: "chocolate-chip-buttermelt",
    name: "Chocolate Chip Buttermelt",
    description:
      "Our buttery melt, loaded with chocolate chips.",
    tags: [],
    price: 4.25,
    tone: "butter",
    featured: true,
  },
  {
    id: "chocolate-dipped-buttermelts",
    name: "Chocolate Dipped Buttermelts",
    description:
      "Our original Buttermelts dipped in smooth and decadent Belgian chocolate.",
    tags: ["Rich"],
    price: 4.5,
    tone: "navy",
    featured: true,
  },
  {
    id: "cardamom-snickerdoodle",
    name: "Cardamom Snickerdoodle",
    description:
      "Soft and tangy, rolled in cinnamon sugar with a quiet hit of cardamom.",
    tags: ["Seasonal"],
    price: 4.0,
    tone: "cream",
  },
  {
    id: "lemon-shortbread",
    name: "Lemon Shortbread",
    description:
      "Pure butter shortbread that dissolves on the tongue, brightened with lemon zest.",
    tags: ["Butter-forward"],
    price: 3.75,
    tone: "butter",
  },
];

export const featuredFlavours = flavours.filter((f) => f.featured);
