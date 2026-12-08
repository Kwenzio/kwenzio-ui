import type { InputMaskContext, InputMaskProps } from "primevue/inputmask";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue InputMask props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInputMaskProps
  extends /* @vue-ignore */ Omit<InputMaskProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputMaskPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputMaskSections = [
  "root",
] as const;

export type KwInputMaskSection = (typeof inputMaskSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state (filled) */
export type KwInputMaskContext = PTContext<InputMaskProps, InputMaskContext>;

export type KwInputMaskPassThrough = PassThrough<KwInputMaskSection, KwInputMaskContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inputMask?: KwInputMaskPassThrough;
  }
}
