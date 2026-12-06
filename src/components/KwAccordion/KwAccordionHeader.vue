<script setup lang="ts">
import AccordionHeader, {
  type AccordionHeaderContext,
  type AccordionHeaderProps,
  type AccordionHeaderSlots,
} from "primevue/accordionheader";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { accordionHeaderSections, type KwAccordionHeaderProps, type KwAccordionHeaderSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <AccordionHeader>
const props = defineProps<KwAccordionHeaderProps>();
const slots = defineSlots<Partial<AccordionHeaderSlots>>();

const pt = useWrapperPT<KwAccordionHeaderSection, AccordionHeaderProps, AccordionHeaderContext>(
  "accordionHeader",
  () => props.pt,
  accordionHeaderSections,
);
</script>

<template>
  <!-- the default toggle icons come from KwAccordion: expandicon and collapseicon -->
  <AccordionHeader unstyled :pt="pt">
    <template v-if="slots.default" #default="scope"><slot v-bind="scope" /></template>
    <template v-if="slots.toggleicon" #toggleicon><slot name="toggleicon" /></template>
  </AccordionHeader>
</template>
