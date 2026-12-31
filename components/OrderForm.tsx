"use client";

import { useActionState, useState } from "react";
import { submitOrder, type OrderState } from "@/app/order/actions";
import type { Flavour } from "@/data/flavours";

const initial: OrderState = { status: "idle" };
const errorText = "text-[#a8321f]";

function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="label text-muted">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${name}-error`} className={`mt-1 text-sm ${errorText}`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Stepper({ flavour, initialQty }: { flavour: Flavour; initialQty: number }) {
  const [qty, setQty] = useState(initialQty);
  const set = (n: number) => setQty(Math.max(0, Math.min(48, n)));
  const id = `qty_${flavour.id}`;
  const btn =
    "grid size-10 place-items-center rounded-full border border-line text-xl hover:bg-crumb";

  return (
    <li className="rule flex items-center justify-between gap-4 py-4">
      <label htmlFor={id} className="flex-1">
        <span className="display block text-xl md:text-2xl">{flavour.name}</span>
        <span className="text-sm text-muted">${flavour.price.toFixed(2)} each</span>
      </label>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`Fewer ${flavour.name}`}
          onClick={() => set(qty - 1)}
          className={btn}
        >
          &minus;
        </button>
        <input
          id={id}
          name={id}
          type="number"
          inputMode="numeric"
          min={0}
          max={48}
          value={qty}
          onChange={(e) => set(Number(e.target.value) || 0)}
          className="w-12 [appearance:textfield] bg-transparent text-center text-lg [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="button"
          aria-label={`More ${flavour.name}`}
          onClick={() => set(qty + 1)}
          className={btn}
        >
          +
        </button>
      </div>
    </li>
  );
}

export function OrderForm({ flavours }: { flavours: Flavour[] }) {
  const [state, action, pending] = useActionState(submitOrder, initial);
  const [fulfilment, setFulfilment] = useState("pickup");
  const v = state.values ?? {};
  const e = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="bg-butter p-8 md:p-12">
        <h2 className="display text-4xl md:text-5xl">Thank you.</h2>
        <p className="mt-4 max-w-md text-lg">
          Your enquiry is in. We will confirm availability and your total by
          email, usually within a day.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-10">
      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset>
        <legend className="label text-muted">Your cookies</legend>
        <ul className="mt-3">
          {flavours.map((f) => (
            <Stepper
              key={f.id}
              flavour={f}
              initialQty={Number(v[`qty_${f.id}`]) || 0}
            />
          ))}
          <li className="rule" aria-hidden="true" />
        </ul>
        {e.items ? (
          <p role="alert" className={`mt-2 text-sm ${errorText}`}>
            {e.items}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-8 md:grid-cols-2">
        <Field label="Name" name="name" error={e.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={v.name}
            aria-invalid={!!e.name}
            aria-describedby={e.name ? "name-error" : undefined}
            className="field"
          />
        </Field>
        <Field label="Email" name="email" error={e.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={v.email}
            aria-invalid={!!e.email}
            aria-describedby={e.email ? "email-error" : undefined}
            className="field"
          />
        </Field>
        <Field label="Phone (optional)" name="phone" error={e.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={v.phone}
            className="field"
          />
        </Field>
        <Field label="Date needed" name="date" error={e.date}>
          <input
            id="date"
            name="date"
            type="date"
            defaultValue={v.date}
            aria-invalid={!!e.date}
            aria-describedby={e.date ? "date-error" : undefined}
            className="field"
          />
        </Field>
      </div>

      <fieldset>
        <legend className="label text-muted">Pickup or delivery</legend>
        <div className="mt-3 flex gap-3">
          {(["pickup", "delivery"] as const).map((opt) => (
            <label
              key={opt}
              className="btn btn-ghost cursor-pointer capitalize has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3"
            >
              <input
                type="radio"
                name="fulfilment"
                value={opt}
                checked={fulfilment === opt}
                onChange={() => setFulfilment(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          ))}
        </div>
        {e.fulfilment ? (
          <p className={`mt-2 text-sm ${errorText}`}>{e.fulfilment}</p>
        ) : null}
      </fieldset>

      {fulfilment === "delivery" ? (
        <Field label="Delivery address" name="address" error={e.address}>
          <input
            id="address"
            name="address"
            autoComplete="street-address"
            defaultValue={v.address}
            aria-invalid={!!e.address}
            aria-describedby={e.address ? "address-error" : undefined}
            className="field"
          />
        </Field>
      ) : null}

      <Field
        label="Notes and allergies (optional)"
        name="notes"
        error={e.notes}
        hint="We bake in a kitchen that handles wheat, dairy, eggs, tree nuts and peanuts."
      >
        <textarea
          id="notes"
          name="notes"
          rows={3}
          defaultValue={v.notes}
          className="field resize-none"
        />
      </Field>

      <div aria-live="polite">
        {state.status === "error" && state.message ? (
          <p role="alert" className={errorText}>
            {state.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send enquiry"}
        <span aria-hidden="true" className="arrow">&rarr;</span>
      </button>
    </form>
  );
}
