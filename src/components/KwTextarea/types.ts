import type { TextareaProps, TextareaContext } from "primevue/textarea";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Textarea props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTextareaProps
  extends /* @vue-ignore */ Omit<TextareaProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTextareaPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const textareaSections = [
  "root",
] as const;

export type KwTextareaSection = (typeof textareaSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwTextareaContext = PTContext<TextareaProps, TextareaContext>;

export type KwTextareaPassThrough = PassThrough<KwTextareaSection, KwTextareaContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    textarea?: KwTextareaPassThrough;
  }
}
