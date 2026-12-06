import type { FloatLabelProps } from "primevue/floatlabel";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue FloatLabel props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwFloatLabelProps
  extends /* @vue-ignore */ Omit<FloatLabelProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwFloatLabelPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const floatLabelSections = [
  "root",
] as const;

export type KwFloatLabelSection = (typeof floatLabelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwFloatLabelContext = PTContext<FloatLabelProps>;

export type KwFloatLabelPassThrough = PassThrough<KwFloatLabelSection, KwFloatLabelContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    floatLabel?: KwFloatLabelPassThrough;
  }
}
