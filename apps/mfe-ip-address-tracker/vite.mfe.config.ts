import { fileURLToPath, URL } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import vuetify from "vite-plugin-vuetify";

export default defineConfig({
  base: process.env["VITE_MFE_BASE_URL"] ?? "http://localhost:4201/",
  publicDir: false,
  plugins: [vue(), vuetify({ autoImport: true })],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    target: "es2022",
    cssCodeSplit: false,
    rollupOptions: {
      preserveEntrySignatures: "strict",
      input: fileURLToPath(new URL("./src/single-spa-entry.ts", import.meta.url)),
      output: {
        format: "system",
        entryFileNames: "mfe.js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: (assetInfo) =>
          assetInfo.name?.endsWith(".css") ? "mfe.css" : "assets/[name]-[hash][extname]",
      },
    },
  },
});
