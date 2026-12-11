<script setup lang="ts">
import SplitterPanel, { type SplitterPanelContext, type SplitterPanelProps, type SplitterPanelSlots } from "primevue/splitterpanel";
import { h, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { splitterPanelSections, type KwSplitterPanelProps, type KwSplitterPanelSection } from "./types";

// PrimeVue's Splitter finds its panels by the name "SplitterPanel", and reads
// the type of `minSize` in `extends.props`. So this wrapper gives both
defineOptions({ name: "SplitterPanel", inheritAttrs: false, extends: { props: { minSize: { type: Number } } } });

// `size` and `minSize` are declared. The other PrimeVue props are in the attributes
const props = defineProps<KwSplitterPanelProps>();
const slots = defineSlots<Partial<SplitterPanelSlots>>();
const attrs = useAttrs();

const pt = useWrapperPT<KwSplitterPanelSection, SplitterPanelProps, Partial<SplitterPanelContext>>(
  "splitterPanel",
  () => props.pt,
  splitterPanelSections,
);

const render = () => h(SplitterPanel, { ...attrs, size: props.size, minSize: props.minSize, unstyled: true, pt }, { ...(slots as SplitterPanelSlots) });
</script>

<template>
  <component :is="render" />
</template>
