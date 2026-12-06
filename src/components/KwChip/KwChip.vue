<script setup lang="ts">
import { CircleX } from "@lucide/vue";
import Chip, { type ChipProps, type ChipSlots, type ChipState } from "primevue/chip";
import { usePrimeVue } from "primevue/config";
import { h, mergeProps, useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { chipSections, type KwChipProps, type KwChipSection, type KwChipSlots } from "./types";

// the render function passes the attributes to <Chip> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props are not declared at runtime: they are in the attributes
const props = defineProps<KwChipProps>();
const slots = defineSlots<KwChipSlots>();
const attrs = useAttrs();
const primevue = usePrimeVue();

// PrimeVue 4.5.5's remove icon has no tabindex, role or name, and it is
// aria-hidden: fix that. PrimeVue handles Enter and Backspace; a role=button also needs Space
const removeIconA11y = () => ({
  tabindex: 0,
  role: "button",
  "aria-hidden": false,
  "aria-label": primevue.config.locale?.aria?.close,
  onKeydown: (event: KeyboardEvent) => {
    if (event.key !== " ") return;
    event.preventDefault();
    event.currentTarget?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  },
});

const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwChipSection, ChipProps, ChipState>("chip", () => props.pt, chipSections, {
    removeIcon: removeIconA11y,
  }),
);

// the default: Lucide's icon, unless the user gives PrimeVue's `removeIcon` class
const lucideRemove = (scope: Parameters<ChipSlots["removeicon"]>[0]) =>
  h(CircleX, mergeProps(sectionAttrs("removeIcon"), { onClick: scope.removeCallback, onKeydown: scope.keydownCallback }));

// PrimeVue's types say the icon slot has no scope, but PrimeVue gives it the
// icon attributes. A template cannot forward them, so a render function does
const render = () =>
  h(Chip, { ...attrs, unstyled: true, pt }, {
    default: slots.default,
    icon: slots.icon && ((scope: PTAttrs) => slots.icon?.(scope)),
    removeicon: slots.removeicon ?? (hasAttr(attrs, "removeIcon") ? undefined : lucideRemove),
  });
</script>

<template>
  <component :is="render" />
</template>
