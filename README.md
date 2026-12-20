# ZamBeauty One Stop Shop

Public website for ZamBeauty One Stop Shop on Great North Road in Chibombo. Phase 1 is the marketing site, the shared layout, and the data layer. The interactive directory, offer pages, and advertising pages come later.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Folder guide

- `app/` — pages and routes
- `components/` — layout, shared UI, and page sections
- `data/` — all site content as JSON
- `lib/` — loaders, checks, hours, prices, and phone helpers
- `content/current-site.md` — facts copied from the current site
- `public/placeholders/` — local images until real photos are added

Components do not import JSON. They use the functions in `lib/data.ts`. A broken record stops the build and names the file, record, and field.

## Edit content

See `CONTENT_GUIDE.md`. After a JSON change, reload the dev server. Pages that depend on the date refresh about once an hour.

## Still to confirm

Anything marked `TODO:` in `data/mall.json` is a missing fact, not a guess you should publish. The list is also in the Phase 1 report.
