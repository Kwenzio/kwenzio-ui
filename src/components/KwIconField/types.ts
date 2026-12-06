import type { IconFieldProps } from "primevue/iconfield";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue IconField props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwIconFieldProps
  extends /* @vue-ignore */ Omit<IconFieldProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwIconFieldPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const iconFieldSections = [
  "root",
] as const;

export type KwIconFieldSection = (typeof iconFieldSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwIconFieldContext = PTContext<IconFieldProps>;

export type KwIconFieldPassThrough = PassThrough<KwIconFieldSection, KwIconFieldContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    iconField?: KwIconFieldPassThrough;
  }
}
