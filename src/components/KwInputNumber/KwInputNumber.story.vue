<script setup lang="ts">
import { ref } from "vue";
import KwInputNumber from "./KwInputNumber.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const seats = ref(5);
</script>

<template>
  <Story title="KwInputNumber">
    <Variant title="Basic">
      <div :class="box">
        <label for="in-seats" class="text-kw-body-sm font-semibold">Seats</label>
        <KwInputNumber v-model="seats" input-id="in-seats" :min="1" :max="50" />
        <KwInputNumber aria-label="Price" :model-value="1250" mode="currency" currency="USD" locale="en-US" />
        <KwInputNumber aria-label="Discount" :model-value="12" suffix=" %" show-clear />
        <span class="text-kw-body-sm text-kw-fg-muted">Seats: {{ seats }}</span>
      </div>
    </Variant>

    <Variant title="Buttons">
      <div :class="box">
        <KwInputNumber v-model="seats" aria-label="Stacked" show-buttons :min="0" />
        <KwInputNumber v-model="seats" aria-label="Stacked, clear" show-buttons show-clear :min="0" />
        <KwInputNumber v-model="seats" aria-label="Horizontal" show-buttons button-layout="horizontal" :min="0" />
        <KwInputNumber v-model="seats" aria-label="Vertical" show-buttons button-layout="vertical" :min="0" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwInputNumber aria-label="Invalid" invalid :model-value="0" show-buttons />
        <KwInputNumber aria-label="Filled" variant="filled" :model-value="3" />
        <KwInputNumber aria-label="Disabled" disabled :model-value="3" show-buttons />
        <KwInputNumber aria-label="Fluid" fluid :model-value="3" show-buttons />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwInputNumber aria-label="Small" size="small" :model-value="1" show-buttons />
        <KwInputNumber aria-label="Normal" :model-value="2" show-buttons />
        <KwInputNumber aria-label="Large" size="large" :model-value="3" show-buttons />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwInputNumber aria-label="Stacked" :model-value="5" show-buttons show-clear />
        <KwInputNumber aria-label="Horizontal" :model-value="5" show-buttons button-layout="horizontal" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInputNumber v-model="seats" aria-label="Seats" show-buttons />
    </Variant>
  </Story>
</template>
