import type { VNode } from "vue";
import type { AvatarProps, AvatarSlots } from "primevue/avatar";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Avatar props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAvatarProps
  extends /* @vue-ignore */ Omit<AvatarProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwAvatarPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const avatarSections = [
  "root",
  "label",
  "icon",
  "image",
] as const;

export type KwAvatarSection = (typeof avatarSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwAvatarContext = PTContext<AvatarProps>;

export type KwAvatarPassThrough = PassThrough<KwAvatarSection, KwAvatarContext>;

/**
 * PrimeVue's Avatar slots. PrimeVue renders the `icon` slot as a component and
 * gives it the icon's classes and `pt` attributes. Bind them to your icon
 */
export interface KwAvatarSlots extends Omit<AvatarSlots, "icon"> {
  /** custom icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  icon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    avatar?: KwAvatarPassThrough;
  }
}
