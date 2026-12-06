import type { VNode } from "vue";
import type { TagProps, TagSlots } from "primevue/tag";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Tag props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTagProps
  extends /* @vue-ignore */ Omit<TagProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTagPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tagSections = [
  "root",
  "icon",
  "label",
] as const;

export type KwTagSection = (typeof tagSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwTagContext = PTContext<TagProps>;

export type KwTagPassThrough = PassThrough<KwTagSection, KwTagContext>;

/**
 * PrimeVue's Tag slots. PrimeVue renders the `icon` slot as a component and
 * gives it the icon's classes and `pt` attributes. Bind them to your icon
 */
export interface KwTagSlots extends Omit<TagSlots, "icon"> {
  /** custom icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  icon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    tag?: KwTagPassThrough;
  }
}
