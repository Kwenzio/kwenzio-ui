<script setup lang="ts">
import Slider, { type SliderProps, type SliderSlots } from "primevue/slider";
import { useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { attrValue } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { sliderSections, type KwSliderProps, type KwSliderSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <Slider>
const props = defineProps<KwSliderProps>();
defineSlots<SliderSlots>();
const attrs = useAttrs();

// `<KwSlider disabled>` gives "" in the attributes, which PrimeVue reads as true
const disabled = () => {
  const value = attrValue(attrs, "disabled");
  return value === "" || Boolean(value);
};

// PrimeVue 4.5.5 keeps a disabled handle in the tab order, and its arrow keys
// still change the value: take it out of the tab order and mark it disabled
const disabledHandle = (): PTAttrs => (disabled() ? { tabindex: -1, "aria-disabled": true } : {});

const pt = useWrapperPT<KwSliderSection, SliderProps, Record<string, never>>("slider", () => props.pt, sliderSections, {
  handle: disabledHandle,
  startHandler: disabledHandle,
  endHandler: disabledHandle,
});
</script>

<template>
  <Slider unstyled :pt="pt" />
</template>
