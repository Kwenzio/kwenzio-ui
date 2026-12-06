import type { ToggleSwitchProps, ToggleSwitchContext } from "primevue/toggleswitch";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue ToggleSwitch props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwToggleSwitchProps
  extends /* @vue-ignore */ Omit<ToggleSwitchProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwToggleSwitchPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const toggleSwitchSections = [
  "root",
  "input",
  "slider",
  "handle",
] as const;

export type KwToggleSwitchSection = (typeof toggleSwitchSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwToggleSwitchContext = PTContext<ToggleSwitchProps, ToggleSwitchContext>;

export type KwToggleSwitchPassThrough = PassThrough<KwToggleSwitchSection, KwToggleSwitchContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    toggleSwitch?: KwToggleSwitchPassThrough;
  }
}
