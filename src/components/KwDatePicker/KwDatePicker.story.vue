<script setup lang="ts">
import { ref } from "vue";
import KwDatePicker from "./KwDatePicker.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const date = ref<Date>();
const button = ref<Date>();
const range = ref<Date[]>();
const inline = ref(new Date());
const time = ref<Date>();
const month = ref<Date>();
const today = new Date();
const minDate = new Date(today.getFullYear(), today.getMonth(), 3);
</script>

<template>
  <Story title="KwDatePicker">
    <Variant title="Basic">
      <div :class="box">
        <label for="dp-date" class="text-kw-body-sm font-semibold">Start date</label>
        <KwDatePicker v-model="date" input-id="dp-date" placeholder="Choose a date" class="w-72" />
      </div>
    </Variant>

    <Variant title="Icons, clear, range">
      <div :class="box">
        <KwDatePicker v-model="button" show-icon show-clear placeholder="Button" aria-label="Button" class="w-72" />
        <KwDatePicker v-model="button" show-icon icon-display="input" placeholder="Icon in the field" aria-label="Icon" class="w-72" />
        <KwDatePicker v-model="range" selection-mode="range" :manual-input="false" show-button-bar placeholder="Range" aria-label="Range" class="w-72" />
      </div>
    </Variant>

    <Variant title="Inline">
      <div :class="box">
        <KwDatePicker v-model="inline" inline show-week :min-date="minDate" aria-label="Date" />
      </div>
    </Variant>

    <Variant title="Time, month, year">
      <div :class="box">
        <KwDatePicker v-model="time" show-time hour-format="12" placeholder="Date and time" aria-label="Date and time" class="w-72" />
        <KwDatePicker v-model="time" time-only placeholder="Time" aria-label="Time" class="w-72" />
        <KwDatePicker v-model="month" view="month" date-format="mm/yy" placeholder="Month" aria-label="Month" class="w-72" />
        <KwDatePicker v-model="month" view="year" date-format="yy" placeholder="Year" aria-label="Year" class="w-72" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwDatePicker size="small" show-icon placeholder="Small" aria-label="Small" class="w-72" />
        <KwDatePicker size="large" show-icon placeholder="Large" aria-label="Large" class="w-72" />
        <KwDatePicker variant="filled" placeholder="Filled" aria-label="Filled" class="w-72" />
        <KwDatePicker invalid show-icon placeholder="Invalid" aria-label="Invalid" class="w-72" />
        <KwDatePicker disabled show-icon placeholder="Disabled" aria-label="Disabled" class="w-72" />
        <KwDatePicker fluid show-icon placeholder="Fluid" aria-label="Fluid" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwDatePicker v-model="button" show-icon show-clear placeholder="اختر تاريخًا" aria-label="تاريخ" class="w-72" />
        <KwDatePicker v-model="inline" inline aria-label="تاريخ" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwDatePicker v-model="inline" inline aria-label="Date" />
    </Variant>
  </Story>
</template>
