import { defineConfig } from "histoire";
import { HstVue } from "@histoire/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [HstVue()],
  setupFile: "/playground/setup.ts",
  vite: {
    plugins: [tailwindcss()],
  },
});
