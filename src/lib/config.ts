// Base URL for each service. When VITE_<SERVICE>_URL is set (a split setup where
// the backend runs in a different Codespace or is deployed separately), calls go
// straight to that public URL, cross-origin, which the backend allows via CORS.
// When unset, calls use the /api/<service> path proxied by the Vite dev server
// to the local compose ports.
const base = (envUrl: string | undefined, proxyPath: string) =>
  envUrl && envUrl.trim() ? envUrl.trim().replace(/\/+$/, "") : proxyPath;

export const API = {
  order: base(import.meta.env.VITE_ORDER_URL, "/api/order"),
  inventory: base(import.meta.env.VITE_INVENTORY_URL, "/api/inventory"),
  payment: base(import.meta.env.VITE_PAYMENT_URL, "/api/payment"),
  fulfillment: base(import.meta.env.VITE_FULFILLMENT_URL, "/api/fulfillment"),
} as const;
