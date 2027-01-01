import Image from "next/image";
import { BoxBuilder } from "@/components/BoxBuilder";
import { Cookie, HeroCookie, type CookieKind } from "@/components/Cookie";
import { flavours } from "@/data/flavours";
import { site } from "@/lib/site";

const cardColour: Record<CookieKind, string> = {
  classic: "bg-butter",
  chip: "bg-sky",
  dipped: "bg-peach",
};

const steps = [
  { title: "1. You choose", body: "Any mix of flavours, from one cookie to three dozen." },
  { title: "2. I bake", body: "Your batch is baked the day before you get it." },
  { title: "3. You melt", body: "Pick up at the door or choose local delivery. I'll confirm by email." },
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

const wrap = "mx-auto max-w-7xl px-5 md:px-10";
const heading = "display text-[clamp(2.5rem,4.5vw,3.5rem)]";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="bg-accent text-paper">
        <div className={`${wrap} grid items-center gap-12 py-14 md:grid-cols-2 md:py-20`}>
          <div>
            <h1 className="display text-[clamp(3.75rem,9vw,7rem)]">
              Cookies
              <br />
              that <em className="text-butter italic">melt.</em>
            </h1>
            <p className="mt-6 max-w-sm text-lg">
              Real butter, brown sugar and a pinch of flaky salt. One bite and
              they&rsquo;re gone.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#box" className="btn btn-butter">Build your box</a>
              <a href="#flavours" className="btn btn-outline">See the flavours</a>
            </div>
          </div>
          <HeroCookie className="mx-auto w-full max-w-md" />
        </div>
      </section>

      {/* Flavours */}
      <section id="flavours" className={`${wrap} py-16 md:py-24`}>
        <h2 className={heading}>
          Three ways to <em className="italic">melt</em>
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {flavours.map((f) => (
            <li key={f.id}>
              <div className={`grid aspect-[4/3] place-items-center rounded-3xl ${cardColour[f.kind]}`}>
                <Cookie kind={f.kind} className="w-1/2" />
              </div>
              <h3 className="display mt-4 text-3xl">{f.short}</h3>
              <p className="mt-2 text-muted">{f.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Box builder */}
      <section id="box" className="bg-butter py-16 md:py-20">
        <BoxBuilder flavours={flavours} />
      </section>

      {/* Story */}
      <section className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-2 md:py-24`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sky">
          <Image
            src="/images/classic-buttermelt.jpg"
            alt="A tray of Classic Buttermelts dusted in icing sugar"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className={heading}>
            Made at home, made to <em className="italic">melt your heart</em>
          </h2>
          <p className="mt-5 text-muted">
            Every Buttermelts cookie starts in my own kitchen. I bake in small
            batches, only once you&rsquo;ve ordered, so your box never sits on a
            shelf.
          </p>
          <p className="mt-5 font-display text-2xl italic">Mariam</p>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ink py-16 text-paper md:py-20">
        <div className={wrap}>
          <h2 className={heading}>From my oven to your door</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.title}>
                <h3 className="display text-2xl text-butter">{s.title}</h3>
                <p className="mt-3">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
