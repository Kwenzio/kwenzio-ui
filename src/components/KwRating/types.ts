import type { RatingContext, RatingProps, RatingState } from "primevue/rating";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Rating props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwRatingProps extends /* @vue-ignore */ Omit<RatingProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwRatingPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const ratingSections = [
  "root",
  "option",
  "onIcon",
  "offIcon",
  "hiddenOptionInputContainer",
  "hiddenOptionInput",
] as const;

export type KwRatingSection = (typeof ratingSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, its state, and the option state (active, focused) */
export type KwRatingContext = PTContext<RatingProps, RatingState & Partial<RatingContext>>;

export type KwRatingPassThrough = PassThrough<KwRatingSection, KwRatingContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    rating?: KwRatingPassThrough;
  }
}
