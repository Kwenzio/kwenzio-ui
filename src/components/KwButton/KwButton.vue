<script setup lang="ts">
import { LoaderCircle } from "@lucide/vue";
import type { BadgeProps } from "primevue/badge";
import Button, { type ButtonContext, type ButtonProps, type ButtonSlots } from "primevue/button";
import { useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { badgeSections, type KwBadgeSection } from "../KwBadge/types";
import { buttonSections, type KwButtonProps, type KwButtonSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Button>
const props = defineProps<KwButtonProps>();
const slots = defineSlots<ButtonSlots>();
const attrs = useAttrs();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof ButtonSlots)[];

const pt = {
  ...useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => props.pt, buttonSections),
  // the inner Badge gets the KwBadge preset and the global `badge` pt
  pcBadge: useWrapperPT<KwBadgeSection, BadgeProps, Record<string, never>>("badge", () => undefined, badgeSections),
};
</script>

<template>
  <Button unstyled :pt="pt">
    <!-- forward only the slots that the user gives -->
    <template v-for="name in slotNames()" #[name]="scope">
      <slot :name="name" v-bind="scope ?? {}" />
    </template>
    <!-- the default: Lucide's icon, unless the user gives PrimeVue's `loadingIcon` class -->
    <template v-if="!slots.loadingicon && !hasAttr(attrs, 'loadingIcon')" #loadingicon="scope">
      <LoaderCircle v-bind="scope" />
    </template>
  </Button>
</template>
