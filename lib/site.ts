// TODO: confirm every value below with the owner before launch.
export const site = {
  name: "Buttermelts",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://buttermelts.ca",
  tagline: "Small-batch cookies, baked at home",
  description:
    "Buttermelts bakes small-batch cookies at home with real butter, brown sugar and flaky salt. Made to order, for pickup or local delivery.",
  email: "hello@buttermelts.ca",
  instagram: { handle: "@buttermelts.ca", url: "https://instagram.com/buttermelts.ca" },
  // Minimum days between placing an order and the requested date.
  leadDays: 2,
  year: 2026,
} as const;
