import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_ORIGIN || "https://hyyercode.com/",
  output: "static",
  build: { inlineStylesheets: "always" },
});
