"use client";

import { useSearchParams } from "next/navigation";
import { OrderForm } from "@/components/OrderForm";
import type { Flavour } from "@/data/flavours";

/** Carries a box built on the home page into the order form. */
export function PrefilledOrderForm({ flavours }: { flavours: Flavour[] }) {
  const params = useSearchParams();
  const quantities = Object.fromEntries(
    flavours.map((f) => [
      f.id,
      Math.max(0, Math.min(48, Math.floor(Number(params.get(f.id)) || 0))),
    ]),
  );
  return <OrderForm key={params.toString()} flavours={flavours} quantities={quantities} />;
}
