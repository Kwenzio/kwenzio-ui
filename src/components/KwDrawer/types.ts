import type { VNode } from "vue";
import type { DrawerProps, DrawerSlots, DrawerState } from "primevue/drawer";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Drawer props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwDrawerProps
  extends /* @vue-ignore */ Omit<DrawerProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwDrawerPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const drawerSections = [
  "root",
  "mask",
  "header",
  "title",
  "content",
  "footer",
] as const;

export type KwDrawerSection = (typeof drawerSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwDrawerContext = PTContext<DrawerProps, DrawerState>;

export type KwDrawerPassThrough = PassThrough<KwDrawerSection, KwDrawerContext>;

/** the Drawer slots. KwDrawer gives Lucide's `X` icon by default */
export interface KwDrawerSlots extends Omit<DrawerSlots, "closeicon"> {
  /** custom close icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  closeicon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    drawer?: KwDrawerPassThrough;
  }
}
