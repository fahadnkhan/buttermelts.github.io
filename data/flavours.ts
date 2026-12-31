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
    id: "brown-butter-chocolate-chunk",
    name: "Brown Butter Chocolate Chunk",
    description:
      "Nutty browned butter, hand-chopped dark chocolate, a crackle of flaky salt on top.",
    tags: ["Signature"],
    price: 4.5,
    tone: "caramel",
    featured: true,
  },
  {
    id: "oat-toffee",
    name: "Salted Oat & Toffee",
    description:
      "Chewy centre, crisp edge, little shards of toffee that catch in the oats.",
    tags: ["Contains oats"],
    price: 4.25,
    tone: "butter",
    featured: true,
  },
  {
    id: "double-chocolate",
    name: "Double Chocolate",
    description:
      "Dark cocoa dough, molten chunks, sea salt. Best eaten within the hour, or warmed for ten seconds.",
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
