# CodeHive — Frontend Page Library (MERN)

A full-stack marketplace where developers browse, preview, and copy hand-coded
HTML/CSS/JS page templates. Some pages are free, others are premium and unlock
after payment via **Stripe** (international cards) or **JazzCash / Easypaisa**
(Pakistan-local wallets).

Built with **MongoDB, Express, React (Vite), Node.js** — plain hand-written CSS
throughout (no Tailwind), matching an "editor window" visual identity: dark
ink background, amber accent, browser-tab/traffic-light chrome on every
preview card.

---

## What's included

- **25 real, fully coded templates** (15 free, 10 premium) across categories:
  SaaS, Portfolio, Restaurant, Gym, Real Estate, Auth, Utility, Pricing, Blog,
  Event, Marketing, Dashboard, E-commerce, Productivity, Media, Travel, Medical.
  Each has genuinely distinct HTML, CSS, and (where relevant) interactive JS —
  see `backend/seed/templates/part1.js` … `part5.js`.
- **JWT auth** (register/login), premium-page gating server-side (the JS source
  of a locked premium page is never sent to the client until it's purchased).
- **Dual payment integration**:
  - Stripe PaymentIntent flow (`backend/controllers/paymentController.js`)
  - JazzCash / Easypaisa hosted-checkout style flow with HMAC-signed payload
    generation, matching how their real sandbox APIs work
- **React frontend**: browse/search/filter, live iframe preview, tabbed
  code viewer with copy-to-clipboard, checkout modal, and a "My library"
  dashboard with order history.
- A **seeder** and a documented pattern for scaling the catalog past 100 pages.

## Project structure

```
frontend-pages-library/
  backend/
    config/db.js              MongoDB connection
    models/                   User, Page, Order (Mongoose)
    middleware/auth.js        JWT protect / optionalAuth / adminOnly
    controllers/               auth, pages, payments
    routes/                    /api/auth, /api/pages, /api/payments
    seed/
      templates/part1..5.js   25 page templates (html/css/js each)
      pagesData.js            combines all template batches
      seed.js                 run with `npm run seed`
    server.js
  frontend/
    src/
      api/axios.js            API client w/ JWT interceptor
      context/AuthContext.jsx
      components/             Navbar, Footer, PageCard, CodeTabs, PaymentModal, Loader
      pages/                  Home, Browse, PageDetail, Login, Register, Dashboard, NotFound
      App.jsx, main.jsx, index.css (design tokens)
```

## Growing the library to 100+ pages

The catalog is intentionally modular. To add more pages:

1. Duplicate the shape of any object in `backend/seed/templates/part1.js`
   (title, slug, category, tags, description, isPremium, price, priceLocal,
   html, css, js).
2. Create `part6.js`, `part7.js`, etc. — 5–10 templates per file keeps things
   reviewable.
3. Import and spread the new file into `backend/seed/pagesData.js`.
4. Run `npm run seed` again.

No other code changes are needed — the frontend renders whatever the database
returns.

## Running it locally

### 1. Backend

```bash
cd backend
cp .env.example .env       # then fill in your real values
npm install
npm run seed                # loads the 25 templates into MongoDB
npm run dev                 # starts the API on http://localhost:5000
```

You need a MongoDB connection string in `.env` — the easiest option is a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster. Paste its connection
string into `MONGODB_URI`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                 # starts on http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:5000`, so both must be
running together.

## Payment setup

### Stripe (card payments)

1. Create a free [Stripe](https://dashboard.stripe.com/register) account.
2. Copy your **test** secret key into `backend/.env` as `STRIPE_SECRET_KEY`.
3. Copy your **test** publishable key into `frontend/.env` as
   `VITE_STRIPE_PUBLISHABLE_KEY`.
4. Use Stripe's test card `4242 4242 4242 4242`, any future expiry, any CVC.

The current flow calls `paymentIntents.create` then confirms it server-side
for demo purposes. For a production app, swap in
[Stripe Elements](https://docs.stripe.com/payments/elements) on the frontend
so the card number never touches your server, then confirm via
`stripe.confirmCardPayment()` and a webhook.

### JazzCash / Easypaisa (local wallets)

Real integration requires merchant credentials from JazzCash and/or Easypaisa
(merchant ID, password, integrity/hash key — apply via their merchant
onboarding portals). `backend/controllers/paymentController.js` already:

- builds the exact signed payload their hosted checkout expects
  (`pp_*` fields + HMAC-SHA256 `pp_SecureHash` for JazzCash)
- returns the sandbox gateway URL to redirect the browser to
- verifies the callback and unlocks the page on your server

Until you have real credentials, the checkout modal runs a `simulate: true`
verification so you can test the full unlock flow end-to-end without a live
merchant account. Swap `simulate` for real signature verification once you
have sandbox/production keys.

## Notes on the design

- Palette: ink `#0D0F17` background, amber `#F5A623` accent (premium/CTA),
  mint `#4ADE80` (free tag / success), on dark panels with hairline borders.
- Type: Space Grotesk for display, Inter for body/UI, JetBrains Mono for
  code, tags, and prices — reinforcing that the product *is* code.
- Signature element: every page preview is framed like a tiny code-editor
  window (traffic-light dots + file tabs), and the homepage hero types out a
  real HTML snippet character by character.
- All CSS is plain, hand-written CSS — no Tailwind or utility framework,
  per your usual preference.
