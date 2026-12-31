"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { flavours } from "@/data/flavours";
import { site } from "@/lib/site";

export type OrderState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const MAX_PER_FLAVOUR = 48;
const RATE_LIMIT = 5; // submissions
const RATE_WINDOW_MS = 60 * 60 * 1000; // per hour, per IP

// Best-effort, per-instance limiter. Serverless instances do not share memory,
// so this only blunts casual abuse. The honeypot and validation do the rest.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > RATE_LIMIT;
}

const schema = z
  .object({
    name: z.string().trim().min(2, "Please tell us your name").max(80),
    email: z.email("Enter a valid email address").max(120),
    phone: z.string().trim().max(30).optional(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose the date you need them"),
    fulfilment: z.enum(["pickup", "delivery"], "Choose pickup or delivery"),
    address: z.string().trim().max(200).optional(),
    notes: z.string().trim().max(1000).optional(),
  })
  .refine((v) => v.fulfilment !== "delivery" || !!v.address, {
    path: ["address"],
    message: "Add a delivery address",
  });

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function textValue(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v : "";
}

export async function submitOrder(
  _prev: OrderState,
  formData: FormData,
): Promise<OrderState> {
  // Honeypot: real visitors never see or fill this field. Pretend success.
  if (textValue(formData, "company")) return { status: "success" };

  const values: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v === "string" && k !== "company" && !k.startsWith("$ACTION")) {
      values[k] = v;
    }
  }

  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: "Too many requests. Please try again later or message us on Instagram.",
      values,
    };
  }

  const parsed = schema.safeParse({
    name: textValue(formData, "name"),
    email: textValue(formData, "email"),
    phone: textValue(formData, "phone") || undefined,
    date: textValue(formData, "date"),
    fulfilment: textValue(formData, "fulfilment"),
    address: textValue(formData, "address") || undefined,
    notes: textValue(formData, "notes") || undefined,
  });

  const errors: Record<string, string> = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
  }

  const items = flavours
    .map((f) => ({
      name: f.name,
      qty: Math.floor(Number(textValue(formData, `qty_${f.id}`)) || 0),
    }))
    .filter((i) => i.qty > 0);

  if (items.length === 0) errors.items = "Add at least one cookie";
  if (items.some((i) => i.qty > MAX_PER_FLAVOUR)) {
    errors.items = `Up to ${MAX_PER_FLAVOUR} of each flavour per order. Message us for bigger orders.`;
  }

  if (parsed.success) {
    const requested = new Date(`${parsed.data.date}T12:00:00`);
    const earliest = new Date();
    earliest.setHours(0, 0, 0, 0);
    earliest.setDate(earliest.getDate() + site.leadDays);
    if (Number.isNaN(requested.getTime()) || requested < earliest) {
      errors.date = `We need at least ${site.leadDays} days notice`;
    }
  }

  if (Object.keys(errors).length > 0 || !parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors,
      values,
    };
  }

  const order = parsed.data;
  const total = items.reduce((n, i) => n + i.qty, 0);
  const lines = items.map((i) => `${i.qty} x ${i.name}`);

  const to = process.env.ORDER_TO_EMAIL;
  const from = process.env.ORDER_FROM_EMAIL ?? `Buttermelts <orders@buttermelts.ca>`;
  const apiKey = process.env.RESEND_API_KEY;

  const text = [
    `New order enquiry from ${order.name}`,
    `Email: ${order.email}`,
    order.phone ? `Phone: ${order.phone}` : null,
    `Date needed: ${order.date}`,
    `Fulfilment: ${order.fulfilment}${order.address ? ` (${order.address})` : ""}`,
    "",
    `${total} cookies:`,
    ...lines,
    order.notes ? `\nNotes: ${order.notes}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      console.error("Order email not configured: set RESEND_API_KEY and ORDER_TO_EMAIL");
      return {
        status: "error",
        message: `Ordering is temporarily unavailable. Please message us at ${site.email}.`,
        values,
      };
    }
    console.log(`\n[dev] Order enquiry (email not configured)\n${text}\n`);
    return { status: "success" };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: order.email,
    subject: `Order enquiry: ${total} cookies for ${order.date}`,
    text,
    html: `<p><strong>${esc(order.name)}</strong> (${esc(order.email)}${
      order.phone ? `, ${esc(order.phone)}` : ""
    })</p>
      <p>Date needed: <strong>${esc(order.date)}</strong><br>
      Fulfilment: ${esc(order.fulfilment)}${order.address ? ` (${esc(order.address)})` : ""}</p>
      <ul>${lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      ${order.notes ? `<p>Notes: ${esc(order.notes)}</p>` : ""}`,
  });

  if (error) {
    console.error("Resend failed", error);
    return {
      status: "error",
      message: `We could not send your order. Please try again or email ${site.email}.`,
      values,
    };
  }

  // Confirmation to the customer is best-effort and must not fail the order.
  await resend.emails
    .send({
      from,
      to: order.email,
      replyTo: to,
      subject: "We got your Buttermelts order enquiry",
      text: `Hi ${order.name},\n\nThanks for your enquiry. We will confirm availability and total by email shortly.\n\n${lines.join("\n")}\nDate needed: ${order.date}\n\n- Buttermelts`,
    })
    .catch((e) => console.error("Auto-reply failed", e));

  return { status: "success" };
}
