# Order Fulfillment Console

The web console for the event-driven order fulfillment system. It places orders
and follows them through the saga: reservation, payment, confirmation, shipment.

## Stack

React with Vite and TypeScript, Tailwind for styling, TanStack Query for data
fetching and polling, React Router for navigation, Lucide for icons.

## Running

The backend must be up first (from the repo root):

```bash
docker compose up --build
```

Then, in this directory:

```bash
npm install
npm run dev
```

The dev server proxies `/api/<service>` to the per-service localhost ports
(order 8080, inventory 8081, payment 8082, fulfillment 8083), so the browser
makes same-origin calls with no CORS setup. Open the printed URL.

## Scripts

- `npm run dev`: start the dev server.
- `npm run build`: type-check and build for production.
- `npm run preview`: serve the production build locally.
- `npm run typecheck`: type-check without building.

## Structure

- `src/app`: the shell (layout, theme).
- `src/pages`: one component per route.
- `src/components/ui`: design-system primitives.
- `src/lib`: config and, in later slices, the typed API clients.
