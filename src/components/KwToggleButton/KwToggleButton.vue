<script setup lang="ts">
import ToggleButton, { type ToggleButtonContext, type ToggleButtonProps, type ToggleButtonSlots } from "primevue/togglebutton";
import { h, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { toggleButtonSections, type KwToggleButtonProps, type KwToggleButtonSection } from "./types";

// the render function passes the attributes to <ToggleButton> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwToggleButtonProps>();
const slots = defineSlots<ToggleButtonSlots>();
const attrs = useAttrs();

const pt = useWrapperPT<KwToggleButtonSection, ToggleButtonProps, ToggleButtonContext>(
  "toggleButton",
  () => props.pt,
  toggleButtonSections,
);

// the slots object has only the slots that the user gives. The slots have
// different scopes, so a render function forwards them, not a template v-for
const render = () => h(ToggleButton, { ...attrs, unstyled: true, pt }, { ...slots });
</script>

<template>
  <component :is="render" />
</template>
