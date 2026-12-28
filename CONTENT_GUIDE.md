# Content guide

## Using Sanity Studio on your phone (easiest way)

You do **not** need a computer or coding skills to update products and categories. Everything is done from your phone browser.

### Open the editor
1. Open your phone browser (Chrome or Safari).
2. Go to **`https://your-site-address/studio`** (ask your developer for the live address).
3. Sign in with the Google or email account given to you.
4. Bookmark this page on your phone so you can open it quickly next time.

> **Tip:** Good lighting helps. Take product photos straight on with the item in the middle before opening the editor.

---

### Add a new product
1. Tap **Product** in the list.
2. Tap the **+** (plus) button or **Create**.
3. **Product name:** type a clear name (for example: `Cooking oil 2L`).
4. **Slug:** tap the **Generate** button right below the name. Do not type this yourself.
5. **Description (optional):** add a short line about size, brand, or what is included.
6. **Price (ZMW):** type numbers only in kwacha (for example: `150` or `99.50`). Do **not** type `K` or commas.
7. **Previous price (ZMW) (optional):** only fill this in if the item is on special, so the old price appears crossed out.
8. **In stock:** leave switched **ON** if the item is in the shop today.
9. **Featured on homepage:** switch **ON** if you want it in the **Featured deals** row on the homepage.
10. **Badge label (optional):** type a short word like `Deal`, `Save`, or `New`.
11. **Category (required):** tap to pick the department (for example: `Groceries`). You cannot publish without picking one.
12. **Main image (required):** tap **Upload**, pick a photo from your phone camera or gallery, then fill in **Alt text** (a short description like `2 litre bottle of cooking oil`).
13. **Extra images (optional):** upload more photos if you want (such as the shelf price tag).
14. Tap **Publish** at the bottom. Your website will update within a few seconds (or within the hour if no webhook is enabled).

---

### Edit a product (change price, name, or photo)
1. Open `/studio` on your phone and tap **Product**.
2. Tap the product you want to update (use the search icon at the top if there are many items).
3. Change what you need (for example, tap **Price (ZMW)** and type the new number).
4. Tap **Publish** at the bottom to save your change live.

> If you change a product and forget to tap **Publish**, shoppers will still see the old version.

---

### Hide a product
You have two options:
- **Keep it visible as unavailable:** open the product, switch **In stock** **OFF**, and tap **Publish**.
- **Remove it from the website completely:** open the product, tap the **`⋯` (three dots)** menu near the **Publish** button, and tap **Unpublish**. It stays safely in Studio so you can publish it again later. (Only tap **Delete** if you never need it again.)

---

### Create a category (department)
1. Open `/studio` on your phone and tap **Category**.
2. Tap the **+** (plus) button.
3. **Category name:** type the department name (for example: `Building materials`).
4. **Slug:** tap **Generate** right below the name.
5. **Category photo:** tap **Upload** and choose a clear photo representing that department. Add a short **Alt text** description.
6. **Short description (optional):** one sentence explaining what shoppers will find.
7. **Sort order:** enter a number (`1` shows first, `2` shows second, and so on).
8. Tap **Publish**. The new category will now appear when you add or edit products.

---

### If Publish is greyed out
Sanity checks three required things before letting a product go live:
- A **Category** is picked.
- A **Price (ZMW)** of `0` or more is entered.
- A **Main image** with **Alt text** is uploaded.

Look for the red message under any missing field, fill it in, and **Publish** will light up.

---

## Editing local JSON files (developer fallback)

Edit the JSON files in `data/`. Keep one record per block and keep the same key order as the examples. Image paths start with `/` and point at files in `public/`.

Slugs are lowercase with hyphens, and each slug is used only once. A `storeSlug`, `campaignSlug`, or `category` must match a record that already exists.

Times are Africa/Lusaka. Write datetimes as `2026-12-20T10:00:00+02:00`. Write daily hours as `09:00` and `18:00`.

## Add a shop

Copy a record in `data/stores.json`.

```json
{
  "id": "store-example-counter",
  "slug": "example-counter",
  "name": "Example Counter",
  "category": "groceries",
  "tags": ["groceries"],
  "shortDescription": "One sentence for the card.",
  "description": "A longer note for the shop profile.",
  "unit": "A20",
  "floor": "Ground",
  "hours": "mall",
  "social": {},
  "logo": "/placeholders/logo.svg",
  "coverImage": "/placeholders/store.svg",
  "gallery": [],
  "featured": false,
  "status": "open",
  "updatedAt": "2026-12-17T09:00:00+02:00"
}
```

`hours` can be `"mall"` or a weekly object like the salon records. `status` is `open`, `coming-soon`, or `temporarily-closed`. Set `featured` to `true` only together with `featuredOrder`.

### Custom hours, exceptions, featured, new, and map pins

- **Custom hours & exceptions:** replace `"hours": "mall"` with a `weekly` object (`mon`–`sun`, or `null` when closed) and an optional `exceptions` array:
  ```json
  "hours": {
    "weekly": { "mon": { "open": "08:00", "close": "18:00" }, "sun": null },
    "exceptions": [{ "date": "2026-12-25", "label": "Christmas Day", "hours": null }]
  }
  ```
- **Featured & new:** set `"featured": true` with `"featuredOrder": 1` (lower numbers appear first), and `"isNew": true` to show the **New** badge.
- **Map pin:** add `"mapPosition": { "floor": "Ground", "x": 22, "y": 35 }` where `x` and `y` are percentages (`0`–`100`) from the top-left of `/public/floorplans/<floor>.svg`.

## Add a promotion

Copy a record in `data/promotions.json`. `type` is one of `deal`, `weekend-special`, `product-launch`, `seasonal`, or `competition`. A competition also needs a `competition` block.

```json
{
  "id": "promo-example",
  "slug": "example-deal",
  "title": "Example deal",
  "summary": "Short line for the card.",
  "description": "What the offer includes.",
  "type": "deal",
  "storeSlug": "mukuba-market",
  "image": "/placeholders/promo.svg",
  "badge": "10% OFF",
  "price": { "was": 100, "now": 90, "unit": "item" },
  "validFrom": "2026-12-17T08:00:00+02:00",
  "validTo": "2026-12-31T20:00:00+02:00",
  "terms": ["Sample terms."],
  "featured": false
}
```

Only offers whose dates include today are shown. A weekend special with `"recurring": { "days": ["sat", "sun"] }` is hidden on weekdays.

## Add an event

Copy a record in `data/events.json`. Past events stay in the file and are hidden on the site.

```json
{
  "id": "event-example",
  "slug": "example-morning",
  "title": "Example morning",
  "summary": "One line for the card.",
  "description": ["First paragraph.", "Second paragraph."],
  "type": "family",
  "startsAt": "2026-12-20T10:00:00+02:00",
  "endsAt": "2026-12-20T12:00:00+02:00",
  "location": "Market hall",
  "image": "/placeholders/event.svg",
  "free": true,
  "featured": false
}
```

If `free` is `false`, add `"price": 50`. The price is in kwacha.

## Add a news post

Copy a record in `data/news.json`. The slug becomes the address `/news/your-slug`.

```json
{
  "id": "news-example",
  "slug": "example-story",
  "title": "Example story",
  "excerpt": "The line used in the list and the share text.",
  "body": ["First paragraph.", "Second paragraph."],
  "image": "/placeholders/news.svg",
  "publishedAt": "2026-12-17T09:00:00+02:00",
  "featured": false,
  "category": "announcement"
}
```

`category` is `announcement`, `new-store`, `community`, `promotion`, or `press`. One featured post is placed first on the news list.

## Catalogue photos

Real shop and price-tag photos live in `public/catalogue/` and are listed in `data/catalogue.json` (`role` is `logo`, `shop`, or `product`). Keep one `logo` and one `shop` record.

## Mall facts

Real details live in `data/mall.json` and should match `content/current-site.md`. Do not invent a phone number, email, or tenant. If a fact is missing, keep the value starting with `TODO:`.
