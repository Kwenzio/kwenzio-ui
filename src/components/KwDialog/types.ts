import type { VNode } from "vue";
import type { DialogProps, DialogSlots, DialogState } from "primevue/dialog";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Dialog props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwDialogProps
  extends /* @vue-ignore */ Omit<DialogProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwDialogPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const dialogSections = [
  "root",
  "mask",
  "header",
  "title",
  "headerActions",
  "content",
  "footer",
] as const;

export type KwDialogSection = (typeof dialogSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwDialogContext = PTContext<DialogProps, DialogState>;

export type KwDialogPassThrough = PassThrough<KwDialogSection, KwDialogContext>;

/** the Dialog slots. KwDialog gives Lucide's `X`, `Maximize2` and `Minimize2` icons by default */
export interface KwDialogSlots extends Omit<DialogSlots, "closeicon" | "maximizeicon"> {
  /** custom close icon. Bind the scope to get the styles: `<svg v-bind="scope">` */
  closeicon(scope: PTAttrs): VNode[];
  /** custom maximize icon. Bind the scope to get the styles */
  maximizeicon(scope: { maximized: boolean } & PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    dialog?: KwDialogPassThrough;
  }
}
