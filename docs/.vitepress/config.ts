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
        // grouped by what a component does, as in issue #8. The URLs stay flat
        items: [
          {
            text: "Form",
            collapsed: false,
            items: [
              { text: "AutoComplete", link: "/components/auto-complete" },
              { text: "Button", link: "/components/button" },
              { text: "Checkbox", link: "/components/checkbox" },
              { text: "DatePicker", link: "/components/date-picker" },
              { text: "FileUpload", link: "/components/file-upload" },
              { text: "FloatLabel", link: "/components/float-label" },
              { text: "Fluid", link: "/components/fluid" },
              { text: "IconField", link: "/components/icon-field" },
              { text: "IftaLabel", link: "/components/ifta-label" },
              { text: "InputGroup", link: "/components/input-group" },
              { text: "InputIcon", link: "/components/input-icon" },
              { text: "InputMask", link: "/components/input-mask" },
              { text: "InputNumber", link: "/components/input-number" },
              { text: "InputOtp", link: "/components/input-otp" },
              { text: "InputText", link: "/components/input-text" },
              { text: "Listbox", link: "/components/listbox" },
              { text: "MultiSelect", link: "/components/multi-select" },
              { text: "Password", link: "/components/password" },
              { text: "RadioButton", link: "/components/radio-button" },
              { text: "Rating", link: "/components/rating" },
              { text: "Select", link: "/components/select" },
              { text: "SelectButton", link: "/components/select-button" },
              { text: "Slider", link: "/components/slider" },
              { text: "Textarea", link: "/components/textarea" },
              { text: "ToggleButton", link: "/components/toggle-button" },
              { text: "ToggleSwitch", link: "/components/toggle-switch" },
            ],
          },
          {
            text: "Overlay & feedback",
            collapsed: false,
            items: [
              { text: "ConfirmDialog", link: "/components/confirm-dialog" },
              { text: "Dialog", link: "/components/dialog" },
              { text: "Drawer", link: "/components/drawer" },
              { text: "Message", link: "/components/message" },
              { text: "Popover", link: "/components/popover" },
              { text: "Toast", link: "/components/toast" },
              { text: "Tooltip", link: "/components/tooltip" },
            ],
          },
          {
            text: "Menu & navigation",
            collapsed: false,
            items: [
              { text: "Breadcrumb", link: "/components/breadcrumb" },
              { text: "Menu", link: "/components/menu" },
              { text: "Paginator", link: "/components/paginator" },
              { text: "Stepper", link: "/components/stepper" },
              { text: "Tabs", link: "/components/tabs" },
              { text: "TieredMenu", link: "/components/tiered-menu" },
            ],
          },
          {
            text: "Panel & layout",
            collapsed: false,
            items: [
              { text: "Accordion", link: "/components/accordion" },
              { text: "Card", link: "/components/card" },
              { text: "Divider", link: "/components/divider" },
              { text: "Fieldset", link: "/components/fieldset" },
              { text: "Panel", link: "/components/panel" },
              { text: "Splitter", link: "/components/splitter" },
              { text: "Toolbar", link: "/components/toolbar" },
            ],
          },
          {
            text: "Display",
            collapsed: false,
            items: [
              { text: "Avatar", link: "/components/avatar" },
              { text: "AvatarGroup", link: "/components/avatar-group" },
              { text: "Badge", link: "/components/badge" },
              { text: "Chip", link: "/components/chip" },
              { text: "DataView", link: "/components/data-view" },
              { text: "Inplace", link: "/components/inplace" },
              { text: "MeterGroup", link: "/components/meter-group" },
              { text: "ProgressBar", link: "/components/progress-bar" },
              { text: "ProgressSpinner", link: "/components/progress-spinner" },
              { text: "Skeleton", link: "/components/skeleton" },
              { text: "Tag", link: "/components/tag" },
              { text: "Timeline", link: "/components/timeline" },
              { text: "Tree", link: "/components/tree" },
            ],
          },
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
