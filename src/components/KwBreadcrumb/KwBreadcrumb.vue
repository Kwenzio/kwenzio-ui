<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";
import Breadcrumb, { type BreadcrumbContext, type BreadcrumbProps, type BreadcrumbSlots } from "primevue/breadcrumb";
import { h, useAttrs } from "vue";
import { iconSlot, withFlip } from "../../composables/iconSlots";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { attrValue } from "../../utils/attrs";
import { breadcrumbSections, type KwBreadcrumbProps, type KwBreadcrumbSection, type KwBreadcrumbSlots } from "./types";

// the render function passes the attributes to <Breadcrumb> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props and events are not declared at runtime: they are in the attributes
const props = defineProps<KwBreadcrumbProps>();
const slots = defineSlots<Partial<KwBreadcrumbSlots>>();
const attrs = useAttrs();

// PrimeVue's <nav> has no name. PrimeVue puts pt after the attributes, so the
// default name is only for a nav with no aria-label from the user
const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwBreadcrumbSection, BreadcrumbProps, Partial<BreadcrumbContext>>("breadcrumb", () => props.pt, breadcrumbSections, {
    root: () => ({ "aria-label": String(attrValue(attrs, "ariaLabel") ?? "Breadcrumb") }),
  }),
);

// the separator points to the end, so it flips in RTL
const separatorAttrs = () => withFlip({ ...sectionAttrs("separatorIcon"), "aria-hidden": "true" });

const render = () =>
  h(Breadcrumb, { ...attrs, unstyled: true, pt }, {
    ...(slots as BreadcrumbSlots),
    separator: iconSlot(slots.separator, false, separatorAttrs, ChevronRight),
  });
</script>

<template>
  <component :is="render" />
</template>
