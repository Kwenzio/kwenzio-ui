import { dialogClasses } from "../KwDialog/preset";
import type { KwConfirmDialogPassThrough } from "./types";

// the default KwConfirmDialog styles. PrimeVue renders a Dialog, so the
// dialog parts get the KwDialog look. The content holds the icon and message
export const confirmDialogPreset: KwConfirmDialogPassThrough = {
  mask: { class: dialogClasses.mask },
  root: { class: [dialogClasses.root, "w-md"] },
  header: { class: dialogClasses.header },
  title: { class: dialogClasses.title },
  headerActions: { class: dialogClasses.headerActions },
  content: { class: "flex items-start gap-kw-3 overflow-y-auto px-kw-5 pb-kw-5" },
  icon: { class: "size-6 shrink-0 text-kw-fg-muted" },
  message: { class: "m-0" },
  footer: { class: dialogClasses.footer },
};
