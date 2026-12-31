import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "Story",
  description: "Why Buttermelts bakes small batches, to order, at home.",
};

// TODO: sample copy. Replace with the real Buttermelts story.
export default function StoryPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-10 md:pt-24">
        <p className="label text-muted">Story</p>
        <h1 className="display mt-4 text-[clamp(3.5rem,11vw,10rem)]">
          Good things
          <br />
          take butter.
        </h1>
      </section>

      <section className="mx-auto mt-20 grid max-w-7xl gap-12 px-5 md:mt-32 md:grid-cols-12 md:px-10">
        <Photo
          alt="Cookie dough being scooped onto a baking tray"
          tone="cream"
          label="kitchen, scooping dough"
          className="aspect-[4/5] md:col-span-5"
        />
        <div className="md:col-span-6 md:col-start-7 md:pt-24">
          <p className="display reveal text-[clamp(1.75rem,3.2vw,2.75rem)]">
            Buttermelts is a home kitchen with one rule: a cookie should taste
            as good as it smells while it bakes.
          </p>
          <div className="mt-10 space-y-6 text-lg text-muted">
            <p>
              That means real butter, creamed properly. Brown sugar for the
              chew. Chocolate we chop by hand so it melts in pools instead of
              chips. And a pinch of flaky salt on top, because sweet needs
              something to push against.
            </p>
            <p>
              We bake small batches to order, the day before you need them, so
              nothing sits on a shelf. You get soft centres, crisp edges and a
              cookie that is still fresh when it reaches you.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-7xl px-5 md:mt-48 md:px-10">
        <div className="rule grid gap-10 pt-12 md:grid-cols-3">
          {[
            ["Small batches", "A few dozen at a time, never more than we can bake well."],
            ["Made to order", "No shelf stock. Your cookies are baked for your date."],
            ["Honest ingredients", "Butter, sugar, flour, eggs, salt, chocolate. Nothing you need a label to decode."],
          ].map(([title, body]) => (
            <div key={title} className="reveal">
              <h2 className="display text-3xl">{title}</h2>
              <p className="mt-3 text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <Link href="/order" className="btn btn-primary">
            Order a box <span aria-hidden="true" className="arrow">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
