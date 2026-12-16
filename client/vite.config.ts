import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Express (npm run dev в корне проекта) работает на :3000 и отдаёт API.
const BACKEND = "http://localhost:3000";

/** В разработке /admin и /admin/* отдаёт admin.html (вторая точка входа). */
function adminEntryFallback(): Plugin {
  return {
    name: "admin-entry-fallback",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? "";
        if ((url === "/admin" || url.startsWith("/admin/") || url.startsWith("/admin?")) && !url.includes(".")) {
          req.url = "/admin.html";
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), adminEntryFallback()],
  // public/ в корне репозитория — фото товаров, логотип, robots.txt, sitemap.xml:
  // в разработке отдаются как есть, при сборке копируются в dist/
  publicDir: path.resolve(__dirname, "../public"),
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": BACKEND,
    },
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        site: path.resolve(__dirname, "index.html"),
        admin: path.resolve(__dirname, "admin.html"),
      },
    },
  },
});
