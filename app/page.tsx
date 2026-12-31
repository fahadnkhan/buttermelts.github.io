import Link from "next/link";
import { Photo } from "@/components/Photo";
import { featuredFlavours } from "@/data/flavours";
import { site } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Choose",
    body: "Pick your flavours from the menu. Order one cookie or three dozen.",
  },
  {
    n: "02",
    title: "We bake",
    body: "Everything is baked in small batches, the day before your date, so it reaches you soft.",
  },
  {
    n: "03",
    title: "Collect",
    body: "Pick up at our door or have it delivered locally. We confirm details by email.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  url: site.url,
  description: site.description,
  servesCuisine: "Cookies",
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/logo.png`,
  sameAs: [site.instagram.url],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\u003c"),
        }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pt-14 md:px-10 md:pt-24">
        <h1 className="display text-[clamp(4rem,15.5vw,15rem)]">
          Cookies
          <br />
          that <em className="italic">melt.</em>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="max-w-md text-lg text-muted md:col-span-5">
            Small-batch cookies made with real butter, brown sugar and flaky
            salt. Baked at home, to order.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <Link href="/order" className="btn btn-primary">
              Order a box <span aria-hidden="true" className="arrow">&rarr;</span>
            </Link>
            <Link href="/menu" className="btn btn-ghost">
              See the menu
            </Link>
          </div>
        </div>

        <Photo
          alt="A tray of freshly baked brown butter chocolate chunk cookies"
          tone="caramel"
          label="hero, this week's bake"
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="mt-12 aspect-[4/5] w-full md:mt-16 md:aspect-[21/9]"
        />
        <div className="label mt-4 flex justify-between text-muted">
          <span>This week</span>
          <span>Brown butter chocolate chunk</span>
        </div>
      </section>

      {/* Statement */}
      <section className="mx-auto mt-32 max-w-7xl px-5 md:mt-48 md:px-10">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="label text-muted md:col-span-3">The idea</p>
          <p className="display reveal text-[clamp(2rem,4.6vw,4.25rem)] md:col-span-9">
            A cookie is best in the first hour. So we bake in small batches,
            to order, and put it in your hands while it still gives.
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto mt-32 max-w-7xl px-5 md:mt-48 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.5rem,6vw,5rem)]">On the tray</h2>
          <Link href="/menu" className="label underline underline-offset-8">
            Full menu
          </Link>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-12">
          {featuredFlavours.map((f, i) => (
            <li
              key={f.id}
              className={[
                "reveal",
                i === 0 && "md:col-span-7",
                i === 1 && "md:col-span-5 md:mt-40",
                i === 2 && "md:col-span-5 md:col-start-3 md:-mt-8",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Photo
                alt={f.name}
                src={f.image}
                tone={f.tone}
                label={f.name}
                sizes="(min-width: 768px) 58vw, 100vw"
                className={i === 0 ? "aspect-[4/5]" : "aspect-square"}
              />
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <h3 className="display text-3xl md:text-4xl">{f.name}</h3>
                <span className="label shrink-0">${f.price.toFixed(2)}</span>
              </div>
              <p className="mt-2 max-w-md text-muted">{f.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section className="mx-auto mt-32 max-w-7xl px-5 md:mt-48 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="display text-[clamp(2.5rem,6vw,5rem)] md:col-span-5">
            How it works
          </h2>
          <ol className="md:col-span-7">
            {steps.map((s) => (
              <li
                key={s.n}
                className="rule reveal grid grid-cols-[3.5rem_1fr] gap-4 py-8 first:border-t-0 first:pt-0 md:grid-cols-[5rem_1fr_2fr]"
              >
                <span className="label pt-2 text-muted">{s.n}</span>
                <h3 className="display text-3xl">{s.title}</h3>
                <p className="col-start-2 text-muted md:col-start-3">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Ingredients + CTA */}
      <section className="-mb-32 mt-32 bg-ink text-paper md:mt-48">
        <div className="mx-auto max-w-7xl px-5 pt-24 pb-32 md:px-10 md:pt-36 md:pb-44">
          <p className="label text-paper/55">What goes in</p>
          <p className="display mt-6 text-[clamp(2.75rem,9vw,8.5rem)]">
            <span className="bg-butter px-[0.12em] text-ink">Butter.</span>{" "}
            Brown sugar. Flour. Eggs. Flaky salt. Good chocolate.
          </p>
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <Link href="/order" className="btn btn-butter">
              Start your order <span aria-hidden="true" className="arrow">&rarr;</span>
            </Link>
            <p className="text-paper/65">
              Orders close {site.leadDays} days before your date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
