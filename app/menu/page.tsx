import type { Metadata } from "next";
import { Damion, Lobster } from "next/font/google";
import { MenuCta, MenuList } from "@/components/MenuList";
import { flavours } from "@/data/flavours";

// Closest Google font to the lettering in the logo.
const logoFont = Lobster({ weight: "400", subsets: ["latin"] });
const taglineFont = Damion({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Menu",
  description:
    "This season's small-batch cookies: Classic Buttermelts, Chocolate Chip Buttermelts, and more.",
};

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 pb-32 md:px-10 md:pt-24">
      <p className="label text-muted">Menu</p>
      <h1
        className={`${logoFont.className} mt-4 text-[clamp(3rem,7vw,5.5rem)] leading-none`}
      >
        Buttermelts
      </h1>
      <p className={`${taglineFont.className} mt-4 text-3xl md:text-4xl`}>
        Melt in your mouth butter cookies
      </p>
      <p className="mt-8 max-w-lg text-lg text-muted">
        Every cookie is baked to order in small batches. Order any mix of
        flavours, a few or a few dozen.
      </p>

      <div className="mt-20">
        <MenuList items={flavours} />
        <MenuCta />
      </div>
    </section>
  );
}
