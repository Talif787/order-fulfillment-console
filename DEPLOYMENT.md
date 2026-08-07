# Deployment

The console is a static Vite single-page app. It deploys permanently and for
free to Cloudflare Pages (a global edge CDN with automatic HTTPS and per-PR
preview deploys). It talks to the backend's four HTTP services; the backend runs
separately (see the backend repo's DEPLOYMENT.md for its free on-demand launch).

## Cloudflare Pages (free, permanent)

1. Push this repository to GitHub (already done).
2. In the Cloudflare dashboard: Workers and Pages -> Create -> Pages -> Connect
   to Git, and select this repository.
3. Build settings:
   - Framework preset: Vite (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Environment variables (Settings -> Environment variables), set to your
   backend's public URLs:
   - `VITE_ORDER_URL`
   - `VITE_INVENTORY_URL`
   - `VITE_PAYMENT_URL`
   - `VITE_FULFILLMENT_URL`
5. Deploy. Every push to `main` redeploys; every PR gets a preview URL.

`public/_redirects` routes all paths to `index.html` so client-side routes (like
`/orders/:id`) resolve instead of 404ing.

## Pointing at a backend

The service URLs are read at build time from the `VITE_*_URL` variables. When
your backend launches (a Codespace, from the backend repo), take its public
forwarded URLs for ports 8080 to 8083, put them in the four Pages variables, and
redeploy. The browser then calls those services cross-origin; the backend allows
this via CORS.

If the variables are unset, the app falls back to same-origin `/api/<service>`
paths proxied by the dev server, which is the local-development mode.

## Local development

```bash
npm install
npm run dev
```

With the backend on the same machine (docker compose), the dev proxy targets
localhost. For a backend elsewhere, copy `.env.example` to `.env` and set the
four URLs. See the root README.

## What is free vs. what needs manual action

- Free, permanent: this console on Cloudflare Pages.
- Manual: creating the Cloudflare Pages project and connecting the repo; setting
  the four backend URL variables to a running backend when you want the live
  end-to-end demo.

Because the backend runs on demand, the deployed console renders fully at all
times, but its live data (placing orders, the lifecycle timeline) works only
while a backend is running at the configured URLs.
