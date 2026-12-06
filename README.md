# ONYX CRYSTALS — e-commerce website

A static React storefront for ONYX CRYSTALS. Customers browse, build a bag and check out; the order is handed to
WhatsApp (+91 96307 29127) as a pre-written message. No payment gateway, no backend.

**Stack:** React 19 · Vite 8 · Tailwind CSS 4 · React Router 7 · Framer Motion · Lucide · Context API · LocalStorage

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to build/
npm run preview    # serves build/ to check it
```

Node 20.19 or newer is required.

## Deploy on Netlify

**Option A: Git (recommended)**
1. Push this folder to a GitHub repository.
2. In Netlify: *Add new site → Import an existing project →* pick the repo.
3. Build command `npm run build`, publish directory `build` (already set in `netlify.toml`).
4. Deploy. Then set your real domain in `src/config/site.js` → `SITE.url`, commit, and it redeploys.

**Option B: Drag and drop**
Run `npm run build`, then drag the `build/` folder onto https://app.netlify.com/drop.

SPA routing is handled twice for safety: `netlify.toml` and `public/_redirects` both send `/* → /index.html 200`,
so refreshing `/product/…` or `/collections/…` works.

## Where to change things

| What | File |
|---|---|
| WhatsApp number, Instagram link, site URL, email | `src/config/site.js` → `SITE` |
| Shipping fee / free-shipping threshold | `src/config/site.js` → `SHIPPING` (off by default: "confirmed on WhatsApp") |
| Announcement bar messages | `src/config/site.js` → `ANNOUNCEMENTS` |
| Products (names, prices, images, flags, variants, stock) | **Admin panel at `/admin`** (see `ADMIN-GUIDE.md`), or the JSON files in `src/content/products/` |
| Categories | `src/data/categories.js` |
| Instagram gallery tiles | `src/data/instagram.js` |
| Testimonials (section hidden while empty) | `src/data/testimonials.js` |
| FAQ | `src/data/faqs.js` |
| WhatsApp message format | `src/utils/whatsapp.js` |
| Colours and fonts | `src/index.css` (`@theme` block) |

`sitemap.xml` and `robots.txt` are regenerated from the catalogue on every build (`scripts/generate-sitemap.mjs`).

### Store admin
A private admin panel (Decap CMS, bundled in `public/admin/`) lets the owner add, edit, hide and delete products and
upload photos from the browser. It signs in with GitHub and saves to the repository; Netlify then rebuilds the site.
Setup and day-to-day use are explained step by step in **`ADMIN-GUIDE.md`**.

To try the admin locally without GitHub: run `npm run admin:local` in one terminal and `npm run dev` in another, then
open http://localhost:5173/admin/ and click Login. Changes are written straight to your local files.

### Product files
Each product is one JSON file in `src/content/products/`; the file name is the product URL. Photos live in
`public/images/products/` (square, about 1200×1200). The first image is the main one; the second shows on hover.
Variants: `"variants": [{ "name": "Colour", "options": ["Gold", "Silver"] }]`. Set `"hidden": true` to take a product
off the site without deleting it.

## How checkout works
1. Customer fills in name, mobile, optional email, address, city, state, PIN and optional instructions.
2. Fields are validated (10-digit Indian mobile, 6-digit PIN, valid email if given).
3. `buildOrderMessage()` creates the order text (with a reference like `OC-061226-4821`), it is encoded with
   `encodeURIComponent()` and opened as `https://wa.me/919630729127?text=…`.
4. The customer lands on a hand-off page that says the order is **not placed until they send the message** and is
   confirmed only when the business replies. The bag is **not** cleared automatically; the customer can clear it there.

## Folder structure
```
src/
  config/site.js           business settings
  content/products/        one JSON file per product (edited by the admin panel)
  data/                    product loader, categories, faqs, instagram, testimonials, states
  context/                 Cart, Wishlist, Toast, UI (drawer / quick view / search)
  hooks/                   add-to-cart, wishlist toggle, recently viewed, body lock
  utils/                   whatsapp, currency, pricing, storage, validation, search, catalogue
  components/
    layout/                AnnouncementBar, Navbar, Footer, Logo, Layout
    home/                  homepage sections
    product/               ProductCard, ProductGrid, ProductGallery, QuickView, Price, badges
    cart/                  CartDrawer, CartLine, OrderSummary
    ui/                    Reveal, SectionHeading, QuantitySelector, Accordion
    FilterSidebar, SearchOverlay, WhatsAppButton, Breadcrumbs, Loader, Seo
  pages/                   Home, Shop, ProductDetails, Cart, Checkout, OrderSent, Wishlist,
                           About, Contact, FAQ, ShippingReturns, PrivacyPolicy, Terms, NotFound
scripts/                   sitemap generator
public/                    images, favicon, og-image, _redirects
public/admin/              store admin (Decap CMS): index.html, config.yml, bundled decap/ files
```

## Still to supply or verify
See `CONTENT-CHECKLIST.md`.
