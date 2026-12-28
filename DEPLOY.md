# Deploying ZamBeauty One Stop Shop (Cloudflare Pages)

This guide explains how to put the website live on **Cloudflare Pages** as a fast static site, connect **Sanity** so updates rebuild automatically, and publish **Sanity Studio** so you can edit products from your phone.

---

## 1. Cloudflare Pages build settings

1. Sign in to [Cloudflare](https://dash.cloudflare.com).
2. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Pick this GitHub repository and use these exact settings:

| Setting | Value |
| --- | --- |
| **Framework preset** | `None` (or Next.js Static HTML Export) |
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Node version (`NODE_VERSION`)** | `20` (set under Environment variables) |

> Because the site uses `output: "export"`, Cloudflare serves the static files inside the `out/` folder (including `out/404.html`, `out/sitemap.xml`, `out/robots.txt`, and `out/_headers`).

---

## 2. Environment variables in Cloudflare

In your Cloudflare Pages project, go to **Settings** → **Environment variables** → **Production** (and **Preview** if desired) and add:

| Variable name | Example value |
| --- | --- |
| `NODE_VERSION` | `20` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | your Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SITE_URL` | `https://www.zambeauty.co.zm` *(your real domain, no trailing slash)* |

> **Important:** **Never** add `SANITY_API_WRITE_TOKEN` in Cloudflare. That token is only for running the one-time migration script (`scripts/migrate-to-sanity.mjs`) on your own computer.

---

## 3. Create a Cloudflare deploy hook

A deploy hook is a secret URL that tells Cloudflare to rebuild the site when products change or once every morning.

1. In Cloudflare Pages, open your project → **Settings** → **Builds & deployments** → **Deploy hooks**.
2. Click **Add deploy hook**.
3. Name it `sanity-and-daily-rebuild`, select the `main` branch, and click **Save**.
4. Copy the hook URL (keep it private!).

### Add the daily rebuild secret in GitHub
This repo includes `.github/workflows/daily-rebuild.yml`, which triggers a fresh build once every morning at **06:00 AM CAT (04:00 UTC)** so date-based content stays current.

1. Open your GitHub repository → **Settings** → **Secrets and variables** → **Actions**.
2. Click **New repository secret**.
3. Name: `CLOUDFLARE_DEPLOY_HOOK_URL`
4. Value: paste the Cloudflare deploy hook URL from step 4.
5. Click **Add secret**.

---

## 4. Connect the Sanity webhook (automatic rebuild on edits)

Whenever you publish, update, or delete a product or category in Sanity, Sanity will ping your Cloudflare deploy hook so the live website updates automatically in about 1–2 minutes.

1. Sign in to [sanity.io/manage](https://www.sanity.io/manage) and open your project.
2. Go to **API** → **Webhooks** → **Create webhook**.
3. Fill in:
   - **Name:** `Cloudflare rebuild`
   - **URL:** paste your Cloudflare deploy hook URL
   - **Dataset:** `production`
   - **Trigger on:** check **Create**, **Update**, and **Delete**
   - **Filter:** `_type in ["product", "category"]`
   - **HTTP method:** `POST`
4. Click **Save**.

---

## 5. Deploy Sanity Studio (phone editor)

Because the public website is a static export, Sanity Studio is hosted separately on Sanity's free hosting:

1. On your computer, make sure `.env.local` has your `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
2. Run:
   ```bash
   npx sanity login
   npx sanity deploy
   ```
3. Choose a Studio hostname (for example `zambeauty`) when prompted.
4. Bookmark the resulting URL (`https://zambeauty.sanity.studio`) on your phone to add, edit, and hide products anytime.

---

## 6. Connect your custom domain

1. In Cloudflare Pages, open your project → **Custom domains**.
2. Click **Set up a custom domain**.
3. Type your domain (for example `zambeauty.co.zm` and `www.zambeauty.co.zm`).
4. Follow the on-screen DNS instructions. Cloudflare issues the HTTPS certificate automatically.
5. Make sure `SITE_URL` in Cloudflare Environment Variables matches your live domain, then trigger one final rebuild.

---

## 7. Pre-launch checklist

Before announcing the website publicly, tick off every item below:

- [ ] **Replace all sample data with real content:** confirm real products, prices, categories, shop photos, and real mall facts in `data/mall.json` (clear every `TODO:` placeholder, including `vision`, `email`, social links, and rent details).
- [ ] **Verify phone and WhatsApp numbers:** test calling `+260 97 474 8076` and tapping the WhatsApp buttons on a real phone to confirm the pre-filled messages open the right chat.
- [ ] **Test at `390px` (mobile) and `1440px` (desktop):** check header, search bar, hero grid, department tiles, product rows, shops for rent, gallery, footer, and custom 404 page with no horizontal scrolling.
- [ ] **Run Lighthouse (Mobile):** target Performance 85+, Accessibility 95+, SEO 95+, Best Practices 95+.
- [ ] **Check for broken links & images:** click every nav link, department link, WhatsApp button, Google Maps link, and verify `/sitemap.xml`, `/robots.txt`, and an unknown URL (shows the custom 404).
- [ ] **Confirm automatic rebuilds:** edit a test product in Sanity Studio, confirm Cloudflare starts a new build, and verify the daily GitHub Action works using **Run workflow**.
