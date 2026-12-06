<script setup lang="ts">
import Message, { type MessageProps, type MessageSlots, type MessageState } from "primevue/message";
import { X } from "@lucide/vue";
import { useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { messageSections, type KwMessageProps, type KwMessageSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Message>
const props = defineProps<KwMessageProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<MessageSlots>>();

// PrimeVue gives the icon slot only its own class, not the pt attributes
const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwMessageSection, MessageProps, MessageState>("message", () => props.pt, messageSections),
);

const attrs = useAttrs();
</script>

<template>
  <Message unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.icon" #icon="scope"><slot name="icon" v-bind="{ ...scope, ...sectionAttrs('icon') }" /></template>
    <template v-if="slots.closeicon" #closeicon="scope"><slot name="closeicon" v-bind="scope" /></template>
    <!-- the default: Lucide's icon, unless the user gives PrimeVue's `closeIcon` class -->
    <template v-else-if="!hasAttr(attrs, 'closeIcon')" #closeicon><X v-bind="sectionAttrs('closeIcon')" /></template>
    <template v-if="slots.container" #container="scope"><slot name="container" v-bind="scope" /></template>
  </Message>
</template>
