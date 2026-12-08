import type { InputGroupProps } from "primevue/inputgroup";
import type { InputGroupAddonProps } from "primevue/inputgroupaddon";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue InputGroup props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwInputGroupProps
  extends /* @vue-ignore */ Omit<InputGroupProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputGroupPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputGroupSections = [
  "root",
] as const;

export type KwInputGroupSection = (typeof inputGroupSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwInputGroupContext = PTContext<InputGroupProps>;

export type KwInputGroupPassThrough = PassThrough<KwInputGroupSection, KwInputGroupContext>;

/**
 * All PrimeVue InputGroupAddon props, except its styling props: `pt` is the
 * Kwenzio `pt`, and the wrapper is always unstyled.
 */
export interface KwInputGroupAddonProps
  extends /* @vue-ignore */ Omit<InputGroupAddonProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwInputGroupAddonPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const inputGroupAddonSections = [
  "root",
] as const;

export type KwInputGroupAddonSection = (typeof inputGroupAddonSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwInputGroupAddonContext = PTContext<InputGroupAddonProps>;

export type KwInputGroupAddonPassThrough = PassThrough<KwInputGroupAddonSection, KwInputGroupAddonContext>;

// register the components in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    inputGroup?: KwInputGroupPassThrough;
    inputGroupAddon?: KwInputGroupAddonPassThrough;
  }
}
