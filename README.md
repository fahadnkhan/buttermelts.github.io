# Buttermelts

Website for Buttermelts, small-batch home-baked cookies. Next.js (App Router), TypeScript, Tailwind v4.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Content you need to supply (look for `TODO`)

- `data/flavours.ts`: flavours, descriptions, prices. Add photos to `public/images/` and set each flavour's `image` (e.g. `"/images/oat-toffee.jpg"`).
- `lib/site.ts`: contact email, Instagram, notice period.
- `app/page.tsx`: hero photo `src` (the `<Photo>` slot). `app/story/page.tsx`: real story and photo.
- Until a `src` is set, `<Photo>` shows a tonal placeholder.

## Order enquiries

The `/order` form is a Server Action (`app/order/actions.ts`). It validates with Zod, drops honeypot hits, rate limits per IP (best effort), and emails the owner via [Resend](https://resend.com), with an auto-reply to the customer.

Copy `.env.example` to `.env.local` and set `ORDER_TO_EMAIL` and `RESEND_API_KEY`. `ORDER_FROM_EMAIL` must use a domain verified in Resend. Without these, dev logs the order to the console; production shows an error asking people to email instead.

## Deploy (Vercel)

Import the repo in Vercel, add the env vars above, then add `buttermelts.ca` under Project, Domains and update DNS as Vercel instructs.
