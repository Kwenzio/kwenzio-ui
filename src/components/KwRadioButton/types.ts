import type { RadioButtonProps, RadioButtonContext } from "primevue/radiobutton";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue RadioButton props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwRadioButtonProps
  extends /* @vue-ignore */ Omit<RadioButtonProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwRadioButtonPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const radioButtonSections = [
  "root",
  "input",
  "box",
  "icon",
] as const;

export type KwRadioButtonSection = (typeof radioButtonSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwRadioButtonContext = PTContext<RadioButtonProps, RadioButtonContext>;

export type KwRadioButtonPassThrough = PassThrough<KwRadioButtonSection, KwRadioButtonContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    radioButton?: KwRadioButtonPassThrough;
  }
}
