import type { VNode } from "vue";
import type { MultiSelectProps, MultiSelectSlots, MultiSelectState } from "primevue/multiselect";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue MultiSelect props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwMultiSelectProps
  extends /* @vue-ignore */ Omit<MultiSelectProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwMultiSelectPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const multiSelectSections = [
  "root",
  "labelContainer",
  "label",
  "clearIcon",
  "chipItem",
  "dropdown",
  "loadingIcon",
  "dropdownIcon",
  "overlay",
  "header",
  "filterIcon",
  "listContainer",
  "list",
  "optionGroup",
  "option",
  "optionLabel",
  "emptyMessage",
] as const;

export type KwMultiSelectSection = (typeof multiSelectSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwMultiSelectContext = PTContext<MultiSelectProps, MultiSelectState>;

export type KwMultiSelectPassThrough = PassThrough<KwMultiSelectSection, KwMultiSelectContext>;

/** the MultiSelect slots. KwMultiSelect gives Lucide icons by default */
export interface KwMultiSelectSlots
  extends Omit<MultiSelectSlots, "clearicon" | "dropdownicon" | "loadingicon" | "filtericon"> {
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
    multiSelect?: KwMultiSelectPassThrough;
  }
}
