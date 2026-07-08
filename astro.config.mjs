// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages user site — served from the domain root, so no `base` is needed.
export default defineConfig({
  site: "https://saib7.github.io",
  vite: {
    plugins: [tailwindcss()],
  },
});
