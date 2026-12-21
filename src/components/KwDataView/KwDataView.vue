<script setup lang="ts">
import DataView, { type DataViewProps, type DataViewSlots, type DataViewState } from "primevue/dataview";
import { usePrimeVue } from "primevue/config";
import { h, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { attrValue } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { usePaginatorPT } from "../KwPaginator/usePaginatorPT";
import { dataViewSections, type KwDataViewProps, type KwDataViewSection } from "./types";

// the render function passes the attributes to <DataView> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwDataViewProps>();
const slots = defineSlots<Partial<DataViewSlots>>();
const attrs = useAttrs();
const primevue = usePrimeVue();

// PrimeVue's locale has no names for 2 paginators: Kwenzio reads these aria keys
const ariaLabel = (key: string, fallback: string) =>
  (primevue.config.locale?.aria as Record<string, string | undefined> | undefined)?.[key] ?? fallback;

// DataView renders its own PrimeVue Paginator, with no icon slots. It gets the
// KwPaginator styles, and its icons (PrimeVue's, not Lucide) flip in RTL
const flip = (): PTAttrs => ({ class: "rtl:-scale-x-100" });
const icons = { firstIcon: flip, prevIcon: flip, nextIcon: flip, lastIcon: flip };
const named = (label: () => string) => usePaginatorPT(() => undefined, { ...icons, paginatorContainer: () => ({ "aria-label": label() }) }).pt;

const paginatorPT = usePaginatorPT(() => undefined, icons).pt;
const topPaginatorPT = named(() => ariaLabel("paginationTop", "Pagination, top"));
const bottomPaginatorPT = named(() => ariaLabel("paginationBottom", "Pagination, bottom"));

// 2 <nav> landmarks need different names. DataView renders its root, then the
// top paginator, then the bottom one, and calls `pcPaginator` for each paginator
let paginatorIndex = 0;
const resetIndex = (): PTAttrs => {
  paginatorIndex = 0;
  return {};
};
const pcPaginator = () => {
  if (attrValue(attrs, "paginatorPosition") !== "both") return paginatorPT;
  return paginatorIndex++ === 0 ? topPaginatorPT : bottomPaginatorPT;
};

const pt = {
  ...useWrapperPT<KwDataViewSection, DataViewProps, DataViewState>("dataView", () => props.pt, dataViewSections, {
    root: resetIndex,
  }),
  pcPaginator,
};

const render = () => h(DataView, { ...attrs, unstyled: true, pt }, { ...(slots as DataViewSlots) });
</script>

<template>
  <component :is="render" />
</template>
