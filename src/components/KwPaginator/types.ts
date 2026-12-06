import type { PaginatorContext, PaginatorProps, PaginatorState } from "primevue/paginator";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Paginator props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwPaginatorProps
  extends /* @vue-ignore */ Omit<PaginatorProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwPaginatorPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const paginatorSections = [
  "paginatorContainer",
  "root",
  "content",
  "contentStart",
  "first",
  "firstIcon",
  "prev",
  "prevIcon",
  "next",
  "nextIcon",
  "last",
  "lastIcon",
  "pages",
  "page",
  "current",
  "contentEnd",
] as const;

export type KwPaginatorSection = (typeof paginatorSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, its state and the item context */
export type KwPaginatorContext = PTContext<PaginatorProps, PaginatorState & Partial<PaginatorContext>>;

export type KwPaginatorPassThrough = PassThrough<KwPaginatorSection, KwPaginatorContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    paginator?: KwPaginatorPassThrough;
  }
}
