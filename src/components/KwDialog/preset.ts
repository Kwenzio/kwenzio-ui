import type { KwDialogPassThrough } from "./types";

// the KwDialog classes. KwConfirmDialog uses them too: it is a Dialog inside
export const dialogClasses = {
  mask: "data-[p~=modal]:bg-kw-backdrop",
  root: [
    "m-kw-4 box-border max-h-[90%] max-w-[calc(100%-2*var(--spacing-kw-4))]",
    "rounded-kw-lg border border-kw-border bg-kw-bg font-kw-body text-kw-body text-kw-fg shadow-kw-lg",
    // a maximized dialog fills the screen
    "data-[p~=maximized]:m-0 data-[p~=maximized]:size-full data-[p~=maximized]:max-h-full data-[p~=maximized]:max-w-full data-[p~=maximized]:rounded-none",
  ].join(" "),
  header: "flex shrink-0 items-center justify-between gap-kw-2 p-kw-5 pb-kw-3",
  title: "font-kw-display text-kw-h3 font-semibold",
  // the svg icons of the header buttons: the Lucide icons, and PrimeVue's icon in KwConfirmDialog
  headerActions: "flex items-center gap-kw-1 [&_svg]:size-[1.125em]",
  content: "overflow-y-auto px-kw-5 pb-kw-5",
  footer: "flex shrink-0 justify-end gap-kw-2 px-kw-5 pb-kw-5",
};

// the default KwDialog styles. PrimeVue gives the mask its layout (fixed,
// full screen, flex) and the root `display: flex; flex-direction: column`
export const dialogPreset: KwDialogPassThrough = {
  mask: { class: dialogClasses.mask },
  root: { class: dialogClasses.root },
  header: { class: dialogClasses.header },
  title: { class: dialogClasses.title },
  headerActions: { class: dialogClasses.headerActions },
  content: { class: dialogClasses.content },
  footer: { class: dialogClasses.footer },
};
