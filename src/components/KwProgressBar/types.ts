import type { ProgressBarProps } from "primevue/progressbar";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue ProgressBar props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwProgressBarProps
  extends /* @vue-ignore */ Omit<ProgressBarProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwProgressBarPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const progressBarSections = [
  "root",
  "value",
  "label",
] as const;

export type KwProgressBarSection = (typeof progressBarSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwProgressBarContext = PTContext<ProgressBarProps>;

export type KwProgressBarPassThrough = PassThrough<KwProgressBarSection, KwProgressBarContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    progressBar?: KwProgressBarPassThrough;
  }
}
