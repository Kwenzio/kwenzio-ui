import { defineSetupVue3 } from "@histoire/plugin-vue";
import PrimeVue from "primevue/config";
import { KwenzioUI } from "../src";
import "./css/styles.css";
import { primevuePT } from "./theme/primevue";
import { kwenzioPT } from "./theme/kwenzio";

export const setupVue3 = defineSetupVue3(({ app, variant }) => {
  // Convention: a variant titled "Unstyled" gets no demo theme at all, so it
  // shows the raw markup a user gets with zero styling.
  const themed = variant?.title !== "Unstyled";

  app.use(PrimeVue, { unstyled: true, pt: themed ? primevuePT : {} });
  app.use(KwenzioUI, { pt: themed ? kwenzioPT : {} });
});
