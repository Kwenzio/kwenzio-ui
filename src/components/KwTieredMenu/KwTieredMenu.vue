<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";
import TieredMenu, {
  type TieredMenuContext,
  type TieredMenuMethods,
  type TieredMenuProps,
  type TieredMenuSlots,
  type TieredMenuState,
} from "primevue/tieredmenu";
import { h, ref, useAttrs } from "vue";
import { componentIconSlot } from "../../composables/iconSlots";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { tieredMenuSections, type KwTieredMenuProps, type KwTieredMenuSection } from "./types";

// the render function passes the attributes to <TieredMenu> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props and events are not declared at runtime: they are in the attributes
const props = defineProps<KwTieredMenuProps>();
const slots = defineSlots<Partial<TieredMenuSlots>>();
const attrs = useAttrs();

const pt = useWrapperPT<KwTieredMenuSection, TieredMenuProps, TieredMenuState & Partial<TieredMenuContext>>(
  "tieredMenu",
  () => props.pt,
  tieredMenuSections,
);

// a popup menu opens and closes with these methods, through a template ref
const menu = ref<TieredMenuMethods>();
defineExpose<TieredMenuMethods>({
  toggle: (event) => menu.value?.toggle(event),
  show: (event) => menu.value?.show(event),
  hide: () => menu.value?.hide(),
});

// PrimeVue renders the submenu icon as a component, with its pt attributes as props.
// The submenu opens to the end, so the icon flips in RTL
const render = () =>
  h(TieredMenu, { ...attrs, unstyled: true, pt, ref: menu }, {
    ...(slots as TieredMenuSlots),
    submenuicon: componentIconSlot(slots.submenuicon, ChevronRight, true),
  });
</script>

<template>
  <component :is="render" />
</template>
