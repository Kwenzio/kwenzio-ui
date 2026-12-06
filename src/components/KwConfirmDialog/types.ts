import type { ConfirmDialogProps, ConfirmDialogState } from "primevue/confirmdialog";
import type { DialogProps, DialogState } from "primevue/dialog";
import type { PassThrough, PTContext } from "../../utils/pt";

/**
 * All PrimeVue ConfirmDialog props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwConfirmDialogProps
  extends /* @vue-ignore */ Omit<ConfirmDialogProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwConfirmDialogPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const confirmDialogSections = [
  "root",
  "mask",
  "header",
  "title",
  "headerActions",
  "content",
  "icon",
  "message",
  "footer",
] as const;

export type KwConfirmDialogSection = (typeof confirmDialogSections)[number];

/**
 * context for function-form `pt`. PrimeVue renders a Dialog inside: the
 * Dialog sections (root, mask, header, title, headerActions, content, footer)
 * get the Dialog's props and state. The icon and message get ConfirmDialog's
 */
export type KwConfirmDialogContext = PTContext<ConfirmDialogProps | DialogProps, ConfirmDialogState | DialogState>;

export type KwConfirmDialogPassThrough = PassThrough<KwConfirmDialogSection, KwConfirmDialogContext>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    confirmDialog?: KwConfirmDialogPassThrough;
  }
}
