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
