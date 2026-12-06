<script setup lang="ts">
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X } from "@lucide/vue";
import type { ButtonContext, ButtonProps } from "primevue/button";
import DatePicker, { type DatePickerProps, type DatePickerSlots, type DatePickerState } from "primevue/datepicker";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import { h, useAttrs } from "vue";
import { clearIconSlot, iconSlot, withFlip } from "../../composables/iconSlots";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { buttonSections, type KwButtonSection } from "../KwButton/types";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { datePickerSections, type KwDatePickerProps, type KwDatePickerSection, type KwDatePickerSlots } from "./types";

// the render function passes the attributes to <DatePicker> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwDatePickerProps>();
const slots = defineSlots<Partial<KwDatePickerSlots>>();
const attrs = useAttrs();

// PrimeVue gives the icon slots no pt attributes, so the Lucide icons get them here
const { pt: datePickerPT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwDatePickerSection, DatePickerProps, DatePickerState>("datePicker", () => props.pt, datePickerSections),
);
// the inner buttons get the KwButton preset and the global `button` pt. Each
// renders its root before its icon, so sectionAttrs gives that button's icon attributes
const button = () =>
  withSectionAttrs(useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => undefined, buttonSections));
const navButton = button();
const timeButton = button();
const barButton = button();

const pt = {
  ...datePickerPT,
  // the input gets the KwInputText preset. `peer` lets the icons after it move
  pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections, {
    root: () => ({
      class:
        "peer flex-1 data-[p-has-dropdown=true]:rounded-e-none data-[p-has-e-icon=true]:pe-[calc(var(--spacing-kw-3)*2+1em)]",
    }),
  }),
  pcPrevButton: navButton.pt,
  pcNextButton: navButton.pt,
  pcIncrementButton: timeButton.pt,
  pcDecrementButton: timeButton.pt,
  pcTodayButton: barButton.pt,
  pcClearButton: barButton.pt,
};

const iconProp = hasAttr(attrs, "icon");
// the user's slots and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const render = () =>
  h(DatePicker, { ...attrs, unstyled: true, pt }, {
    ...(slots as DatePickerSlots),
    dropdownicon: iconSlot(slots.dropdownicon, iconProp, () => sectionAttrs("dropdownIcon"), Calendar),
    inputicon: slots.inputicon
      ? (scope: { clickCallback: (event: Event) => void }) => slots.inputicon!({ ...scope, ...sectionAttrs("inputIcon") })
      : iconProp
        ? undefined
        : (scope: { clickCallback: (event: Event) => void }) => h(Calendar, { ...sectionAttrs("inputIcon"), onClick: scope.clickCallback }),
    clearicon: clearIconSlot(slots.clearicon, false, () => sectionAttrs("clearIcon"), X),
    // the arrows point to the start and the end, so they flip in RTL
    previcon: iconSlot(slots.previcon, hasAttr(attrs, "prevIcon"), () => withFlip(navButton.sectionAttrs("icon")), ChevronLeft),
    nexticon: iconSlot(slots.nexticon, hasAttr(attrs, "nextIcon"), () => withFlip(navButton.sectionAttrs("icon")), ChevronRight),
    incrementicon: iconSlot(slots.incrementicon, hasAttr(attrs, "incrementIcon"), () => timeButton.sectionAttrs("icon"), ChevronUp),
    decrementicon: iconSlot(slots.decrementicon, hasAttr(attrs, "decrementIcon"), () => timeButton.sectionAttrs("icon"), ChevronDown),
  });
</script>

<template>
  <component :is="render" />
</template>
