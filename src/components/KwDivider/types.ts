import type { DividerProps } from "primevue/divider";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Divider props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwDividerProps
  extends /* @vue-ignore */ Omit<DividerProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwDividerPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const dividerSections = [
  "root",
  "content",
] as const;

export type KwDividerSection = (typeof dividerSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwDividerContext = PTContext<DividerProps>;

export type KwDividerPassThrough = PassThrough<KwDividerSection, KwDividerContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    divider?: KwDividerPassThrough;
  }
}
