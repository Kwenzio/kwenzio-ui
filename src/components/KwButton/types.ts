import type { ButtonContext, ButtonProps } from "primevue/button";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Button props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwButtonProps
  extends /* @vue-ignore */ Omit<ButtonProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwButtonPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const buttonSections = ["root", "loadingIcon", "icon", "label"] as const;

export type KwButtonSection = (typeof buttonSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwButtonContext = PTContext<ButtonProps, ButtonContext>;

export type KwButtonPassThrough = PassThrough<KwButtonSection, KwButtonContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    button?: KwButtonPassThrough;
  }
}
