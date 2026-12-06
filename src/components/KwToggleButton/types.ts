import type { ToggleButtonProps, ToggleButtonContext } from "primevue/togglebutton";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue ToggleButton props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwToggleButtonProps
  extends /* @vue-ignore */ Omit<ToggleButtonProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwToggleButtonPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const toggleButtonSections = [
  "root",
  "content",
  "icon",
  "label",
] as const;

export type KwToggleButtonSection = (typeof toggleButtonSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwToggleButtonContext = PTContext<ToggleButtonProps, ToggleButtonContext>;

export type KwToggleButtonPassThrough = PassThrough<KwToggleButtonSection, KwToggleButtonContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    toggleButton?: KwToggleButtonPassThrough;
  }
}
