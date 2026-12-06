import type { VNode } from "vue";
import type { AutoCompleteProps, AutoCompleteSlots, AutoCompleteState } from "primevue/autocomplete";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue AutoComplete props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAutoCompleteProps
  extends /* @vue-ignore */ Omit<AutoCompleteProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwAutoCompletePassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const autoCompleteSections = [
  "root",
  "inputMultiple",
  "chipItem",
  "input",
  "inputChip",
  "loader",
  "clearIcon",
  "dropdown",
  "dropdownIcon",
  "overlay",
  "listContainer",
  "list",
  "optionGroup",
  "option",
  "emptyMessage",
] as const;

export type KwAutoCompleteSection = (typeof autoCompleteSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwAutoCompleteContext = PTContext<AutoCompleteProps, AutoCompleteState>;

export type KwAutoCompletePassThrough = PassThrough<KwAutoCompleteSection, KwAutoCompleteContext>;

/** the AutoComplete slots. KwAutoComplete gives Lucide icons by default */
export interface KwAutoCompleteSlots extends Omit<AutoCompleteSlots, "clearicon" | "dropdownicon" | "loadingicon"> {
  /** custom clear icon. Bind the scope to get the styles. Call `clearCallback` on click */
  clearicon(scope: { clearCallback: (event: Event) => void } & PTAttrs): VNode[];
  /** custom dropdown icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  dropdownicon(scope: PTAttrs): VNode[];
  /** custom loading icon. Bind the scope to get the styles */
  loadingicon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    autoComplete?: KwAutoCompletePassThrough;
  }
}
