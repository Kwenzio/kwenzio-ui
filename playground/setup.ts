import { defineSetupVue3 } from "@histoire/plugin-vue";
import PrimeVue from "primevue/config";
import { KwenzioUI } from "../src";
import "./css/styles.css";
import { primevuePT } from "./theme/primevue";
import { kwenzioPT } from "./theme/kwenzio";

export const setupVue3 = defineSetupVue3(({ app, variant }) => {
  // remove styles from unstyled variant
  const themed = variant?.title !== "Unstyled";

  app.use(PrimeVue, { unstyled: true, pt: themed ? primevuePT : {} });
  app.use(KwenzioUI, { pt: themed ? kwenzioPT : {} });
});
