<script setup lang="ts">
import Menu, { type MenuContext, type MenuMethods, type MenuProps, type MenuSlots, type MenuState } from "primevue/menu";
import { h, ref, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { menuSections, type KwMenuProps, type KwMenuSection } from "./types";

// the render function passes the attributes to <Menu> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props and events are not declared at runtime: they are in the attributes
const props = defineProps<KwMenuProps>();
const slots = defineSlots<Partial<MenuSlots>>();
const attrs = useAttrs();

const pt = useWrapperPT<KwMenuSection, MenuProps, MenuState & Partial<MenuContext>>("menu", () => props.pt, menuSections);

// a popup menu opens and closes with these methods, through a template ref
const menu = ref<MenuMethods>();
defineExpose<MenuMethods>({
  toggle: (event, target) => menu.value?.toggle(event, target),
  show: (event, target) => menu.value?.show(event, target),
  hide: () => menu.value?.hide(),
});

const render = () => h(Menu, { ...attrs, unstyled: true, pt, ref: menu }, { ...(slots as MenuSlots) });
</script>

<template>
  <component :is="render" />
</template>
