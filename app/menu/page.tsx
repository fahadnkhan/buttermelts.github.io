import type { Metadata } from "next";
import { MenuCta, MenuList } from "@/components/MenuList";
import { flavours } from "@/data/flavours";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "This season's small-batch cookies: brown butter chocolate chunk, salted oat and toffee, and more.",
};

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 md:px-10 md:pt-24">
      <p className="label text-muted">Menu</p>
      <h1 className="display mt-4 text-[clamp(3.5rem,11vw,10rem)]">
        What&rsquo;s baking
      </h1>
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
