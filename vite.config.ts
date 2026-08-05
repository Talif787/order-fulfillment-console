import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Each backend service runs on its own port in local docker compose. The dev
// server proxies /api/<service> to the matching service so the browser makes
// same-origin calls and there is no CORS to configure. In a deployed build the
// same paths would be routed by the ingress instead.
const service = (target: string) => ({
  target,
  changeOrigin: true,
  rewrite: (path: string) => path.replace(/^\/api\/[^/]+/, ""),
});

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/order": service("http://localhost:8080"),
      "/api/inventory": service("http://localhost:8081"),
      "/api/payment": service("http://localhost:8082"),
      "/api/fulfillment": service("http://localhost:8083"),
    },
  },
});
