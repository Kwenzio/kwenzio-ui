import type { ProgressSpinnerProps } from "primevue/progressspinner";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue ProgressSpinner props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwProgressSpinnerProps
  extends /* @vue-ignore */ Omit<ProgressSpinnerProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwProgressSpinnerPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const progressSpinnerSections = [
  "root",
  "spin",
  "circle",
] as const;

export type KwProgressSpinnerSection = (typeof progressSpinnerSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwProgressSpinnerContext = PTContext<ProgressSpinnerProps>;

export type KwProgressSpinnerPassThrough = PassThrough<KwProgressSpinnerSection, KwProgressSpinnerContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    progressSpinner?: KwProgressSpinnerPassThrough;
  }
}
