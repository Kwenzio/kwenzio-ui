import type { VNode } from "vue";
import type { SelectProps, SelectSlots, SelectState } from "primevue/select";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Select props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwSelectProps
  extends /* @vue-ignore */ Omit<SelectProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwSelectPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const selectSections = [
  "root",
  "label",
  "clearIcon",
  "dropdown",
  "dropdownIcon",
  "loadingIcon",
  "overlay",
  "header",
  "filterIcon",
  "listContainer",
  "list",
  "optionGroup",
  "optionGroupLabel",
  "option",
  "optionLabel",
  "optionCheckIcon",
  "optionBlankIcon",
  "emptyMessage",
] as const;

export type KwSelectSection = (typeof selectSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwSelectContext = PTContext<SelectProps, SelectState>;

export type KwSelectPassThrough = PassThrough<KwSelectSection, KwSelectContext>;

/** the Select slots. KwSelect gives Lucide icons by default */
export interface KwSelectSlots extends Omit<SelectSlots, "clearicon" | "dropdownicon" | "loadingicon" | "filtericon"> {
  /** custom clear icon. Bind the scope to get the styles. Call `clearCallback` on click */
  clearicon(scope: { clearCallback: (event: Event) => void } & PTAttrs): VNode[];
  /** custom dropdown icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  dropdownicon(scope: PTAttrs): VNode[];
  /** custom loading icon. Bind the scope to get the styles */
  loadingicon(scope: PTAttrs): VNode[];
  /** custom filter icon. Bind the scope to get the styles */
  filtericon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    select?: KwSelectPassThrough;
  }
}
