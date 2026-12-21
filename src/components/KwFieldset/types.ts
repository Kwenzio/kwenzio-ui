import type { VNode } from "vue";
import type { FieldsetProps, FieldsetSlots, FieldsetState } from "primevue/fieldset";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Fieldset props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwFieldsetProps
  extends /* @vue-ignore */ Omit<FieldsetProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwFieldsetPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const fieldsetSections = [
  "root",
  "legend",
  "legendLabel",
  "toggleButton",
  "toggleIcon",
  "contentContainer",
  "contentWrapper",
  "content",
] as const;

export type KwFieldsetSection = (typeof fieldsetSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwFieldsetContext = PTContext<FieldsetProps, FieldsetState>;

export type KwFieldsetPassThrough = PassThrough<KwFieldsetSection, KwFieldsetContext>;

/** the Fieldset slots. KwFieldset gives Lucide's `Plus` and `Minus` toggle icons by default */
export interface KwFieldsetSlots extends Omit<FieldsetSlots, "toggleicon" | "togglericon"> {
  /** custom toggle icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  toggleicon(scope: { collapsed: boolean } & PTAttrs): VNode[];
  /** @deprecated since PrimeVue 4.0. Use `toggleicon` */
  togglericon(scope: { collapsed: boolean } & PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    fieldset?: KwFieldsetPassThrough;
  }
}
