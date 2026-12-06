<script setup lang="ts">
import TabPanel, { type TabPanelProps, type TabPanelSlots } from "primevue/tabpanel";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { tabPanelSections, type KwTabPanelProps, type KwTabPanelSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <TabPanel>
const props = defineProps<KwTabPanelProps>();
const slots = defineSlots<Partial<TabPanelSlots>>();

const pt = useWrapperPT<KwTabPanelSection, TabPanelProps, Record<string, never>>("tabPanel", () => props.pt, tabPanelSections);
</script>

<template>
  <TabPanel :value="props.value" unstyled :pt="pt">
    <template v-if="slots.default" #default="scope"><slot v-bind="scope" /></template>
  </TabPanel>
</template>
