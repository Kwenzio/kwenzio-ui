import type { VNode } from "vue";
import type { DatePickerProps, DatePickerSlots, DatePickerState } from "primevue/datepicker";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue DatePicker props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwDatePickerProps
  extends /* @vue-ignore */ Omit<DatePickerProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwDatePickerPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const datePickerSections = [
  "root",
  "dropdown",
  "dropdownIcon",
  "inputIconContainer",
  "inputIcon",
  "clearIcon",
  "panel",
  "calendarContainer",
  "calendar",
  "header",
  "title",
  "selectMonth",
  "selectYear",
  "decade",
  "dayView",
  "tableHeader",
  "tableHeaderRow",
  "weekHeader",
  "weekHeaderLabel",
  "tableHeaderCell",
  "weekDayCell",
  "weekDay",
  "tableBody",
  "tableBodyRow",
  "weekNumber",
  "weekLabelContainer",
  "dayCell",
  "day",
  "monthView",
  "month",
  "yearView",
  "year",
  "timePicker",
  "hourPicker",
  "hour",
  "separatorContainer",
  "separator",
  "minutePicker",
  "minute",
  "secondPicker",
  "second",
  "ampmPicker",
  "ampm",
  "buttonbar",
] as const;

export type KwDatePickerSection = (typeof datePickerSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwDatePickerContext = PTContext<DatePickerProps, DatePickerState>;

export type KwDatePickerPassThrough = PassThrough<KwDatePickerSection, KwDatePickerContext>;

type IconSlot = "dropdownicon" | "inputicon" | "clearicon" | "previcon" | "nexticon" | "incrementicon" | "decrementicon";

/** the DatePicker slots. KwDatePicker gives Lucide icons by default */
export interface KwDatePickerSlots extends Omit<DatePickerSlots, IconSlot> {
  /** custom icon in the dropdown button. Bind the scope to get the styles */
  dropdownicon(scope: PTAttrs): VNode[];
  /** custom icon in the field, with `icon-display="input"`. Call `clickCallback` on click */
  inputicon(scope: { clickCallback: (event: Event) => void } & PTAttrs): VNode[];
  /** custom clear icon. Bind the scope to get the styles. Call `clearCallback` on click */
  clearicon(scope: { clearCallback: (event: Event) => void } & PTAttrs): VNode[];
  /** custom icon of the previous button. Bind the scope to get the styles */
  previcon(scope: PTAttrs): VNode[];
  /** custom icon of the next button. Bind the scope to get the styles */
  nexticon(scope: PTAttrs): VNode[];
  /** custom icon of the time increment buttons. Bind the scope to get the styles */
  incrementicon(scope: PTAttrs): VNode[];
  /** custom icon of the time decrement buttons. Bind the scope to get the styles */
  decrementicon(scope: PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    datePicker?: KwDatePickerPassThrough;
  }
}
