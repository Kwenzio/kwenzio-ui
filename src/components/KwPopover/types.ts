import type { PopoverProps, PopoverState } from "primevue/popover";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Popover props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwPopoverProps
  extends /* @vue-ignore */ Omit<PopoverProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwPopoverPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const popoverSections = [
  "root",
  "content",
] as const;

export type KwPopoverSection = (typeof popoverSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwPopoverContext = PTContext<PopoverProps, PopoverState>;

export type KwPopoverPassThrough = PassThrough<KwPopoverSection, KwPopoverContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    popover?: KwPopoverPassThrough;
  }
}
