import type { IftaLabelProps } from "primevue/iftalabel";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue IftaLabel props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwIftaLabelProps
  extends /* @vue-ignore */ Omit<IftaLabelProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwIftaLabelPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const iftaLabelSections = [
  "root",
] as const;

export type KwIftaLabelSection = (typeof iftaLabelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwIftaLabelContext = PTContext<IftaLabelProps>;

export type KwIftaLabelPassThrough = PassThrough<KwIftaLabelSection, KwIftaLabelContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    iftaLabel?: KwIftaLabelPassThrough;
  }
}
