import type { TimelineContext, TimelineProps } from "primevue/timeline";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Timeline props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTimelineProps
  extends /* @vue-ignore */ Omit<TimelineProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTimelinePassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const timelineSections = [
  "root",
  "event",
  "eventOpposite",
  "eventSeparator",
  "eventMarker",
  "eventConnector",
  "eventContent",
] as const;

export type KwTimelineSection = (typeof timelineSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props, and the event index and count */
export type KwTimelineContext = PTContext<TimelineProps, Partial<TimelineContext>>;

export type KwTimelinePassThrough = PassThrough<KwTimelineSection, KwTimelineContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    timeline?: KwTimelinePassThrough;
  }
}
