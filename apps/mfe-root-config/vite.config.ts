import { defineConfig } from "vite";

export default defineConfig({
  server: { cors: true, host: "localhost" },
  preview: { cors: true, host: "localhost" },
  build: { target: "es2022" },
});
