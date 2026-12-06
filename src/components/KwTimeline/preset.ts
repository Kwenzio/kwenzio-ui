import type { TimelineProps } from "primevue/timeline";
import type { KwTimelinePassThrough } from "./types";

const horizontal = (p: Readonly<TimelineProps>): boolean => p.layout === "horizontal";

// PrimeVue renders opposite, marker, content. These alignments put the content
// first: right, bottom, and each second event with alternate
const reversed = (p: Readonly<TimelineProps>, index = 0): boolean =>
  p.align === "right" || p.align === "bottom" || (p.align === "alternate" && index % 2 === 1);

// the default KwTimeline styles. An empty opposite part takes no space
export const timelinePreset: KwTimelinePassThrough = {
  root: ({ props }) => ({
    class: ["m-0 flex list-none p-0 font-kw-body text-kw-body text-kw-fg", horizontal(props) ? "flex-row" : "flex-col"],
  }),
  event: ({ props, state }) => ({
    class: horizontal(props)
      ? ["flex flex-1", reversed(props, state.index) ? "flex-col-reverse" : "flex-col"]
      : ["flex min-h-16", reversed(props, state.index) ? "flex-row-reverse" : "flex-row"],
  }),
  eventOpposite: ({ props, state }) => ({
    class: [
      "flex-1 text-kw-fg-muted empty:flex-none empty:p-0",
      horizontal(props) ? "py-kw-3" : ["px-kw-4", reversed(props, state.index) ? "text-start" : "text-end"],
    ],
  }),
  eventSeparator: ({ props }) => ({
    class: ["flex flex-none items-center", horizontal(props) ? "flex-row" : "flex-col"],
  }),
  eventMarker: { class: "box-border size-4 shrink-0 rounded-full border-2 border-kw-primary bg-kw-bg" },
  eventConnector: ({ props }) => ({ class: ["grow bg-kw-border", horizontal(props) ? "h-0.5" : "w-0.5"] }),
  eventContent: ({ props, state }) => ({
    class: [
      "flex-1",
      horizontal(props) ? "py-kw-3 pe-kw-4" : ["px-kw-4 pb-kw-5", reversed(props, state.index) ? "text-end" : "text-start"],
    ],
  }),
};
