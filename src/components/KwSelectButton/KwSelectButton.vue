<script setup lang="ts">
import SelectButton, { type SelectButtonContext, type SelectButtonProps, type SelectButtonSlots } from "primevue/selectbutton";
import type { ToggleButtonContext, ToggleButtonProps } from "primevue/togglebutton";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { toggleButtonSections, type KwToggleButtonSection } from "../KwToggleButton/types";
import { selectButtonSections, type KwSelectButtonProps, type KwSelectButtonSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <SelectButton>
const props = defineProps<KwSelectButtonProps>();
const slots = defineSlots<SelectButtonSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof SelectButtonSlots)[];

const pt = {
  ...useWrapperPT<KwSelectButtonSection, SelectButtonProps, SelectButtonContext>("selectButton", () => props.pt, selectButtonSections),
  // each option is a ToggleButton: it gets the KwToggleButton preset and the global `toggleButton` pt
  pcToggleButton: useWrapperPT<KwToggleButtonSection, ToggleButtonProps, ToggleButtonContext>(
    "toggleButton",
    () => undefined,
    toggleButtonSections,
  ),
};
</script>

<template>
  <SelectButton unstyled :pt="pt">
    <template v-for="name in slotNames()" #[name]="scope">
      <slot :name="name" v-bind="scope" />
    </template>
  </SelectButton>
</template>
