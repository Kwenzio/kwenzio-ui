import type { SkeletonProps } from "primevue/skeleton";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Skeleton props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwSkeletonProps
  extends /* @vue-ignore */ Omit<SkeletonProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwSkeletonPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const skeletonSections = [
  "root",
] as const;

export type KwSkeletonSection = (typeof skeletonSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwSkeletonContext = PTContext<SkeletonProps>;

export type KwSkeletonPassThrough = PassThrough<KwSkeletonSection, KwSkeletonContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    skeleton?: KwSkeletonPassThrough;
  }
}
