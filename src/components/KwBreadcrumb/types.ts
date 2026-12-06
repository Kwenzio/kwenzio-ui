import type { BreadcrumbContext, BreadcrumbProps, BreadcrumbSlots } from "primevue/breadcrumb";
import type { VNode } from "vue";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Breadcrumb props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwBreadcrumbProps
  extends /* @vue-ignore */ Omit<BreadcrumbProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwBreadcrumbPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const breadcrumbSections = [
  "root",
  "list",
  "item",
  "itemLink",
  "itemIcon",
  "itemLabel",
  "separator",
  "separatorIcon",
] as const;

export type KwBreadcrumbSection = (typeof breadcrumbSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, and the item and its index */
export type KwBreadcrumbContext = PTContext<BreadcrumbProps, Partial<BreadcrumbContext>>;

export type KwBreadcrumbPassThrough = PassThrough<KwBreadcrumbSection, KwBreadcrumbContext>;

export interface KwBreadcrumbSlots extends Omit<BreadcrumbSlots, "separator"> {
  /** custom separator. Bind the scope to get the styles: `<svg v-bind="scope">` */
  separator(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    breadcrumb?: KwBreadcrumbPassThrough;
  }
}
