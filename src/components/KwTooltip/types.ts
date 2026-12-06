import type { TooltipContext, TooltipOptions } from "primevue/tooltip";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Tooltip options, except its styling options: `pt` is the
 * Kwenzio `pt`, and the tooltip is always unstyled (`dt` works only in styled mode).
 */
export interface KwTooltipOptions extends Omit<TooltipOptions, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTooltipPassThrough;
}

/** the value of `v-kw-tooltip`: the text, or the options */
export type KwTooltipValue = string | KwTooltipOptions | undefined;

/** elements `pt` can style. The names are PrimeVue's */
export const tooltipSections = ["root", "arrow", "text"] as const;

export type KwTooltipSection = (typeof tooltipSections)[number];

/** context for function-form `pt`: the options without `pt`, and the position modifiers */
export type KwTooltipContext = PTContext<Omit<KwTooltipOptions, "pt">, TooltipContext>;

export type KwTooltipPassThrough = PassThrough<KwTooltipSection, KwTooltipContext>;

// register the directive in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    tooltip?: KwTooltipPassThrough;
  }
}
