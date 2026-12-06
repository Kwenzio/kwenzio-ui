import type { KwDrawerPassThrough } from "./types";

// the default KwDrawer styles. PrimeVue gives the mask its layout and puts
// the position in `data-p`: left, right, top, bottom or full-screen
export const drawerPreset: KwDrawerPassThrough = {
  mask: { class: "data-[p~=modal]:bg-kw-backdrop" },
  root: {
    class: [
      "box-border flex flex-col border-kw-border bg-kw-bg font-kw-body text-kw-body text-kw-fg shadow-kw-lg",
      "data-[p~=left]:h-full data-[p~=left]:w-80 data-[p~=left]:max-w-full data-[p~=left]:border-e",
      "data-[p~=right]:h-full data-[p~=right]:w-80 data-[p~=right]:max-w-full data-[p~=right]:border-s",
      "data-[p~=top]:h-40 data-[p~=top]:w-full data-[p~=top]:border-b",
      "data-[p~=bottom]:h-40 data-[p~=bottom]:w-full data-[p~=bottom]:border-t",
      "data-[p~=full-screen]:size-full",
    ],
  },
  // the svg: the close icon
  header: { class: "flex shrink-0 items-center justify-between gap-kw-2 p-kw-5 [&_button_svg]:size-[1.125em]" },
  title: { class: "font-kw-display text-kw-h3 font-semibold" },
  content: { class: "grow overflow-y-auto px-kw-5 pb-kw-5" },
  footer: { class: "shrink-0 p-kw-5 pt-0" },
};
