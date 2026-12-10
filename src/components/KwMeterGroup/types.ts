import type { MeterGroupContext, MeterGroupProps } from "primevue/metergroup";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue MeterGroup props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwMeterGroupProps
  extends /* @vue-ignore */ Omit<MeterGroupProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwMeterGroupPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const meterGroupSections = [
  "root",
  "meters",
  "meter",
  "labelList",
  "label",
  "labelIcon",
  "labelMarker",
  "labelText",
] as const;

export type KwMeterGroupSection = (typeof meterGroupSections)[number];

/**
 * context for function-form `pt`: PrimeVue's resolved props. For `meter`, the
 * state has the item and its index. The label sections get only
 * `value`, `labelPosition` and `labelOrientation` in `props`
 */
export type KwMeterGroupContext = PTContext<MeterGroupProps, Partial<MeterGroupContext>>;

export type KwMeterGroupPassThrough = PassThrough<KwMeterGroupSection, KwMeterGroupContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    meterGroup?: KwMeterGroupPassThrough;
  }
}
