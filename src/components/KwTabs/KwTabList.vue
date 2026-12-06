<script setup lang="ts">
import TabList, { type TabListProps, type TabListSlots } from "primevue/tablist";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { tabListSections, type KwTabListProps, type KwTabListSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <TabList>
const props = defineProps<KwTabListProps>();
const slots = defineSlots<Partial<TabListSlots>>();

const pt = useWrapperPT<KwTabListSection, TabListProps, Record<string, never>>("tabList", () => props.pt, tabListSections);
</script>

<template>
  <TabList unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </TabList>
</template>
