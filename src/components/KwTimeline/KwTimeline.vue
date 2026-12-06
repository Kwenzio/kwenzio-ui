<script setup lang="ts">
import Timeline, { type TimelineContext, type TimelineProps, type TimelineSlots } from "primevue/timeline";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { timelineSections, type KwTimelineProps, type KwTimelineSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Timeline>
const props = defineProps<KwTimelineProps>();
const slots = defineSlots<Partial<TimelineSlots>>();

const pt = useWrapperPT<KwTimelineSection, TimelineProps, Partial<TimelineContext>>("timeline", () => props.pt, timelineSections);
</script>

<template>
  <Timeline unstyled :pt="pt">
    <!-- forward only the slots that the user gives. All have the same scope -->
    <template v-if="slots.content" #content="scope"><slot name="content" v-bind="scope" /></template>
    <template v-if="slots.opposite" #opposite="scope"><slot name="opposite" v-bind="scope" /></template>
    <template v-if="slots.marker" #marker="scope"><slot name="marker" v-bind="scope" /></template>
    <template v-if="slots.connector" #connector="scope"><slot name="connector" v-bind="scope" /></template>
  </Timeline>
</template>
