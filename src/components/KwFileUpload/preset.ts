import type { KwFileUploadPassThrough } from "./types";

// the default KwFileUpload styles. `advanced` mode (the default) is a box with a
// header and a drop zone. `basic` mode is only the choose button. The buttons,
// the badge, the progress bar and the messages have their own Kwenzio styles
export const fileUploadPreset: KwFileUploadPassThrough = {
  root: ({ props }) => ({
    class:
      props.mode === "basic"
        ? "flex flex-col items-start gap-kw-2 font-kw-body text-kw-body text-kw-fg"
        : "box-border flex flex-col rounded-kw-md border border-kw-border bg-kw-bg font-kw-body text-kw-body text-kw-fg",
  }),
  // the button icons: Lucide draws them at 24px
  header: { class: "flex flex-wrap items-center gap-kw-2 border-b border-kw-border p-kw-3 [&_svg]:size-[1.125em]" },
  // the drop zone. PrimeVue sets data-p-highlight="true" while a file is dragged over it
  content: {
    class: [
      "m-kw-2 flex flex-col gap-kw-3 rounded-kw-md border-2 border-dashed border-transparent p-kw-2 transition-colors",
      "data-[p-highlight=true]:border-kw-primary data-[p-highlight=true]:bg-kw-surface",
    ],
  },
  file: { class: "mb-kw-2 flex items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-2 last:mb-0" },
  // only images have a preview: hide the <img> of other files
  fileThumbnail: { class: "shrink-0 rounded-kw-sm object-cover not-[[src]]:hidden" },
  fileInfo: { class: "flex min-w-0 flex-1 flex-col gap-kw-1" },
  fileName: { class: "truncate font-semibold" },
  fileSize: { class: "text-kw-body-sm text-kw-fg-muted" },
  fileActions: { class: "flex shrink-0 items-center [&_svg]:size-[1.125em]" },
  empty: { class: "py-kw-4 text-center text-kw-fg-muted" },
  basicContent: { class: "flex flex-wrap items-center gap-kw-2 [&_svg]:size-[1.125em]" },
};
