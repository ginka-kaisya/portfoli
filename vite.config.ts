import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// GitHub Pages project site: https://ginka-kaisya.github.io/portfoli/
const pagesBase = "/portfoli/";
const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: pagesBase,
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        works: resolve(root, "works.html"),
      },
    },
  },
  server: {
    host: "0.0.0.0",
    port: 47281,
    strictPort: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 47281,
    strictPort: true,
  },
});
