import type { SliderProps } from "primevue/slider";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Slider props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwSliderProps extends /* @vue-ignore */ Omit<SliderProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwSliderPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const sliderSections = [
  "root",
  "range",
  "handle",
  "startHandler",
  "endHandler",
] as const;

export type KwSliderSection = (typeof sliderSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwSliderContext = PTContext<SliderProps>;

export type KwSliderPassThrough = PassThrough<KwSliderSection, KwSliderContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    slider?: KwSliderPassThrough;
  }
}
