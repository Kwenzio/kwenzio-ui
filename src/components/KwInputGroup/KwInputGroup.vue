<script setup lang="ts">
import InputGroup, { type InputGroupProps, type InputGroupSlots } from "primevue/inputgroup";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { inputGroupSections, type KwInputGroupProps, type KwInputGroupSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <InputGroup>
const props = defineProps<KwInputGroupProps>();
const slots = defineSlots<InputGroupSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof InputGroupSlots)[];

const pt = useWrapperPT<KwInputGroupSection, InputGroupProps, Record<string, never>>(
  "inputGroup",
  () => props.pt,
  inputGroupSections,
);
</script>

<template>
  <InputGroup unstyled :pt="pt">
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </InputGroup>
</template>
