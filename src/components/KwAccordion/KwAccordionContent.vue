<script setup lang="ts">
import AccordionContent, { type AccordionContentProps, type AccordionContentSlots, type AccordionContentContext } from "primevue/accordioncontent";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { accordionContentSections, type KwAccordionContentProps, type KwAccordionContentSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <AccordionContent>
const props = defineProps<KwAccordionContentProps>();
const slots = defineSlots<Partial<AccordionContentSlots>>();

const pt = useWrapperPT<KwAccordionContentSection, AccordionContentProps, AccordionContentContext>("accordionContent", () => props.pt, accordionContentSections);
</script>

<template>
  <AccordionContent unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </AccordionContent>
</template>
