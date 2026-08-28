# 玛丽爱做菜 · Mary Loves to Cook

Landing page for 玛丽爱做菜 (Mary Loves to Cook) — Mary, a retired mom, bakes
低升糖肉松小贝 (low-GI pork floss beibei) for family and friends and grows her own
vegetables. The site is Chinese-primary with English accents, and all
illustrations are hand-written inline SVG cartoons (no image assets).

**Live:** https://marylovestocook.apps.zzn.im
(also https://marylovestocook-production.up.railway.app)

## Stack

- [Astro 5](https://astro.build) static build — the whole site lives in `src/pages/index.astro`
- [Hono](https://hono.dev) server (`server.mjs`) serving `dist/` via `@hono/node-server`, listening on `$PORT` (default 4321)

## Local development

```bash
npm install
npm run dev     # Astro dev server
npm run build   # static build to dist/
npm start       # serve the built site with server.mjs
```

## Deploy

Hosted on [Railway](https://railway.app) (project `marylovestocook`, workspace
"xinbenlv's Projects"). From the repo root:

```bash
railway up
```

## DNS

`apps.zzn.im` is a zone delegated to Google Cloud DNS (managed zone
`apps-zzn-im-zone`, GCP project `apps-zzn-im`). This app's records:

- CNAME `marylovestocook.apps.zzn.im` → `5rs16ddd.up.railway.app`
- TXT `_railway-verify.marylovestocook.apps.zzn.im` (Railway domain verification)

TLS is a Let's Encrypt certificate auto-renewed by Railway.
