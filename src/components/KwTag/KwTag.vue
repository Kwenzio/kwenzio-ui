<script setup lang="ts">
import Tag, { type TagProps } from "primevue/tag";
import { h, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import type { PTAttrs } from "../../utils/pt";
import { tagSections, type KwTagProps, type KwTagSection, type KwTagSlots } from "./types";

// the render function passes the attributes to <Tag> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props are not declared at runtime: they are in the attributes
const props = defineProps<KwTagProps>();
const slots = defineSlots<KwTagSlots>();
const attrs = useAttrs();

const pt = useWrapperPT<KwTagSection, TagProps, Record<string, never>>("tag", () => props.pt, tagSections);

// PrimeVue's types say the icon slot has no scope, but PrimeVue gives it the
// icon attributes. A template cannot forward them, so a render function does
const render = () =>
  h(Tag, { ...attrs, unstyled: true, pt }, {
    default: slots.default,
    icon: slots.icon && ((scope: PTAttrs) => slots.icon?.(scope)),
  });
</script>

<template>
  <component :is="render" />
</template>
