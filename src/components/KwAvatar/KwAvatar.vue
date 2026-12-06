<script setup lang="ts">
import Avatar, { type AvatarProps } from "primevue/avatar";
import { h, useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import type { PTAttrs } from "../../utils/pt";
import { avatarSections, type KwAvatarProps, type KwAvatarSection, type KwAvatarSlots } from "./types";

// the render function passes the attributes to <Avatar> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props are not declared at runtime: they are in the attributes
const props = defineProps<KwAvatarProps>();
const slots = defineSlots<KwAvatarSlots>();
const attrs = useAttrs();

// PrimeVue gives the icon slot only its own class, not the pt attributes
const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwAvatarSection, AvatarProps, Record<string, never>>("avatar", () => props.pt, avatarSections),
);

// PrimeVue's types say the icon slot has no scope, but PrimeVue gives it a
// class. A template cannot forward it, so a render function does
const render = () =>
  h(Avatar, { ...attrs, unstyled: true, pt }, {
    default: slots.default,
    icon: slots.icon && ((scope: PTAttrs) => slots.icon?.({ ...scope, ...sectionAttrs("icon") })),
  });
</script>

<template>
  <component :is="render" />
</template>
