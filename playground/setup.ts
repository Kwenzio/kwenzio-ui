import { defineSetupVue3 } from "@histoire/plugin-vue";
import { KwenzioUI } from "../src";
import "./css/styles.css";

export const setupVue3 = defineSetupVue3(({ app, variant }) => {
  // the "Unstyled" variant gets no Kwenzio presets
  app.use(KwenzioUI, { unstyled: variant?.title === "Unstyled" });
});
