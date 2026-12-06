# ONYX CRYSTALS — Store admin guide

The website has a private admin panel at **`/admin`** (for example `https://oynxcrystals.netlify.app/admin`).
From there you can add, edit, hide and delete products, change prices and stock, and upload photos.

- Customers never see it: it isn't linked anywhere, search engines are told not to index it, and **only people who
  can sign in with a GitHub account that has access to your website's repository can open or change anything.**
- When you press **Publish**, the change is saved to your GitHub repository and Netlify rebuilds the site
  automatically. It's live in about 1–2 minutes.

The admin panel is Decap CMS (free and open source), bundled inside the website. It costs nothing extra.

---

## One-time setup (about 15 minutes)

The admin panel saves changes to GitHub, so the website needs to live in a GitHub repository and be deployed from
there (instead of drag-and-drop).

### 1. Put the website on GitHub
1. Create a free account at https://github.com if you don't have one.
2. Create a **new private repository** called `onyx-crystals` (https://github.com/new).
3. Upload the contents of `onyx-crystals-website.zip` (the `onyx` folder's contents, not the folder itself) to the
   repository. On the repository page: **Add file → Upload files**, drag everything in, then **Commit changes**.
   Don't upload `node_modules` (it isn't in the zip anyway).

### 2. Deploy it from GitHub on Netlify
1. In Netlify: **Add new project → Import an existing project → GitHub**, choose `onyx-crystals`.
2. Build command `npm run build`, publish directory `build` (filled in automatically from `netlify.toml`).
3. Deploy. If you already have a drag-and-drop site, you can either use this new project or link the repository to
   the existing one under **Project configuration → Build & deploy → Link repository**.

### 3. Let the admin panel sign in with GitHub
1. Go to https://github.com/settings/developers → **OAuth Apps → New OAuth App**.
   - Application name: `ONYX CRYSTALS admin`
   - Homepage URL: your site address, e.g. `https://oynxcrystals.netlify.app`
   - **Authorization callback URL: `https://api.netlify.com/auth/done`**
2. Click **Register application**, copy the **Client ID**, then **Generate a new client secret** and copy it
   (you can only see it once).
3. In Netlify: **Project configuration → Security → OAuth → Install provider → GitHub**, paste the Client ID and
   Client Secret, save.

### 4. Tell the admin panel which repository to use
Open `public/admin/config.yml` in the repository (click it on GitHub, then the pencil icon) and change:

```yaml
repo: YOUR-GITHUB-USERNAME/onyx-crystals
```

to your real GitHub username, e.g. `repo: harshit123/onyx-crystals`. Commit. Netlify redeploys.

If you use a custom domain later, also update `site_url` and `display_url` in the same file, and `SITE.url` in
`src/config/site.js`.

---

## Everyday use

1. Go to `https://<your-site>/admin` and click **Login with GitHub**.
2. You'll see **Products**, listing every product.

**Add a product**
1. Click **+ Product**.
2. Fill in the name, category, price, optional original (crossed-out) price, description and stock.
3. Under **Photos**, click **Add photos +** → **Choose an image** → **Upload** to add photos from your phone or computer.
   The first photo is the main one. Square photos look best.
4. Tick **Featured / Bestseller / New arrival** as you like.
5. Click **Publish → Publish now**. The product appears on the site in 1–2 minutes at `/product/<name-of-product>`.

**Edit a product** (price, stock, photos, text): click it in the list, change what you need, **Publish → Publish now**.

**Hide a product for a while**: open it, turn on **Hide from website**, publish. Turn it off to bring it back.

**Delete a product**: open it, click **Delete published entry** (top right), confirm.

**Mark as sold out**: set **Stock** to **Sold out**. It stays visible with a "Sold out" badge and can't be added to bags.

Tips
- Customers who already have a product in their bag will see the new price automatically.
- Don't change the **Product code** of existing products (it's how saved bags find the product). Leave it blank for new ones.
- The product link is created from the name the first time you save; renaming later keeps the old link.
- Works on your phone's browser too.

## Giving someone else access
Add them as a collaborator on the GitHub repository (**Settings → Collaborators → Add people**). Remove them there
to take access away.

## Troubleshooting
- **"Login with GitHub" opens a page saying the provider isn't configured** → step 3 wasn't saved, or the callback URL
  isn't exactly `https://api.netlify.com/auth/done`.
- **"Not Found" after logging in** → the `repo:` line in `config.yml` doesn't match your repository name, or your
  GitHub account isn't a collaborator on it.
- **Change doesn't show on the site** → wait 2 minutes and refresh; check **Deploys** in Netlify for a failed build.

---

## Shipping charges by pincode (Shiprocket)

Customers can type their pincode on a product page, in the bag or at checkout and see the delivery
charge. The charge is also added to the WhatsApp order message. It stays switched off until you
turn it on.

### One-time setup

1. **Create a Shiprocket account** at shiprocket.in and complete KYC.
2. **Add your pickup address** in Shiprocket: Settings → Pickup Addresses.
3. **Create an API user** in Shiprocket: Settings → API → Configure → Create an API User.
   Use a *different* email from your main Shiprocket login, and set a password.
4. **Save the API user in Netlify** (never in the code or the admin):
   Netlify → your site → Site configuration → Environment variables → Add a variable:
   - `SHIPROCKET_EMAIL` = the API user's email
   - `SHIPROCKET_PASSWORD` = the API user's password
   Then Deploys → Trigger deploy → Deploy site, so the new values are picked up.
5. **Switch it on** in the admin: Settings → Shipping charges
   - Show the pincode delivery checker: on
   - How charges are worked out: Live Shiprocket rates
   - Your pickup pincode: the pincode of your pickup address
   - Publish.

### How the charge is worked out

- The site asks Shiprocket for prepaid courier rates from your pickup pincode to the customer's
  pincode and shows the **cheapest** courier, rounded up to the next rupee.
- Parcel weight = number of items × "Weight per item" (or a product's own *Shipping weight*),
  never less than the "Minimum parcel weight" (Shiprocket bills at least 0.5 kg).
- "Free shipping on orders of" makes shipping ₹0 at or above that amount.
- If Shiprocket can't be reached, the site uses your **zone charges** if you filled them in;
  otherwise it says the charge will be confirmed on WhatsApp.
- If no courier serves the pincode, the customer is asked to message you on WhatsApp.

### Without Shiprocket

Choose "My own zone charges below" and fill in a charge for each zone (same city, same state,
rest of India, remote areas). No account or Netlify variables are needed.
