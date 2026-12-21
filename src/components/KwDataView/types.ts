import type { DataViewProps, DataViewState } from "primevue/dataview";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue DataView props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwDataViewProps
  extends /* @vue-ignore */ Omit<DataViewProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwDataViewPassThrough;
}

/**
 * elements `pt` can style. The names are PrimeVue's. The paginator gets the
 * KwPaginator styles: style it with the global `paginator` key
 */
export const dataViewSections = ["root", "header", "content", "emptyMessage", "footer"] as const;

export type KwDataViewSection = (typeof dataViewSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, and the first item and rows of the page */
export type KwDataViewContext = PTContext<DataViewProps, DataViewState>;

export type KwDataViewPassThrough = PassThrough<KwDataViewSection, KwDataViewContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    dataView?: KwDataViewPassThrough;
  }
}
