import type { VNode } from "vue";
import type { ToastMessageOptions, ToastProps, ToastSlots, ToastState } from "primevue/toast";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Toast props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwToastProps
  extends /* @vue-ignore */ Omit<ToastProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwToastPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const toastSections = [
  "root",
  "message",
  "messageContent",
  "messageIcon",
  "messageText",
  "summary",
  "detail",
  "buttonContainer",
  "closeButton",
  "closeIcon",
] as const;

export type KwToastSection = (typeof toastSections)[number];

/**
 * context for function-form `pt`: PrimeVue's resolved props and its state.
 * The sections of one message also get that message in `props.message`
 */
export type KwToastContext = PTContext<ToastProps & { message?: ToastMessageOptions }, ToastState>;

export type KwToastPassThrough = PassThrough<KwToastSection, KwToastContext>;

/** the Toast slots. KwToast gives Lucide icons for the severities and the close button */
export interface KwToastSlots extends Omit<ToastSlots, "icon" | "messageicon" | "closeicon"> {
  /** custom icon of a message. Bind the scope to get the styles: `<svg v-bind="scope">` */
  messageicon(scope: PTAttrs): VNode[];
  /** @deprecated PrimeVue's old name of `messageicon` */
  icon(scope: PTAttrs): VNode[];
  /** custom close icon. Bind the scope to get the styles */
  closeicon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    toast?: KwToastPassThrough;
  }
}
