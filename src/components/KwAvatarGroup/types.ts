import type { AvatarGroupProps } from "primevue/avatargroup";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue AvatarGroup props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAvatarGroupProps
  extends /* @vue-ignore */ Omit<AvatarGroupProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwAvatarGroupPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const avatarGroupSections = [
  "root",
] as const;

export type KwAvatarGroupSection = (typeof avatarGroupSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwAvatarGroupContext = PTContext<AvatarGroupProps>;

export type KwAvatarGroupPassThrough = PassThrough<KwAvatarGroupSection, KwAvatarGroupContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    avatarGroup?: KwAvatarGroupPassThrough;
  }
}
