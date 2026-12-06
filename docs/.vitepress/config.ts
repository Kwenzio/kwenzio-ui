import { fileURLToPath, URL } from "node:url";
import { defineConfig, postcssIsolateStyles } from "vitepress";
import tailwindcss from "@tailwindcss/vite";

const src = (path: string) =>
  fileURLToPath(new URL(`../../src/${path}`, import.meta.url));

export default defineConfig({
  title: "Kwenzio UI",
  description:
    "SaaS components for Vue 3, built on PrimeVue in unstyled mode and styled with Tailwind CSS v4.",
  lang: "en-US",
  sitemap: { hostname: "https://ui.kwenzio.com" },

  head: [
    ["link", { rel: "icon", type: "image/png", href: "/kwenzio-icon.png" }],
  ],

  themeConfig: {
    siteTitle: false,
    logo: {
      light: "/kwenzio-wordmark-logo-light.png",
      dark: "/kwenzio-wordmark-logo-dark.png",
      alt: "Kwenzio",
    },

    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "Components", link: "/components/button" },
    ],

    sidebar: [
      {
        text: "Guide",
        items: [{ text: "Getting started", link: "/guide/getting-started" }],
      },
      {
        text: "Components",
        items: [
          { text: "Accordion", link: "/components/accordion" },
          { text: "AutoComplete", link: "/components/auto-complete" },
          { text: "Avatar", link: "/components/avatar" },
          { text: "AvatarGroup", link: "/components/avatar-group" },
          { text: "Badge", link: "/components/badge" },
          { text: "Breadcrumb", link: "/components/breadcrumb" },
          { text: "Button", link: "/components/button" },
          { text: "Card", link: "/components/card" },
          { text: "Checkbox", link: "/components/checkbox" },
          { text: "Chip", link: "/components/chip" },
          { text: "ConfirmDialog", link: "/components/confirm-dialog" },
          { text: "DatePicker", link: "/components/date-picker" },
          { text: "Dialog", link: "/components/dialog" },
          { text: "Divider", link: "/components/divider" },
          { text: "Drawer", link: "/components/drawer" },
          { text: "FileUpload", link: "/components/file-upload" },
          { text: "FloatLabel", link: "/components/float-label" },
          { text: "IconField", link: "/components/icon-field" },
          { text: "IftaLabel", link: "/components/ifta-label" },
          { text: "InputIcon", link: "/components/input-icon" },
          { text: "InputNumber", link: "/components/input-number" },
          { text: "InputOtp", link: "/components/input-otp" },
          { text: "InputText", link: "/components/input-text" },
          { text: "Listbox", link: "/components/listbox" },
          { text: "Menu", link: "/components/menu" },
          { text: "Message", link: "/components/message" },
          { text: "MultiSelect", link: "/components/multi-select" },
          { text: "Paginator", link: "/components/paginator" },
          { text: "Popover", link: "/components/popover" },
          { text: "ProgressBar", link: "/components/progress-bar" },
          { text: "ProgressSpinner", link: "/components/progress-spinner" },
          { text: "RadioButton", link: "/components/radio-button" },
          { text: "Select", link: "/components/select" },
          { text: "SelectButton", link: "/components/select-button" },
          { text: "Skeleton", link: "/components/skeleton" },
          { text: "Stepper", link: "/components/stepper" },
          { text: "Tabs", link: "/components/tabs" },
          { text: "Tag", link: "/components/tag" },
          { text: "Textarea", link: "/components/textarea" },
          { text: "TieredMenu", link: "/components/tiered-menu" },
          { text: "Timeline", link: "/components/timeline" },
          { text: "Toast", link: "/components/toast" },
          { text: "ToggleButton", link: "/components/toggle-button" },
          { text: "ToggleSwitch", link: "/components/toggle-switch" },
          { text: "Tooltip", link: "/components/tooltip" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/Kwenzio/kwenzio-ui" },
    ],
  },

  vite: {
    plugins: [tailwindcss()],
    // VitePress styles (for example `.vp-doc img`) skip `.vp-raw`, so the demos look as in an app
    css: { postcss: { plugins: [postcssIsolateStyles()] } },
    resolve: {
      alias: [
        { find: /^kwenzio-ui$/, replacement: src("index.ts") },
        {
          find: /^kwenzio-ui\/theme\.css$/,
          replacement: src("theme/theme.css"),
        },
      ],
    },
  },
});
