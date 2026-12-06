import type { MenuContext, MenuProps, MenuState } from "primevue/menu";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Menu props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwMenuProps
  extends /* @vue-ignore */ Omit<MenuProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwMenuPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const menuSections = [
  "root",
  "list",
  "submenuLabel",
  "item",
  "itemContent",
  "itemLink",
  "itemIcon",
  "itemLabel",
  "separator",
  "start",
  "end",
] as const;

export type KwMenuSection = (typeof menuSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, its state and the item context */
export type KwMenuContext = PTContext<MenuProps, MenuState & Partial<MenuContext>>;

export type KwMenuPassThrough = PassThrough<KwMenuSection, KwMenuContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    menu?: KwMenuPassThrough;
  }
}
