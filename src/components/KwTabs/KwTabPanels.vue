<script setup lang="ts">
import TabPanels, { type TabPanelsProps, type TabPanelsSlots } from "primevue/tabpanels";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { tabPanelsSections, type KwTabPanelsProps, type KwTabPanelsSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <TabPanels>
const props = defineProps<KwTabPanelsProps>();
const slots = defineSlots<Partial<TabPanelsSlots>>();

const pt = useWrapperPT<KwTabPanelsSection, TabPanelsProps, Record<string, never>>("tabPanels", () => props.pt, tabPanelsSections);
</script>

<template>
  <TabPanels unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </TabPanels>
</template>
