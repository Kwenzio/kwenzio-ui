<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "@lucide/vue";
import Tabs, { type TabsProps, type TabsSlots, type TabsState } from "primevue/tabs";
import { h, useAttrs } from "vue";
import { componentIconSlot } from "../../composables/iconSlots";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { tabsSections, type KwTabsProps, type KwTabsSection, type KwTabsSlots } from "./types";

// the render function passes the attributes to <Tabs> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props (except `value`), events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwTabsProps>();
const slots = defineSlots<Partial<KwTabsSlots>>();
const attrs = useAttrs();

const pt = useWrapperPT<KwTabsSection, TabsProps, TabsState>("tabs", () => props.pt, tabsSections);

// TabList renders these icons in its scroll buttons, with its pt attributes as props.
// They point to the start and the end, so they flip in RTL
const render = () =>
  h(Tabs, { ...attrs, value: props.value, unstyled: true, pt }, {
    ...(slots as TabsSlots),
    previcon: componentIconSlot(slots.previcon, ChevronLeft, true),
    nexticon: componentIconSlot(slots.nexticon, ChevronRight, true),
  });
</script>

<template>
  <component :is="render" />
</template>
