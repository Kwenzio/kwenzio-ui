import type { InputIconProps } from "primevue/inputicon";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue InputIcon props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInputIconProps
  extends /* @vue-ignore */ Omit<InputIconProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputIconPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputIconSections = [
  "root",
] as const;

export type KwInputIconSection = (typeof inputIconSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwInputIconContext = PTContext<InputIconProps>;

export type KwInputIconPassThrough = PassThrough<KwInputIconSection, KwInputIconContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inputIcon?: KwInputIconPassThrough;
  }
}
