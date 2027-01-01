"use client";

import Link from "next/link";
import { useState } from "react";
import { Cookie, type CookieKind } from "@/components/Cookie";
import type { Flavour } from "@/data/flavours";

const SIZE = 6;

export function BoxBuilder({ flavours }: { flavours: Flavour[] }) {
  // Starts part-filled so it is clear how the box works.
  const [box, setBox] = useState<CookieKind[]>(["classic", "chip", "dipped", "chip"]);
  const count = (kind: CookieKind) => box.filter((k) => k === kind).length;
  const full = box.length >= SIZE;

  const query = new URLSearchParams(
    flavours.filter((f) => count(f.kind) > 0).map((f) => [f.id, String(count(f.kind))]),
  ).toString();

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:items-center md:px-10">
      <div>
        <h2 className="display text-[clamp(2.5rem,4.5vw,3.5rem)]">Build your box of six</h2>
        <p className="mt-5 max-w-sm">
          Tap a flavour to drop it in. Tap a cookie in the box to take it out.
        </p>
        <ul className="mt-6 max-w-sm space-y-3">
          {flavours.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                disabled={full}
                onClick={() => setBox((b) => (b.length < SIZE ? [...b, f.kind] : b))}
                className="flex w-full items-center gap-4 rounded-full bg-paper py-2 pr-6 pl-2.5 text-left font-semibold enabled:hover:bg-white disabled:opacity-60"
              >
                <Cookie kind={f.kind} className="size-10" />
                <span className="flex-1">{f.short}</span>
                <span>{count(f.kind)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="grid grid-cols-3 gap-4 rounded-3xl bg-accent p-5 md:gap-5 md:p-7">
          {Array.from({ length: SIZE }, (_, i) => {
            const kind = box[i];
            return kind ? (
              <button
                key={i}
                type="button"
                aria-label={`Remove ${flavours.find((f) => f.kind === kind)?.short}`}
                onClick={() => setBox((b) => b.filter((_, j) => j !== i))}
                className="aspect-square rounded-full focus-visible:outline-butter"
              >
                <Cookie kind={kind} className="size-full" />
              </button>
            ) : (
              <span key={i} className="aspect-square rounded-full border-2 border-dashed border-sky/70" />
            );
          })}
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="font-semibold" aria-live="polite">
            {full ? "Your box is full" : `Room for ${SIZE - box.length} more`}
          </p>
          <Link href={query ? `/order?${query}` : "/order"} className="btn btn-primary">
            Order a box
          </Link>
        </div>
      </div>
    </div>
  );
}
