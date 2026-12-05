import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitepress";
import tailwindcss from "@tailwindcss/vite";

const src = (path: string) =>
  fileURLToPath(new URL(`../../src/${path}`, import.meta.url));

export default defineConfig({
  title: "Kwenzio UI",
  description:
    "SaaS components for Vue 3, built on PrimeVue in unstyled mode and styled with Tailwind CSS v4.",
  lang: "en-US",
  sitemap: { hostname: "https://ui.kwenzio.com" },

  themeConfig: {
    nav: [{ text: "Guide", link: "/guide/getting-started" }],
    sidebar: [
      {
        text: "Guide",
        items: [{ text: "Getting started", link: "/guide/getting-started" }],
      },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/Kwenzio/kwenzio-ui" },
    ],
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      // use the library source, not dist/. Exact matches only:
      // a plain "kwenzio-ui" string alias also matches "kwenzio-ui/theme.css"
      alias: [
        { find: /^kwenzio-ui$/, replacement: src("index.ts") },
        { find: /^kwenzio-ui\/theme\.css$/, replacement: src("theme/theme.css") },
      ],
    },
  },
});
