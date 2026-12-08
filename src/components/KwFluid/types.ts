import type { FluidProps } from "primevue/fluid";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Fluid props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwFluidProps extends /* @vue-ignore */ Omit<FluidProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwFluidPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const fluidSections = [
  "root",
] as const;

export type KwFluidSection = (typeof fluidSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwFluidContext = PTContext<FluidProps>;

export type KwFluidPassThrough = PassThrough<KwFluidSection, KwFluidContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    fluid?: KwFluidPassThrough;
  }
}
