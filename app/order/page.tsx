import type { Metadata } from "next";
import { Suspense } from "react";
import { PrefilledOrderForm } from "@/components/PrefilledOrderForm";
import { OrderForm } from "@/components/OrderForm";
import { flavours } from "@/data/flavours";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order",
  description: "Send a Buttermelts order enquiry for pickup or local delivery.",
};

export default function OrderPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-14 pb-32 md:px-10 md:pt-24">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label text-muted">Order</p>
          <h1 className="display mt-4 text-[clamp(3.5rem,9vw,8rem)]">
            Place an order
          </h1>
          <p className="mt-8 max-w-sm text-lg text-muted">
            Tell us what you&rsquo;d like and when. We&rsquo;ll confirm
            availability by email before anything is baked.
          </p>
          <dl className="rule mt-12 space-y-5 pt-8 text-[0.95rem]">
            <div>
              <dt className="label text-muted">Notice</dt>
              <dd>At least {site.leadDays} days ahead.</dd>
            </div>
            <div>
              <dt className="label text-muted">Payment</dt>
              <dd>Arranged by email once your order is confirmed.</dd>
            </div>
            <div>
              <dt className="label text-muted">Prefer to chat?</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                  {site.email}
                </a>{" "}
                or{" "}
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  {site.instagram.handle}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Suspense fallback={<OrderForm flavours={flavours} />}>
            <PrefilledOrderForm flavours={flavours} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
