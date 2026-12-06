<script setup lang="ts">
import { computed } from "vue";
import { usePassThrough } from "../../composables/usePassThrough";
import type { KwEmptyStateProps } from "./types";

const props = withDefaults(defineProps<KwEmptyStateProps>(), {
  headingLevel: 2,
});

const slots = defineSlots<{
  /** The picture above the title. It has aria-hidden="true" by default. */
  icon?(): unknown;
  /** Replaces the `description` prop, for text with links. */
  description?(): unknown;
  /** The buttons below the text. */
  actions?(): unknown;
}>();

const { ptm } = usePassThrough(
  "emptyState",
  () => props.pt,
  () => ({ props, state: {} }),
);

const heading = computed(() => `h${props.headingLevel}` as const);
</script>

<template>
  <div v-bind="ptm('root')">
    <div v-if="slots.icon" v-bind="ptm('icon', { 'aria-hidden': 'true' })">
      <slot name="icon" />
    </div>
    <component :is="heading" v-if="title" v-bind="ptm('title')">
      {{ title }}
    </component>
    <p v-if="slots.description || description" v-bind="ptm('description')">
      <slot name="description">{{ description }}</slot>
    </p>
    <div v-if="slots.actions" v-bind="ptm('actions')">
      <slot name="actions" />
    </div>
  </div>
</template>
