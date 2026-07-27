import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const primaryOgPath = "/images/og/orbital-beer-garden-og.png";
const fallbackOgPath = "/og-placeholder.svg";
const primaryOgFile = fileURLToPath(
  new URL(`./public${primaryOgPath}`, import.meta.url),
);

export default defineConfig({
  plugins: [
    react(),
    {
      name: "resolve-og-image",
      transformIndexHtml(html) {
        const ogImage = existsSync(primaryOgFile)
          ? primaryOgPath
          : fallbackOgPath;
        return html.replaceAll("__OG_IMAGE__", ogImage);
      },
    },
  ],
  server: {
    host: "0.0.0.0",
  },
});
