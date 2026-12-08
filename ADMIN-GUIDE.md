# ONYX CRYSTALS — Store admin guide

**Your shop:** https://harshitjain476493.github.io/oynxcrystal/
**Your admin panel:** https://harshitjain476493.github.io/oynxcrystal/admin/

Everything here is free: the website is hosted on **GitHub Pages**, it is rebuilt by **GitHub Actions**,
and the admin panel is **Sveltia CMS** (free and open source). There are no credits, plans or bills.

- From the admin panel you can add, edit, hide and delete products, change prices and stock, upload photos and
  change shipping charges.
- Customers never see it: it isn't linked anywhere, search engines are told not to index it, and only someone with
  your GitHub access token (see below) can change anything.
- When you press **Save**, the change is saved to your GitHub repository (`harshitjain476493/oynxcrystal`), and the
  website rebuilds itself. It's live in about **2–3 minutes**.

---

## One-time setup: your admin key (about 3 minutes)

The admin panel signs in with a GitHub **access token**: a private key that only lets it edit this one website.

1. Sign in to GitHub, then open https://github.com/settings/personal-access-tokens/new
2. Fill in:
   - **Token name:** `Onyx Crystals admin`
   - **Expiration:** choose the longest option you're comfortable with (for example 1 year, or "No expiration").
   - **Repository access:** **Only select repositories** → choose `oynxcrystal`.
   - **Permissions → Repository permissions → Contents:** **Read and write**. (Leave everything else as it is.)
3. Click **Generate token** and **copy** the token (it starts with `github_pat_`). GitHub only shows it once.
4. Open the admin panel, click **Sign In Using Access Token**, paste the token, and sign in.

Your browser remembers you, so you only do this again on a new phone/computer, after signing out, or when the
token expires. Keep the token private, like a password. If you think someone else has it, delete it at
https://github.com/settings/personal-access-tokens and make a new one.

> Tip: save the token in your phone's password manager so you can sign in on any device.

---

## Everyday use

1. Go to https://harshitjain476493.github.io/oynxcrystal/admin/ and sign in.
2. You'll see **Products**, listing every product, and **Settings**.

**Add a product**
1. Click **New** (or **+ Product**).
2. Fill in the name, category, price, optional original (crossed-out) price, description and stock.
3. Under **Photos**, add photos from your phone or computer. The first photo is the main one. Square photos look best.
4. Tick **Featured / Bestseller / New arrival** as you like.
5. Click **Save**. The product appears on the site in 2–3 minutes at `/product/<name-of-product>`.

**Edit a product** (price, stock, photos, text): click it in the list, change what you need, **Save**.

**Hide a product for a while**: open it, turn on **Hide from website**, save. Turn it off to bring it back.

**Delete a product**: open it, use the menu (⋮) → **Delete**, confirm.

**Mark as sold out**: set **Stock** to **Sold out**. It stays visible with a "Sold out" badge and can't be added to bags.

Tips
- Customers who already have a product in their bag will see the new price automatically.
- Don't change the **Product code** of existing products (it's how saved bags find the product). Leave it blank for new ones.
- The product link is created from the name the first time you save; renaming later keeps the old link.
- Works on your phone's browser too.
- Want to see the rebuild happen? https://github.com/harshitjain476493/oynxcrystal/actions shows each publish
  (green tick = live).

## Giving someone else access
Add them as a collaborator on the GitHub repository (**Settings → Collaborators → Add people**). They then make
their own token with the steps above (choosing `oynxcrystal`). Remove them as a collaborator to take access away.

## Troubleshooting
- **"The provided token is invalid"** → the token was copied incompletely, has expired, or was deleted. Make a new one.
- **Can't save / permission error** → the token needs **Contents: Read and write** on the `oynxcrystal` repository.
- **Change doesn't show on the site** → wait 3 minutes and refresh (on a phone, pull down to refresh). Check
  https://github.com/harshitjain476493/oynxcrystal/actions: a red cross means the rebuild failed; open it to see why,
  or click **Re-run jobs**.
- **Site shows a GitHub 404 page** → in the repository go to **Settings → Pages** and make sure
  **Source: Deploy from a branch**, **Branch: gh-pages / (root)** is selected.

---

## Shipping charges by pincode

Customers can type their pincode on a product page, in the bag or at checkout and see the delivery charge.
The charge is also added to the WhatsApp order message. Change these in the admin: **Settings → Shipping charges**.

### Easiest: your own zone charges (no accounts needed)

1. **Show the pincode delivery checker:** on
2. **How charges are worked out:** *My own zone charges below*
3. **Your pickup pincode:** the pincode you ship from
4. Fill in a charge (and delivery time) for each zone: same city, same state, rest of India, remote areas.
5. Save.

If no zone charge is filled in, the site simply says the charge is confirmed on WhatsApp.

### Live Shiprocket rates (free Cloudflare Worker, about 10 minutes)

GitHub Pages can't keep secrets, so your Shiprocket login lives in a tiny free helper service on Cloudflare
(free plan: 100,000 requests a day, commercial use allowed). Everything is pre-built; you only click and paste.

1. **Shiprocket API user** (only you can do this): in Shiprocket, complete KYC, add your pickup address
   (Settings → Pickup Addresses), then **Settings → API → Configure → Create an API User**. Use a *different* email
   from your main Shiprocket login and set a password. Keep the email and password handy.
2. **Deploy the helper:** open
   https://deploy.workers.cloudflare.com/?url=https://github.com/harshitjain476493/oynxcrystal/tree/main/shipping-worker
   - Sign up / sign in to Cloudflare (free, no card needed) and connect your GitHub when asked.
   - When it asks for **SHIPROCKET_EMAIL** and **SHIPROCKET_PASSWORD**, paste the API user's email and password.
     Leave **ALLOWED_ORIGIN** as it is.
   - Click **Create and deploy**. (Cloudflare also makes a small copy of the helper's code in your GitHub; that's normal.)
3. When it finishes, copy the Worker's address, like `https://onyx-shipping.yourname.workers.dev`.
   You can check it works by opening `<that address>/?pin=110001&from=<your pickup pincode>` - it should show a
   price (`"ok":true`).
4. In the store admin: **Settings → Shipping charges**
   - Show the pincode delivery checker: **on**
   - How charges are worked out: **Live Shiprocket rates**
   - **Live rate service address:** paste the Worker address
   - Your pickup pincode: the pincode of your pickup address
   - Save. Live rates show on the site in 2–3 minutes.

To change the Shiprocket password later: Cloudflare → Workers & Pages → `onyx-shipping` → Settings →
Variables and Secrets → edit `SHIPROCKET_PASSWORD`.

How it's worked out: the site asks Shiprocket for prepaid courier rates from your pickup pincode to the customer's
pincode and shows the **cheapest** courier, rounded up to the next rupee. Parcel weight = number of items ×
"Weight per item" (or a product's own *Shipping weight*), never less than the "Minimum parcel weight" (Shiprocket
bills at least 0.5 kg). "Free shipping on orders of" makes shipping ₹0 at or above that amount. If Shiprocket can't be
reached, your zone charges are used if filled in; if no courier serves the pincode, the customer is asked to message
you on WhatsApp.

---

## Using your own domain (optional)

If you buy a domain (e.g. `onyxcrystals.in`):

1. At your domain seller, add DNS records: four **A** records for `@` pointing to `185.199.108.153`,
   `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a **CNAME** for `www` pointing to
   `harshitjain476493.github.io`.
2. In the repository's `.github/workflows/deploy.yml`, change `VITE_BASE` to `/` and `VITE_SITE_URL` to your domain
   (e.g. `https://onyxcrystals.in`), and add `cname: onyxcrystals.in` under the `peaceiris/actions-gh-pages` step's `with:`.
3. In `public/admin/config.yml`, change `site_url`, `display_url` and `logo_url` to the new domain.
4. In the repository: **Settings → Pages → Custom domain**, enter the domain, save, and tick **Enforce HTTPS**
   once it's offered (can take up to a day).

---

## Old Netlify site

The shop no longer needs Netlify. To make sure it uses no more credits: Netlify → your project →
**Project configuration → Build & deploy → Continuous deployment → Stop builds** (or simply delete the project under
**Project configuration → General → Delete project**). The admin no longer uses Netlify for sign-in.
