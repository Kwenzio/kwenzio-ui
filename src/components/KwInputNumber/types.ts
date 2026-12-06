import type { InputNumberProps, InputNumberState } from "primevue/inputnumber";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue InputNumber props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInputNumberProps
  extends /* @vue-ignore */ Omit<InputNumberProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputNumberPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputNumberSections = [
  "root",
  "clearIcon",
  "buttonGroup",
  "incrementButton",
  "incrementIcon",
  "decrementButton",
  "decrementIcon",
] as const;

export type KwInputNumberSection = (typeof inputNumberSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwInputNumberContext = PTContext<InputNumberProps, InputNumberState>;

export type KwInputNumberPassThrough = PassThrough<KwInputNumberSection, KwInputNumberContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inputNumber?: KwInputNumberPassThrough;
  }
}
