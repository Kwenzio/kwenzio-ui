import type { CardProps } from "primevue/card";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Card props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwCardProps
  extends /* @vue-ignore */ Omit<CardProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwCardPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const cardSections = [
  "root",
  "header",
  "body",
  "caption",
  "title",
  "subtitle",
  "content",
  "footer",
] as const;

export type KwCardSection = (typeof cardSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwCardContext = PTContext<CardProps>;

export type KwCardPassThrough = PassThrough<KwCardSection, KwCardContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    card?: KwCardPassThrough;
  }
}
