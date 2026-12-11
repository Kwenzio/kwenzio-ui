import type { SplitterContext, SplitterProps, SplitterState } from "primevue/splitter";
import type { SplitterPanelContext, SplitterPanelProps } from "primevue/splitterpanel";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Splitter props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwSplitterProps
  extends /* @vue-ignore */ Omit<SplitterProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwSplitterPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const splitterSections = ["root", "gutter", "gutterHandle"] as const;

export type KwSplitterSection = (typeof splitterSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, and the size of the last resized panel */
export type KwSplitterContext = PTContext<SplitterProps, Partial<SplitterState & SplitterContext>>;

export type KwSplitterPassThrough = PassThrough<KwSplitterSection, KwSplitterContext>;

/** The PrimeVue SplitterPanel props, except its styling props */
export interface KwSplitterPanelProps
  extends /* @vue-ignore */ Omit<SplitterPanelProps, "pt" | "ptOptions" | "unstyled" | "dt" | "size" | "minSize"> {
  /** size of the panel, in percent of the splitter. By default, the panels share the space */
  size?: number;
  /** smallest size of the panel, in percent */
  minSize?: number;
  /** local Pass Through options. They add to the global options */
  pt?: KwSplitterPanelPassThrough;
}

export const splitterPanelSections = ["root"] as const;

export type KwSplitterPanelSection = (typeof splitterPanelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props */
export type KwSplitterPanelContext = PTContext<SplitterPanelProps, Partial<SplitterPanelContext>>;

export type KwSplitterPanelPassThrough = PassThrough<KwSplitterPanelSection, KwSplitterPanelContext>;

// register the components in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    splitter?: KwSplitterPassThrough;
    splitterPanel?: KwSplitterPanelPassThrough;
  }
}
