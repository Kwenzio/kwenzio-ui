import type { SelectButtonProps, SelectButtonContext } from "primevue/selectbutton";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue SelectButton props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwSelectButtonProps
  extends /* @vue-ignore */ Omit<SelectButtonProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwSelectButtonPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const selectButtonSections = [
  "root",
] as const;

export type KwSelectButtonSection = (typeof selectButtonSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwSelectButtonContext = PTContext<SelectButtonProps, SelectButtonContext>;

export type KwSelectButtonPassThrough = PassThrough<KwSelectButtonSection, KwSelectButtonContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    selectButton?: KwSelectButtonPassThrough;
  }
}
