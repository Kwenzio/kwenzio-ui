<script setup lang="ts">
import AccordionPanel, { type AccordionPanelProps, type AccordionPanelSlots } from "primevue/accordionpanel";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { accordionPanelSections, type KwAccordionPanelProps, type KwAccordionPanelSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <AccordionPanel>
const props = defineProps<KwAccordionPanelProps>();
const slots = defineSlots<Partial<AccordionPanelSlots>>();

const pt = useWrapperPT<KwAccordionPanelSection, AccordionPanelProps, Record<string, never>>("accordionPanel", () => props.pt, accordionPanelSections);
</script>

<template>
  <AccordionPanel :value="props.value" unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </AccordionPanel>
</template>
