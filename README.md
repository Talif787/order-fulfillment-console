# Order Fulfillment Console

![Order lifecycle timeline](docs/timeline.png)

A web console for placing orders and watching them move, in real time, through an
event-driven, saga-based backend: reservation, payment, confirmation, shipment.

Backend: [event-driven-order-fulfillment](https://github.com/Talif787/event-driven-order-fulfillment)

## What it does

- **Place an order and follow it live.** The order page composes four service
  read models (order, reservation, payment, shipment) into one lifecycle rail
  that lights up as the saga runs, and shows the compensation path when an order
  is cancelled.
- **Manage stock.** Look up a SKU's ledger (available, reserved, version) and set
  its available quantity.
- **Drive shipments.** Look up a shipment by order and dispatch or deliver it,
  then watch those stages complete on the order's timeline.

## Stack

React, Vite, TypeScript, Tailwind, TanStack Query (polling and cache),
React Hook Form with Zod, React Router, Lucide.

## Running

The console talks to the backend's four HTTP services. Bring the backend up
first (see its repo), then run the console against it.

### Same machine (simplest)

With the backend running locally (docker compose) on ports 8080 to 8083:

```bash
npm install
npm run dev
```

The dev server proxies `/api/<service>` to those local ports, so the browser
makes same-origin calls with no CORS setup.

### Split (backend running elsewhere)

Point the console at the backend's public URLs: copy `.env.example` to `.env` and
set `VITE_ORDER_URL`, `VITE_INVENTORY_URL`, `VITE_PAYMENT_URL`, and
`VITE_FULFILLMENT_URL`. Calls then go cross-origin, which the backend allows via
CORS.

```bash
cp .env.example .env    # fill in the four URLs
npm install
npm run dev
```

## Scripts

- `npm run dev`: start the dev server.
- `npm run build`: type-check and build for production.
- `npm run preview`: serve the production build.
- `npm run typecheck`: type-check without building.

## Structure

- `src/app`: the shell (layout, theme).
- `src/pages`: one component per route.
- `src/features`: feature components (place-order form, lifecycle timeline).
- `src/components/ui`: design-system primitives.
- `src/lib/api`: typed clients and TanStack Query hooks for each service.
- `src/lib/config.ts`: per-service base URLs (direct or proxied).
