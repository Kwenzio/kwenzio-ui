import type { BadgeProps } from "primevue/badge";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Badge props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwBadgeProps
  extends /* @vue-ignore */ Omit<BadgeProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwBadgePassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const badgeSections = [
  "root",
] as const;

export type KwBadgeSection = (typeof badgeSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwBadgeContext = PTContext<BadgeProps>;

export type KwBadgePassThrough = PassThrough<KwBadgeSection, KwBadgeContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    badge?: KwBadgePassThrough;
  }
}
