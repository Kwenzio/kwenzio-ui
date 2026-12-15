import type { ToolbarProps } from "primevue/toolbar";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Toolbar props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwToolbarProps
  extends /* @vue-ignore */ Omit<ToolbarProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwToolbarPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const toolbarSections = ["root", "start", "center", "end"] as const;

export type KwToolbarSection = (typeof toolbarSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwToolbarContext = PTContext<ToolbarProps>;

export type KwToolbarPassThrough = PassThrough<KwToolbarSection, KwToolbarContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    toolbar?: KwToolbarPassThrough;
  }
}
