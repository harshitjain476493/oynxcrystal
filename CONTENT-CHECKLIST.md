# ONYX CRYSTALS — content to supply or verify

The site is fully working, but some content could not be sourced and is clearly marked as temporary.

## 1. Photography
Every product now uses its **real catalogue photo**, cropped from the WhatsApp catalogue screenshots
(`public/images/products/*.webp`). The carousel arrows that sat on top of the photos were retouched out; the
Four-Leaf Clover plate photo was cropped narrower instead.

Because they come from screenshots, the photos are about 460–560 px wide, upscaled 2×. They look good on phones
but are slightly soft when zoomed on large screens. For the sharpest result, send the original image files from
the catalogue and drop them in with the same file names.

Nice to have:
- A lifestyle / model photo for the homepage hero (currently the pink blossom pendant photo).
- Extra angles per product (the gallery supports any number; only the clover bracelet and kundan earrings have 2 now).
- Instagram tiles currently show product photos and link to your real posts (`src/data/instagram.js`).

## 2. Product data to verify (`src/data/products.js`)
Names and prices are from the WhatsApp catalogue screenshots. Please check:
- **Titles:** full catalogue titles are stored in `catalogueTitle`; shorter display names are used on the site.
- **Descriptions:** rewritten from the full titles and what each photo shows (for example the mystery bags list the 3 or 5 jewellery surprises shown in the photo). Only the first line of the catalogue descriptions was visible, so please check wording.
- **Crystal AD set:** the title says necklace, earrings and maangtika, but the photo shows only the necklace and studs. Please confirm what's included.
- **Mystery bags:** display names say "Chocolate Jewellery Box"; the photos and descriptions show the Dairy Milk packaging as in your catalogue.
- **Flags:** `featured`, `bestseller` and `newArrival` are editorial guesses. Set them to match real sales so "Bestseller" badges are accurate.
- **Stock:** every product is `in_stock`. Use `low_stock` / `out_of_stock` as needed.
- **Variants:** none were visible in the catalogue, so none are set. The site fully supports them.

## 3. Business information
- **Production domain:** `SITE.url` in `src/config/site.js` (set by `VITE_SITE_URL` in `.github/workflows/deploy.yml`; currently `harshitjain476493.github.io/oynxcrystal`).
- **Shipping:** charges, free-shipping threshold and delivery times. Configure in `SHIPPING`, and add specifics to `src/pages/ShippingReturns.jsx`.
- **Returns/exchanges policy:** the page currently says eligibility is confirmed case by case on WhatsApp. Replace with your actual policy.
- **Privacy policy and terms:** written to match how the site actually works, but have them reviewed before launch.
- **Public email:** optional, `SITE.email`.
- **Testimonials:** none were supplied, so the section is hidden. Add genuine reviews with permission in `src/data/testimonials.js`.
- **Logo:** a wordmark and a faceted-gem icon were created from the gem in your catalogue banner. Replace with your official logo if you have one (`src/components/layout/Logo.jsx`, `public/favicon.svg`).
