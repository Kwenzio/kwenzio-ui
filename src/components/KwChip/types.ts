import type { VNode } from "vue";
import type { ChipProps, ChipSlots, ChipState } from "primevue/chip";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Chip props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwChipProps
  extends /* @vue-ignore */ Omit<ChipProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwChipPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const chipSections = [
  "root",
  "image",
  "icon",
  "label",
  "removeIcon",
] as const;

export type KwChipSection = (typeof chipSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwChipContext = PTContext<ChipProps, ChipState>;

export type KwChipPassThrough = PassThrough<KwChipSection, KwChipContext>;

/**
 * PrimeVue's Chip slots. PrimeVue renders the `icon` slot as a component and
 * gives it the icon's classes and `pt` attributes. Bind them to your icon
 */
export interface KwChipSlots extends Omit<ChipSlots, "icon"> {
  /** custom icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  icon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    chip?: KwChipPassThrough;
  }
}
