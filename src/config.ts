import { inject, type App, type InjectionKey, type Plugin } from "vue";
import PrimeVue, {
  type PrimeVueConfiguration,
  type PrimeVuePTOptions,
} from "primevue/config";
import ConfirmationService from "primevue/confirmationservice";
import { usePassThrough } from "primevue/passthrough";
import ToastService from "primevue/toastservice";
import { primevuePT } from "./theme/primevue";

// global pt options, keyed by component name
// an interface so it can be extended from other modules via declaration merging
export interface KwenzioGlobalPT {}

// all components registered in {@link KwenzioGlobalPT}.
export type KwenzioComponentName = keyof KwenzioGlobalPT & string;

// PV options that KwenzioUI passes on. `unstyled` & `theme` are not here
// PV is in unstyled mode and uses no theme preset.
export type KwenzioPrimeVueOptions = Omit<
  PrimeVueConfiguration,
  "unstyled" | "theme" | "pt"
> & {
  // PT for PrimeVue components which adds to the Kwenzio preset.
  pt?: PrimeVuePTOptions;
};

export interface KwenzioConfig {
  // pt options for all instances of a component
  pt?: KwenzioGlobalPT;
  // options for PV. `false`: KwenzioUI does not install PV.
  primevue?: KwenzioPrimeVueOptions | false;
  // `true`: applies Kwenzio presets (pvPT & kPT).
  // removes the Kwenzio styles as PV is unstyled
  unstyled?: boolean;
}

export const KwenzioConfigKey: InjectionKey<KwenzioConfig> =
  Symbol("kwenzio-config");

// shared, frozen fallback for components that don't have a global configuration provided
const defaultConfig: KwenzioConfig = Object.freeze({});

// install PV in unstyled mode. update it if the app already has it
function installPrimeVue(app: App, config: KwenzioConfig) {
  if (config.primevue === false) return;
  const { pt: ownPt, ...rest } = config.primevue ?? {};
  // widen the type: Vue declared $primevue exists only after install
  const existing: { config: PrimeVueConfiguration } | undefined =
    app.config.globalProperties.$primevue;
  // keep PT earlier app.use(PrimeVue, { pt }) if no new PT is given
  const pt = ownPt ?? existing?.config.pt;

  const options: PrimeVueConfiguration = {
    // local `pt` prop adds to the global classes, as in Kwenzio components
    ptOptions: { mergeSections: true, mergeProps: true },
    ...rest,
    unstyled: true,
    pt: config.unstyled
      ? pt
      : usePassThrough(primevuePT, pt ?? {}, {
          mergeSections: true,
          mergeProps: true,
        }),
  };

  if (existing) Object.assign(existing.config, options);
  else app.use(PrimeVue, options);

  // KwToast and KwConfirmDialog need these services. Install each one time only
  const props = app.config.globalProperties;
  if (!("$toast" in props)) app.use(ToastService);
  if (!("$confirm" in props)) app.use(ConfirmationService);
}

/**
 * Installs PrimeVue unstyled, its Toast and Confirmation services & the global Kwenzio config.
 * Do not also call `app.use(PrimeVue)` after it.
 */
export const KwenzioUI: Plugin<[KwenzioConfig?]> = {
  install(app, config = {}) {
    installPrimeVue(app, config);
    app.provide(KwenzioConfigKey, config);
  },
};

// read global configuration.
// return an empty default if plugin isn't installed
export function useKwenzioConfig(): KwenzioConfig {
  return inject(KwenzioConfigKey, defaultConfig);
}
