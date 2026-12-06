import type { TieredMenuContext, TieredMenuProps, TieredMenuState } from "primevue/tieredmenu";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue TieredMenu props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTieredMenuProps
  extends /* @vue-ignore */ Omit<TieredMenuProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTieredMenuPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tieredMenuSections = [
  "root",
  "rootList",
  "item",
  "itemContent",
  "itemLink",
  "itemIcon",
  "itemLabel",
  "submenuIcon",
  "separator",
  "submenu",
  "start",
  "end",
] as const;

export type KwTieredMenuSection = (typeof tieredMenuSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, its state and the item context */
export type KwTieredMenuContext = PTContext<TieredMenuProps, TieredMenuState & Partial<TieredMenuContext>>;

export type KwTieredMenuPassThrough = PassThrough<KwTieredMenuSection, KwTieredMenuContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    tieredMenu?: KwTieredMenuPassThrough;
  }
}
