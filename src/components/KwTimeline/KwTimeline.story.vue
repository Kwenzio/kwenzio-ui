<script setup lang="ts">
import { Check } from "@lucide/vue";
import KwTimeline from "./KwTimeline.vue";

const box = "flex flex-col items-stretch gap-kw-8 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const events = [
  { status: "Ordered", date: "06/12 10:30" },
  { status: "Processing", date: "06/12 14:00" },
  { status: "Shipped", date: "07/12 16:15" },
  { status: "Delivered", date: "08/12 10:00" },
];
</script>

<template>
  <Story title="KwTimeline">
    <Variant title="Vertical">
      <div :class="box">
        <KwTimeline :value="events">
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
        <KwTimeline :value="events">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
      </div>
    </Variant>

    <Variant title="Align">
      <div :class="box">
        <KwTimeline :value="events" align="right">
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
        <KwTimeline :value="events" align="alternate">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
      </div>
    </Variant>

    <Variant title="Horizontal">
      <div :class="box">
        <KwTimeline :value="events" layout="horizontal" align="top">
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
        <KwTimeline :value="events" layout="horizontal" align="alternate">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
      </div>
    </Variant>

    <Variant title="Custom marker">
      <div :class="box">
        <KwTimeline :value="events">
          <template #marker="{ index }">
            <span
              class="flex size-6 items-center justify-center rounded-full text-kw-body-xs"
              :class="index < 2 ? 'bg-kw-primary text-kw-on-primary' : 'border-2 border-kw-border bg-kw-bg'"
            >
              <Check v-if="index < 2" class="size-3.5" aria-hidden="true" />
            </span>
          </template>
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwTimeline :value="events" align="alternate">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </KwTimeline>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwTimeline :value="events">
        <template #opposite="{ item }">{{ item.date }}</template>
        <template #content="{ item }">{{ item.status }}</template>
      </KwTimeline>
    </Variant>
  </Story>
</template>
