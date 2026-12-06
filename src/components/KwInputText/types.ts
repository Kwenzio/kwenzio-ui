import type { InputTextProps, InputTextContext } from "primevue/inputtext";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * Vue types `autocomplete` as a very large union. TypeScript then cannot compare
 * the component to `Component` (TS2590). So it is a string, as on <textarea>
 */
type InputTextAttrs = Omit<InputTextProps, "pt" | "ptOptions" | "unstyled" | "dt" | "autocomplete"> & {
  /** the HTML autocomplete hint, for example "email" */
  autocomplete?: string;
};

/**
 * All PrimeVue InputText props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInputTextProps extends /* @vue-ignore */ InputTextAttrs {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputTextPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputTextSections = [
  "root",
] as const;

export type KwInputTextSection = (typeof inputTextSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwInputTextContext = PTContext<InputTextProps, InputTextContext>;

export type KwInputTextPassThrough = PassThrough<KwInputTextSection, KwInputTextContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inputText?: KwInputTextPassThrough;
  }
}
