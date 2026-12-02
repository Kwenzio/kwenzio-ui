import { defineSetupVue3 } from "@histoire/plugin-vue";
import PrimeVue from "primevue/config";
import "./css/styles.css";
import { primevuePT } from './theme/primevue'

export const setupVue3 = defineSetupVue3(({ app }) => {
  app.use(PrimeVue, { unstyled: true, pt: primevuePT });
});
