# Content guide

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
