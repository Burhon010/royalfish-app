import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));

// Express (npm run dev) работает на :3000 и отдаёт API.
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


// Vercel отдаёт dist/404.html с кодом 404 для неизвестных адресов.
// Это копия index.html: React сам покажет страницу «не найдено».
function notFoundPage(): Plugin {
  return {
    name: "not-found-page",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(ROOT, "dist");
      fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), adminEntryFallback(), notFoundPage()],
  // public/ — фото товаров, логотип, robots.txt, sitemap.xml:
  // в разработке отдаются как есть, при сборке копируются в dist/
  publicDir: path.resolve(ROOT, "public"),
  resolve: {
    alias: { "@": path.resolve(ROOT, "src") },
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
        site: path.resolve(ROOT, "index.html"),
        admin: path.resolve(ROOT, "admin.html"),
      },
    },
  },
});
