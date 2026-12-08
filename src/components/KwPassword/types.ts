import type { PasswordProps, PasswordState } from "primevue/password";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * PrimeVue's Password props include the <input> attributes. Vue types
 * `autocomplete` as a very large union, and TypeScript then cannot use the
 * props (TS2590). So it is a string, as in KwInputText
 */
type PasswordAttrs = Omit<PasswordProps, "pt" | "ptOptions" | "unstyled" | "dt" | "autocomplete"> & {
  /** the HTML autocomplete hint, for example "current-password" or "new-password" */
  autocomplete?: string;
};

/**
 * All PrimeVue Password props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwPasswordProps extends /* @vue-ignore */ PasswordAttrs {
  /** local Pass Through options. They add to the global options */
  pt?: KwPasswordPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's, also `hiddenAccesible` */
export const passwordSections = [
  "root",
  "maskIcon",
  "unmaskIcon",
  "clearIcon",
  "overlay",
  "content",
  "meter",
  "meterLabel",
  "meterText",
  "hiddenAccesible",
] as const;

export type KwPasswordSection = (typeof passwordSections)[number];

/**
 * The props in the `pt` context: PrimeVue's props, with `autocomplete` as a string
 */
export type KwPasswordContextProps = PasswordAttrs;

/** context for function-form `pt`: PrimeVue's resolved props and its state (unmasked, meter, ...) */
export type KwPasswordContext = PTContext<KwPasswordContextProps, PasswordState>;

export type KwPasswordPassThrough = PassThrough<KwPasswordSection, KwPasswordContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    password?: KwPasswordPassThrough;
  }
}
