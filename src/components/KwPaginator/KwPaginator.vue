<script setup lang="ts">
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "@lucide/vue";
import Paginator, { type PaginatorSlots } from "primevue/paginator";
import { h, useAttrs } from "vue";
import { componentIconSlot } from "../../composables/iconSlots";
import type { KwPaginatorProps } from "./types";
import { usePaginatorPT } from "./usePaginatorPT";

// the render function passes the attributes to <Paginator> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props and events are not declared at runtime: they are in the attributes
const props = defineProps<KwPaginatorProps>();
const slots = defineSlots<Partial<PaginatorSlots>>();
const attrs = useAttrs();

const { pt, rowsSelect, pageSelect } = usePaginatorPT(() => props.pt);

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
