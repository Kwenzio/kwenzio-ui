import type { MessageProps, MessageState } from "primevue/message";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Message props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwMessageProps
  extends /* @vue-ignore */ Omit<MessageProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwMessagePassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const messageSections = [
  "root",
  "contentWrapper",
  "content",
  "icon",
  "text",
  "closeButton",
  "closeIcon",
] as const;

export type KwMessageSection = (typeof messageSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwMessageContext = PTContext<MessageProps, MessageState>;

export type KwMessagePassThrough = PassThrough<KwMessageSection, KwMessageContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    message?: KwMessagePassThrough;
  }
}
