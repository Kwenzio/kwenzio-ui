import type { VNode } from "vue";
import type { PanelProps, PanelSlots, PanelState } from "primevue/panel";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Panel props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwPanelProps
  extends /* @vue-ignore */ Omit<PanelProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwPanelPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const panelSections = [
  "root",
  "header",
  "title",
  "headerActions",
  "contentContainer",
  "contentWrapper",
  "content",
  "footer",
] as const;

export type KwPanelSection = (typeof panelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwPanelContext = PTContext<PanelProps, PanelState>;

export type KwPanelPassThrough = PassThrough<KwPanelSection, KwPanelContext>;

/** the Panel slots. KwPanel gives Lucide's `Plus` and `Minus` toggle icons by default */
export interface KwPanelSlots extends Omit<PanelSlots, "toggleicon" | "togglericon"> {
  /** custom toggle icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  toggleicon(scope: { collapsed: boolean } & PTAttrs): VNode[];
  /** @deprecated since PrimeVue 4.0. Use `toggleicon` */
  togglericon(scope: { collapsed: boolean } & PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    panel?: KwPanelPassThrough;
  }
}
