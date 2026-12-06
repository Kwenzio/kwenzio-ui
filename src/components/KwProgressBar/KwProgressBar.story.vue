<script setup lang="ts">
import { ref } from "vue";
import KwProgressBar from "./KwProgressBar.vue";

const box = "flex max-w-md flex-col gap-kw-4 bg-kw-bg p-kw-4";
const value = ref(40);
</script>

<template>
  <Story title="KwProgressBar">
    <Variant title="Determinate">
      <div :class="box">
        <KwProgressBar :value="value" aria-label="Upload" />
        <KwProgressBar :value="value" :show-value="false" aria-label="Upload" />
      </div>
      <template #controls>
        <HstSlider v-model="value" title="Value" :min="0" :max="100" />
      </template>
    </Variant>

    <Variant title="Indeterminate">
      <div :class="box">
        <KwProgressBar mode="indeterminate" aria-label="Loading" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwProgressBar :value="60" aria-label="رفع" />
        <KwProgressBar mode="indeterminate" aria-label="تحميل" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwProgressBar :value="40" aria-label="Upload" />
    </Variant>
  </Story>
</template>
