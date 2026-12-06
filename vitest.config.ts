import { defineConfig, mergeConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import viteConfig from "./vite.config.ts";

// Reuse the library's Vite config so .vue files compile exactly as in the build.
export default mergeConfig(
  viteConfig,
  defineConfig({
    // Pre-bundle up front: if Vite discovers these mid-run it reloads the
    // browser and tests can run twice or flake. Add new runtime deps here.
    optimizeDeps: {
      include: [
        "vue",
        "vitest-browser-vue",
        "primevue/config",
        "primevue/passthrough",
        "primevue/button",
        "primevue/badge",
        "primevue/tag",
        "primevue/chip",
        "primevue/avatar",
        "primevue/avatargroup",
        "primevue/divider",
        "primevue/card",
        "primevue/skeleton",
        "primevue/progressbar",
        "primevue/progressspinner",
        "primevue/message",
        "primevue/inputtext",
        "primevue/textarea",
        "primevue/iconfield",
        "primevue/inputicon",
        "primevue/floatlabel",
        "primevue/iftalabel",
        "primevue/checkbox",
        "primevue/radiobutton",
        "primevue/toggleswitch",
        "primevue/inputnumber",
        "primevue/inputotp",
        "primevue/togglebutton",
        "primevue/selectbutton",
        "primevue/tooltip",
        "primevue/toastservice",
        "primevue/confirmationservice",
        "primevue/usetoast",
        "primevue/useconfirm",
        "primevue/popover",
        "primevue/dialog",
        "primevue/drawer",
        "primevue/confirmdialog",
        "primevue/toast",
        "primevue/select",
        "primevue/multiselect",
        "primevue/autocomplete",
        "primevue/listbox",
        "primevue/datepicker",
        "primevue/fileupload",
        "primevue/menu",
        "primevue/tieredmenu",
        "primevue/breadcrumb",
        "primevue/paginator",
        "primevue/timeline",
        "@lucide/vue",
        "axe-core",
      ],
    },
    test: {
      include: ["src/**/*.test.ts"],
      // A real browser: focus, keyboard and ARIA behaviour is what this library
      // sells, and that's where simulated DOMs (jsdom/happy-dom) diverge.
      browser: {
        enabled: true,
        provider: playwright(),
        instances: [{ browser: "chromium" }],
        headless: true,
      },
    },
  }),
);
