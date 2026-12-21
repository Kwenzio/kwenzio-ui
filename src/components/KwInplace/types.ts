import type { InplaceProps, InplaceState } from "primevue/inplace";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Inplace props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInplaceProps
  extends /* @vue-ignore */ Omit<InplaceProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInplacePassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inplaceSections = ["root", "display", "content"] as const;

export type KwInplaceSection = (typeof inplaceSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, and `d_active` (true when open) */
export type KwInplaceContext = PTContext<InplaceProps, InplaceState>;

export type KwInplacePassThrough = PassThrough<KwInplaceSection, KwInplaceContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inplace?: KwInplacePassThrough;
  }
}
