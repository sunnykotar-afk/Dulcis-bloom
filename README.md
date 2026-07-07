# Dulcis & Bloom

Premium e-commerce website for handcrafted pipe cleaner bouquets. Built with React, Vite, Tailwind CSS v4, React Router, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Project structure

```
src/
  components/   Reusable UI: Navbar, Footer, CartDrawer, ProductCard, FAQAccordion, etc.
  pages/        Home, Shop, ProductPage, Checkout, NotFound
  context/      CartContext — global cart state (add/remove/qty/totals)
  data/         products.js — all product content lives here
  lib/          razorpay.js — payment gateway integration helper
  index.css     Design tokens (colors, fonts, radii) + global styles
```

## Adding / editing products

Edit `src/data/products.js`. Each product supports:

- `name`, `price`, `category`, `tag`
- `shortDescription` (shop grid) and `description` (product page)
- `materials`, `dimensions`, `prepTime`
- `image` (shop grid) and `images` (array, product gallery)

## Replacing placeholder images

Every image slot renders a soft placeholder until a real photo is supplied.
Once you have photos, drop them in `public/images/` and set the product's
`image` / `images` fields to the path, e.g. `/images/sunny-meadow.jpg`.
No component code needs to change — `PlaceholderImage` automatically
switches to a real `<img>` once a `src` is present.

## How checkout works (no payment gateway)

This site does not process payments. Checkout collects the customer's
name, email, phone, delivery address, and optional order notes, then
emails a full order summary (items, quantities, prices, total) to
`kbsbrbnb@gmail.com` via EmailJS. The customer sees a confirmation
message letting them know they'll be contacted to arrange payment
separately.

All email logic lives in `src/lib/email.js`, isolated from the rest of
the app — nothing else touches EmailJS directly.

### Connecting EmailJS

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Add an **Email Service** connected to `kbsbrbnb@gmail.com` (Gmail works well).
3. Create an **Email Template** using these variables (already sent from the code):
   `customer_name`, `customer_email`, `customer_phone`, `delivery_address`,
   `order_notes`, `order_items`, `total_amount`, `order_date`.
4. Copy `.env.example` to `.env` and fill in your Service ID, Template ID,
   and Public Key.

Until this is connected, checkout runs in demo mode (simulated success)
so you can review the full flow.

### Adding a payment gateway later

Nothing needs to be rewritten — add a payment step in `Checkout.jsx`
that runs before `sendOrderEmail()` is called, so the email still goes
out as the final confirmation step once payment succeeds.

## Deploying to Vercel

```bash
npm run build
```

Push this repo to GitHub and import it in Vercel, or run `vercel` from the
project root. Vercel auto-detects the Vite build (`npm run build`, output
directory `dist`). Add the three `VITE_EMAILJS_*` variables under Project
Settings → Environment Variables before going live.

## Design tokens

All colors, fonts, and radii are defined once in `src/index.css` under the
`@theme` block, and used everywhere via Tailwind utility classes
(`bg-pastel-green`, `text-sage-deep`, `font-display`, etc.) — edit the
palette or type in one place to restyle the whole site.
