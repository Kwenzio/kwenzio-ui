import { fieldButton, fieldEndIcon } from "../../theme/field";
import { focusRing } from "../../theme/focus";
import type { KwDatePickerPassThrough } from "./types";

// a day, a month or a year that the user can select
const cell = [
  "flex cursor-pointer items-center justify-center transition-colors",
  focusRing,
].join(" ");

// months and years have data-p-selected and data-p-disabled ("true" or "false")
const monthOrYear = [
  cell,
  "rounded-kw-md px-kw-2 py-kw-2",
  "data-[p-selected=false]:data-[p-disabled=false]:hover:bg-kw-surface",
  "data-[p-selected=true]:bg-kw-primary data-[p-selected=true]:text-kw-on-primary",
  "data-[p-disabled=true]:cursor-not-allowed data-[p-disabled=true]:opacity-50",
].join(" ");

// the time picker columns: up button, value, down button
const timeColumn = "flex flex-col items-center gap-kw-1 [&_svg]:size-[1.125em]";
const timeValue = "tabular-nums text-kw-body-lg";

// the default KwDatePicker styles. The input has the KwInputText styles, and
// the buttons the KwButton styles
export const datePickerPreset: KwDatePickerPassThrough = {
  root: { class: "relative inline-flex data-[p~=fluid]:flex data-[p~=fluid]:w-full" },
  dropdown: { class: fieldButton },
  dropdownIcon: { class: "size-[1em]" },
  // the icon in the field, with icon-display="input"
  inputIconContainer: { class: "absolute end-kw-3 top-1/2 flex -translate-y-1/2 text-kw-fg-muted" },
  inputIcon: { class: "size-[1em] cursor-pointer" },
  clearIcon: { class: [fieldEndIcon, "pointer-events-auto cursor-pointer hover:text-kw-fg"] },
  // `data-p` has inline when the calendar is in the page
  panel: {
    class: [
      "box-border rounded-kw-md border border-kw-border bg-kw-bg p-kw-3 font-kw-body text-kw-body text-kw-fg shadow-kw-md",
      "data-[p~=inline]:inline-block data-[p~=inline]:shadow-none",
    ],
  },
  calendarContainer: { class: "flex flex-wrap gap-kw-4" },
  calendar: { class: "flex flex-1 flex-col" },
  // the arrow icons: Lucide draws them at 24px
  header: { class: "mb-kw-2 flex items-center justify-between gap-kw-2 border-b border-kw-border pb-kw-2 [&_button_svg]:size-[1.125em]" },
  title: { class: "flex items-center gap-kw-1 font-semibold" },
  selectMonth: { class: ["cursor-pointer rounded-kw-sm px-kw-2 py-kw-1 font-semibold transition-colors hover:bg-kw-surface", focusRing] },
  selectYear: { class: ["cursor-pointer rounded-kw-sm px-kw-2 py-kw-1 font-semibold transition-colors hover:bg-kw-surface", focusRing] },
  decade: { class: "px-kw-2 font-semibold" },
  dayView: { class: "w-full border-collapse text-kw-body-sm" },
  tableHeaderCell: { class: "p-px" },
  weekDay: { class: "flex size-9 items-center justify-center font-semibold text-kw-fg-muted" },
  weekHeader: { class: "p-px" },
  weekHeaderLabel: { class: "flex size-9 items-center justify-center text-kw-fg-muted" },
  weekNumber: { class: "p-px" },
  weekLabelContainer: { class: "flex size-9 items-center justify-center text-kw-fg-muted" },
  dayCell: { class: "p-px" },
  // `data-p` has today, other-month, selected and disabled
  day: {
    class: [
      cell,
      "size-9 rounded-kw-pill",
      "data-[p~=today]:font-semibold data-[p~=today]:not-data-[p~=selected]:bg-kw-surface",
      "data-[p~=other-month]:text-kw-fg-muted",
      "not-data-[p~=selected]:not-data-[p~=disabled]:hover:bg-kw-surface",
      "data-[p~=selected]:bg-kw-primary data-[p~=selected]:text-kw-on-primary",
      "data-[p~=disabled]:cursor-not-allowed data-[p~=disabled]:opacity-50",
    ],
  },
  monthView: { class: "grid grid-cols-3 gap-kw-2 py-kw-1" },
  month: { class: monthOrYear },
  yearView: { class: "grid grid-cols-2 gap-kw-2 py-kw-1" },
  year: { class: monthOrYear },
  // `data-p` has time-only when only the time shows
  timePicker: {
    class: "mt-kw-2 flex items-center justify-center gap-kw-2 border-t border-kw-border pt-kw-2 data-[p~=time-only]:mt-0 data-[p~=time-only]:border-0 data-[p~=time-only]:pt-0",
  },
  hourPicker: { class: timeColumn },
  hour: { class: timeValue },
  separatorContainer: { class: timeColumn },
  separator: { class: timeValue },
  minutePicker: { class: timeColumn },
  minute: { class: timeValue },
  secondPicker: { class: timeColumn },
  second: { class: timeValue },
  ampmPicker: { class: timeColumn },
  ampm: { class: timeValue },
  buttonbar: { class: "mt-kw-2 flex items-center justify-between border-t border-kw-border pt-kw-2" },
};
