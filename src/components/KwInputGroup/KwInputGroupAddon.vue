<script setup lang="ts">
import InputGroupAddon, { type InputGroupAddonProps, type InputGroupAddonSlots } from "primevue/inputgroupaddon";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { inputGroupAddonSections, type KwInputGroupAddonProps, type KwInputGroupAddonSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <InputGroupAddon>
const props = defineProps<KwInputGroupAddonProps>();
const slots = defineSlots<InputGroupAddonSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof InputGroupAddonSlots)[];

const pt = useWrapperPT<KwInputGroupAddonSection, InputGroupAddonProps, Record<string, never>>(
  "inputGroupAddon",
  () => props.pt,
  inputGroupAddonSections,
);
</script>

<template>
  <InputGroupAddon unstyled :pt="pt">
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </InputGroupAddon>
</template>
