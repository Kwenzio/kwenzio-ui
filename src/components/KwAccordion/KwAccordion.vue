<script setup lang="ts">
import { ChevronDown, ChevronUp } from "@lucide/vue";
import Accordion, { type AccordionProps, type AccordionSlots, type AccordionState } from "primevue/accordion";
import { h, useAttrs } from "vue";
import { componentIconSlot } from "../../composables/iconSlots";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { accordionSections, type KwAccordionProps, type KwAccordionSection, type KwAccordionSlots } from "./types";

// the render function passes the attributes to <Accordion> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwAccordionProps>();
const slots = defineSlots<Partial<KwAccordionSlots>>();
const attrs = useAttrs();

const pt = useWrapperPT<KwAccordionSection, AccordionProps, AccordionState>("accordion", () => props.pt, accordionSections);

// each AccordionHeader renders these icons with its `toggleicon` pt attributes as props.
// Lucide's icon, unless the user gives the slot or PrimeVue's icon-class prop
const icon = (slot: KwAccordionSlots["expandicon"] | undefined, iconProp: string, lucide: typeof ChevronDown) =>
  slot || !hasAttr(attrs, iconProp) ? componentIconSlot(slot, lucide) : undefined;

const render = () =>
  h(Accordion, { ...attrs, unstyled: true, pt }, {
    ...(slots as AccordionSlots),
    expandicon: icon(slots.expandicon, "expandIcon", ChevronDown),
    collapseicon: icon(slots.collapseicon, "collapseIcon", ChevronUp),
  });
</script>

<template>
  <component :is="render" />
</template>
