import type { InputOtpProps, InputOtpState } from "primevue/inputotp";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue InputOtp props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInputOtpProps
  extends /* @vue-ignore */ Omit<InputOtpProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputOtpPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputOtpSections = [
  "root",
] as const;

export type KwInputOtpSection = (typeof inputOtpSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwInputOtpContext = PTContext<InputOtpProps, InputOtpState>;

export type KwInputOtpPassThrough = PassThrough<KwInputOtpSection, KwInputOtpContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inputOtp?: KwInputOtpPassThrough;
  }
}
