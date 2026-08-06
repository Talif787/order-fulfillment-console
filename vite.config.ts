import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const service = (fallback: string, override?: string) => {
    const target = (override || fallback).replace(/\/+$/, ""); // strip trailing slashes
    return {
      target,
      changeOrigin: true,
      secure: true,
      followRedirects: true,
      rewrite: (path: string) => path.replace(/^\/api\/[^/]+/, ""),
      configure: (proxy: any) => {
        proxy.on("proxyReq", (proxyReq: any) => {
          // Drop the browser origin/referer so the GitHub tunnel does not treat
          // the proxied call as a cross-site request needing auth.
          proxyReq.removeHeader("origin");
          proxyReq.removeHeader("referer");
          proxyReq.removeHeader("cookie");
        });
      },
    };
  };
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api/order": service("http://localhost:8080", env.VITE_ORDER_URL),
        "/api/inventory": service("http://localhost:8081", env.VITE_INVENTORY_URL),
        "/api/payment": service("http://localhost:8082", env.VITE_PAYMENT_URL),
        "/api/fulfillment": service("http://localhost:8083", env.VITE_FULFILLMENT_URL),
      },
    },
  };
});