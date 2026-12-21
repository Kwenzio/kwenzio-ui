import type { MeterGroupProps } from "primevue/metergroup";
import type { KwMeterGroupPassThrough } from "./types";

const vertical = (p: Readonly<MeterGroupProps>): boolean => p.orientation === "vertical";

// the series colors, in order. A 6th item starts again at chart-1
const meterFills = ["bg-kw-chart-1", "bg-kw-chart-2", "bg-kw-chart-3", "bg-kw-chart-4", "bg-kw-chart-5"];

// the label list gives its sections no index, so the position of the <li> picks the color
const markerFills = [
  "[li:nth-child(5n+1)>&]:bg-kw-chart-1",
  "[li:nth-child(5n+2)>&]:bg-kw-chart-2",
  "[li:nth-child(5n+3)>&]:bg-kw-chart-3",
  "[li:nth-child(5n+4)>&]:bg-kw-chart-4",
  "[li:nth-child(5n+5)>&]:bg-kw-chart-5",
];
const iconColors = [
  "[li:nth-child(5n+1)>&]:text-kw-chart-1",
  "[li:nth-child(5n+2)>&]:text-kw-chart-2",
  "[li:nth-child(5n+3)>&]:text-kw-chart-3",
  "[li:nth-child(5n+4)>&]:text-kw-chart-4",
  "[li:nth-child(5n+5)>&]:text-kw-chart-5",
];

// the default KwMeterGroup styles. An item's own `color` is an inline style, so it wins
export const meterGroupPreset: KwMeterGroupPassThrough = {
  root: ({ props }) => ({
    class: ["flex gap-kw-3 font-kw-body text-kw-body-sm text-kw-fg", vertical(props) ? "flex-row" : "flex-col"],
  }),
  // a 2px gap keeps 2 meters apart, also when their colors are near
  meters: ({ props }) => ({
    class: [
      "flex gap-0.5 overflow-hidden rounded-kw-pill bg-kw-border",
      vertical(props) ? "h-40 w-kw-2 flex-col" : "h-kw-2 w-full flex-row",
    ],
  }),
  meter: ({ state }) => ({
    class: ["shrink", meterFills[(state.index ?? 0) % meterFills.length]],
  }),
  labelList: {
    class: "m-0 flex list-none flex-wrap gap-x-kw-4 gap-y-kw-2 p-0 data-[p~=vertical]:flex-col",
  },
  label: { class: "flex items-center gap-kw-2" },
  labelMarker: { class: ["size-2.5 shrink-0 rounded-full", markerFills] },
  labelIcon: { class: ["shrink-0", iconColors] },
  labelText: { class: "text-kw-fg" },
};
