import type { VNode } from "vue";
import type { CheckboxProps, CheckboxContext } from "primevue/checkbox";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Checkbox props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwCheckboxProps
  extends /* @vue-ignore */ Omit<CheckboxProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwCheckboxPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const checkboxSections = [
  "root",
  "input",
  "box",
  "icon",
] as const;

export type KwCheckboxSection = (typeof checkboxSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwCheckboxContext = PTContext<CheckboxProps, CheckboxContext>;

export type KwCheckboxPassThrough = PassThrough<KwCheckboxSection, KwCheckboxContext>;

/** the Checkbox slot. KwCheckbox gives Lucide's `Check` and `Minus` icons by default */
export interface KwCheckboxSlots {
  /** custom icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  icon(scope: { checked: boolean; indeterminate?: boolean } & PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    checkbox?: KwCheckboxPassThrough;
  }
}
