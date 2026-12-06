<script setup lang="ts">
import { ref } from "vue";
import KwToggleButton from "./KwToggleButton.vue";

const box = "flex flex-wrap items-center gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const bold = ref(false);
</script>

<template>
  <Story title="KwToggleButton">
    <Variant title="Basic">
      <div :class="box">
        <KwToggleButton v-model="bold" on-label="Bold: on" off-label="Bold: off" />
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ bold }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwToggleButton on-label="On" off-label="Off" />
        <KwToggleButton :model-value="true" on-label="On" off-label="Off" />
        <KwToggleButton invalid on-label="On" off-label="Invalid" />
        <KwToggleButton disabled on-label="On" off-label="Disabled" />
        <KwToggleButton disabled :model-value="true" on-label="Disabled" off-label="Off" />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwToggleButton size="small" on-label="Small" off-label="Small" />
        <KwToggleButton on-label="Normal" off-label="Normal" />
        <KwToggleButton size="large" on-label="Large" off-label="Large" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwToggleButton v-model="bold" on-label="Bold: on" off-label="Bold: off" />
    </Variant>
  </Story>
</template>
