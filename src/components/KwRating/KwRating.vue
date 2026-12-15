<script setup lang="ts">
import { Star } from "@lucide/vue";
import Rating, { type RatingContext, type RatingProps, type RatingSlots, type RatingState } from "primevue/rating";
import { h, useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { ratingSections, type KwRatingProps, type KwRatingSection } from "./types";

// the render function passes the attributes to <Rating> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwRatingProps>();
const slots = defineSlots<RatingSlots>();
const attrs = useAttrs();

// PrimeVue gives the icon slots no pt attributes, so the Lucide icons get them here
const { pt, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwRatingSection, RatingProps, RatingState & Partial<RatingContext>>("rating", () => props.pt, ratingSections),
);

// Lucide's Star, unless the user gives the slot or PrimeVue's icon class
const lucideStar = (section: "onIcon" | "offIcon") =>
  slots[section === "onIcon" ? "onicon" : "officon"] || hasAttr(attrs, section)
    ? undefined
    : () => h(Star, sectionAttrs(section));

const render = () =>
  h(Rating, { ...attrs, unstyled: true, pt }, {
    ...slots,
    onicon: lucideStar("onIcon") ?? slots.onicon,
    officon: lucideStar("offIcon") ?? slots.officon,
  });
</script>

<template>
  <component :is="render" />
</template>
