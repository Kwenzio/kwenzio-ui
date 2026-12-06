<script setup lang="ts">
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "@lucide/vue";
import type { InputNumberProps, InputNumberState } from "primevue/inputnumber";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import Paginator, { type PaginatorContext, type PaginatorProps, type PaginatorSlots, type PaginatorState } from "primevue/paginator";
import type { SelectProps, SelectState } from "primevue/select";
import { h, useAttrs } from "vue";
import { componentIconSlot } from "../../composables/iconSlots";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { inputNumberSections, type KwInputNumberSection } from "../KwInputNumber/types";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { selectSections, type KwSelectSection } from "../KwSelect/types";
import { paginatorSections, type KwPaginatorProps, type KwPaginatorSection } from "./types";

// the render function passes the attributes to <Paginator> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props and events are not declared at runtime: they are in the attributes
const props = defineProps<KwPaginatorProps>();
const slots = defineSlots<Partial<PaginatorSlots>>();
const attrs = useAttrs();

// the inner Selects get the KwSelect preset and the global `select` pt. PrimeVue
// gives their icon slot no pt attributes, so sectionAttrs gives them
const select = () =>
  withSectionAttrs(useWrapperPT<KwSelectSection, SelectProps, SelectState>("select", () => undefined, selectSections));
const rowsSelect = select();
const pageSelect = select();

const pt = {
  ...useWrapperPT<KwPaginatorSection, PaginatorProps, PaginatorState & Partial<PaginatorContext>>("paginator", () => props.pt, paginatorSections),
  pcRowPerPageDropdown: rowsSelect.pt,
  pcJumpToPageDropdown: pageSelect.pt,
  // the page input gets the KwInputNumber and KwInputText presets. A page number is short
  pcJumpToPageInputText: {
    ...useWrapperPT<KwInputNumberSection, InputNumberProps, InputNumberState>("inputNumber", () => undefined, inputNumberSections),
    pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections, {
      root: () => ({ class: "w-16" }),
    }),
  },
};

// PrimeVue renders the page icons as components, with their pt attributes as props.
// They point to the start or the end, so they flip in RTL. Each icon has 2 slot names
const render = () =>
  h(Paginator, { ...attrs, unstyled: true, pt }, {
    ...(slots as PaginatorSlots),
    firsticon: componentIconSlot(slots.firsticon ?? slots.firstpagelinkicon, ChevronsLeft, true),
    previcon: componentIconSlot(slots.previcon ?? slots.prevpagelinkicon, ChevronLeft, true),
    nexticon: componentIconSlot(slots.nexticon ?? slots.nextpagelinkicon, ChevronRight, true),
    lasticon: componentIconSlot(slots.lasticon ?? slots.lastpagelinkicon, ChevronsRight, true),
    rowsperpagedropdownicon: slots.rowsperpagedropdownicon ?? (() => h(ChevronDown, rowsSelect.sectionAttrs("dropdownIcon"))),
    jumptopagedropdownicon: slots.jumptopagedropdownicon ?? (() => h(ChevronDown, pageSelect.sectionAttrs("dropdownIcon"))),
  });
</script>

<template>
  <component :is="render" />
</template>
