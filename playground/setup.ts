import { defineSetupVue3 } from "@histoire/plugin-vue";
import { KwenzioUI } from "../src";
import "./css/styles.css";

// Histoire color modes toggle
const html = document.documentElement;
const syncTheme = () => {
  html.dataset.theme = html.classList.contains("dark") ? "dark" : "light";
};
new MutationObserver(syncTheme).observe(html, { attributes: true, attributeFilter: ["class"] });
syncTheme();

export const setupVue3 = defineSetupVue3(({ app, variant }) => {
  // the "Unstyled" variant gets no Kwenzio presets
  app.use(KwenzioUI, { unstyled: variant?.title === "Unstyled" });
});
