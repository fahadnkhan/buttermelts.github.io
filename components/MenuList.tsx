"use client";

import Link from "next/link";
import { useState } from "react";
import type { Flavour } from "@/data/flavours";
import { Photo } from "./Photo";

export function MenuList({ items }: { items: Flavour[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <ol className="lg:col-span-7">
        {items.map((f, i) => (
          <li
            key={f.id}
            onMouseEnter={() => setActive(i)}
            className="rule group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 gap-y-3 py-8 md:grid-cols-[3.5rem_1fr_auto]"
          >
            <span className="label pt-3 text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2
                className="display text-3xl underline-offset-8 group-hover:underline md:text-5xl"
              >
                {f.name}
              </h2>
              <p className="mt-3 max-w-md text-muted">{f.description}</p>
              {f.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {f.tags.map((t) => (
                    <li
                      key={t}
                      className="label rounded-full border border-line px-3 py-1"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <span className="label pt-3">${f.price.toFixed(2)}</span>

            <Photo
              alt={f.name}
              src={f.image}
              tone={f.tone}
              sizes="100vw"
              className="col-span-full mt-2 aspect-[16/10] lg:hidden"
            />
          </li>
        ))}
        <li className="rule" aria-hidden="true" />
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <Photo
            key={current.id}
            alt={current.name}
            src={current.image}
            tone={current.tone}
            label={current.name}
            sizes="40vw"
            className="aspect-[4/5] w-full"
          />
          <p className="label mt-4 text-muted">{current.name}</p>
        </div>
      </div>
    </div>
  );
}

export function MenuCta() {
  return (
    <div className="mt-16 flex flex-wrap items-center gap-6">
      <Link href="/order" className="btn btn-primary">
        Order from the menu <span aria-hidden="true" className="arrow">&rarr;</span>
      </Link>
      <p className="text-muted">Menu changes with the season. Prices in CAD.</p>
    </div>
  );
}
