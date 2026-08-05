// Base paths for each service. In dev these are proxied by Vite (see
// vite.config.ts) to the per-service localhost ports; in a deployed build the
// ingress routes them. Keeping them here means the rest of the app never hard
// codes a host or port.
export const API = {
  order: "/api/order",
  inventory: "/api/inventory",
  payment: "/api/payment",
  fulfillment: "/api/fulfillment",
} as const;
