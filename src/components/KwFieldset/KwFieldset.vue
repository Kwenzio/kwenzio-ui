<script setup lang="ts">
import { Minus, Plus } from "@lucide/vue";
import Fieldset, { type FieldsetProps, type FieldsetState } from "primevue/fieldset";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { fieldsetSections, type KwFieldsetProps, type KwFieldsetSection, type KwFieldsetSlots } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <Fieldset>
const props = defineProps<KwFieldsetProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<KwFieldsetSlots>>();

// PrimeVue gives the icon slot no pt attributes, so the Lucide icon gets them here
const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwFieldsetSection, FieldsetProps, FieldsetState>("fieldset", () => props.pt, fieldsetSections),
);
</script>

<template>
  <Fieldset unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.legend" #legend="scope"><slot name="legend" v-bind="scope" /></template>
    <!-- the toggle icon: the user's slot (2 names), else Lucide's Plus and Minus -->
    <template v-if="slots.toggleicon || slots.togglericon" #toggleicon="{ collapsed }">
      <slot :name="slots.toggleicon ? 'toggleicon' : 'togglericon'" v-bind="{ collapsed, ...sectionAttrs('toggleIcon') }" />
    </template>
    <template v-else #toggleicon="{ collapsed }">
      <component :is="collapsed ? Plus : Minus" v-bind="sectionAttrs('toggleIcon')" />
    </template>
  </Fieldset>
</template>
