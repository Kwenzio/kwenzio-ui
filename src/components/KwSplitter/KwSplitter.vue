<script setup lang="ts">
import Splitter, {
  type SplitterContext,
  type SplitterMethods,
  type SplitterProps,
  type SplitterResizeEndEvent,
  type SplitterSlots,
  type SplitterState,
} from "primevue/splitter";
import { h, ref, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { attrValue } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { panelElements, panelMinSizes, panelSize, resizeByKey } from "./keyboard";
import { splitterSections, type KwSplitterProps, type KwSplitterSection } from "./types";

// the render function passes the attributes to <Splitter> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props and events are not declared at runtime: they are in the attributes
const props = defineProps<KwSplitterProps>();
const slots = defineSlots<Partial<SplitterSlots>>();
const attrs = useAttrs();

const splitter = ref<SplitterMethods & { $el?: Element }>();
defineExpose<SplitterMethods>({ resetState: () => splitter.value?.resetState() });

const vertical = () => attrValue(attrs, "layout") === "vertical";

// `root` renders before the gutters, so it reads the panel sizes for them
let sizes: number[] = [];
let gutterIndex = 0;
const readSizes = (): PTAttrs => {
  sizes = panelElements(splitter.value?.$el).map(panelSize);
  gutterIndex = 0;
  return {};
};

// PrimeVue gives the handle no name and no range, the same value on each gutter,
// and the layout as its orientation. A separator between side-by-side panels is vertical
const separatorValues = (): PTAttrs => {
  const size = sizes[gutterIndex++];
  return {
    "aria-label": "Resize panels",
    "aria-orientation": vertical() ? "horizontal" : "vertical",
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": Number.isFinite(size) ? Math.round(size!) : undefined,
  };
};

// the user's listener for a PrimeVue event, for example `onResizeend`
const callListener = (name: string, event: SplitterResizeEndEvent) => {
  const listener = attrs[name];
  for (const fn of Array.isArray(listener) ? listener : [listener]) if (typeof fn === "function") fn(event);
};

// PrimeVue 4.5.5 moves the wrong way with the keys. This listener runs first, on the
// gutter (capture phase), resizes the panels and stops the event before PrimeVue
let minSizes: number[] = [];
const resizeKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
const gutterKeys = (): PTAttrs => ({
  onKeydownCapture: (event: KeyboardEvent) => {
    if (!resizeKeys.includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    const result = resizeByKey(event.key, event.currentTarget as HTMLElement, {
      vertical: vertical(),
      step: Number(attrValue(attrs, "step") ?? 5),
      gutterSize: Number(attrValue(attrs, "gutterSize") ?? 4),
      minSizes,
    });
    if (!result) return;
    // PrimeVue does not render again, so the handle gets its new value here
    (event.target as HTMLElement).setAttribute("aria-valuenow", String(Math.round(result.sizes[result.index]!)));
    callListener("onResize", { originalEvent: event, sizes: result.sizes });
    callListener("onResizeend", { originalEvent: event, sizes: result.sizes });
  },
  // PrimeVue ends a resize at each keyup, with its old sizes
  onKeyupCapture: (event: KeyboardEvent) => {
    if (resizeKeys.includes(event.key)) event.stopPropagation();
  },
});

const pt = useWrapperPT<KwSplitterSection, SplitterProps, Partial<SplitterState & SplitterContext>>(
  "splitter",
  () => props.pt,
  splitterSections,
  { root: readSizes, gutter: gutterKeys, gutterHandle: separatorValues },
);

// PrimeVue reads the panels from the slot. The wrapper reads their minSize there too
const defaultSlot = () => {
  const nodes = slots.default?.() ?? [];
  minSizes = panelMinSizes(nodes);
  return nodes;
};

const render = () => h(Splitter, { ...attrs, unstyled: true, pt, ref: splitter }, { default: defaultSlot });
</script>

<template>
  <component :is="render" />
</template>
