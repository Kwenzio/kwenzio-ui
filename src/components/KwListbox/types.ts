import type { VNode } from "vue";
import type { ListboxProps, ListboxSlots, ListboxState } from "primevue/listbox";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Listbox props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwListboxProps
  extends /* @vue-ignore */ Omit<ListboxProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwListboxPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const listboxSections = [
  "root",
  "header",
  "filterIcon",
  "listContainer",
  "list",
  "optionGroup",
  "option",
  "optionCheckIcon",
  "optionBlankIcon",
  "emptyMessage",
] as const;

export type KwListboxSection = (typeof listboxSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwListboxContext = PTContext<ListboxProps, ListboxState>;

export type KwListboxPassThrough = PassThrough<KwListboxSection, KwListboxContext>;

/** the Listbox slots. KwListbox gives a Lucide filter icon by default */
export interface KwListboxSlots extends Omit<ListboxSlots, "filtericon"> {
  /** custom filter icon. Bind the scope to get the styles */
  filtericon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    listbox?: KwListboxPassThrough;
  }
}
