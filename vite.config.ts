import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { wordOriginsPlugin } from "./tools/word-origins-plugin";
export default defineConfig({
  base: "./",
  plugins: [react(), wordOriginsPlugin()],
  server: { host: "127.0.0.1", port: 5199, strictPort: true },
  preview: { host: "127.0.0.1", port: 5199, strictPort: true },
  build: { chunkSizeWarningLimit: 650 },
});
