<script setup lang="ts">
import { Check, Minus } from "@lucide/vue";
import Checkbox, { type CheckboxContext, type CheckboxProps } from "primevue/checkbox";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { checkboxSections, type KwCheckboxProps, type KwCheckboxSection, type KwCheckboxSlots } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <Checkbox>
const props = defineProps<KwCheckboxProps>();
const slots = defineSlots<KwCheckboxSlots>();

// PrimeVue gives the icon slot only its own class, not the pt attributes
const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwCheckboxSection, CheckboxProps, CheckboxContext>("checkbox", () => props.pt, checkboxSections),
);
</script>

<template>
  <Checkbox unstyled :pt="pt">
    <template #icon="{ checked, indeterminate }">
      <slot v-if="slots.icon" name="icon" v-bind="{ checked, indeterminate, ...sectionAttrs('icon') }" />
      <!-- the default: Lucide's icons -->
      <Check v-else-if="checked" v-bind="sectionAttrs('icon')" />
      <Minus v-else-if="indeterminate" v-bind="sectionAttrs('icon')" />
    </template>
  </Checkbox>
</template>
