<script setup lang="ts">
import { ref } from "vue";
import KwInputText from "./KwInputText.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const name = ref("");
</script>

<template>
  <Story title="KwInputText">
    <Variant title="Basic">
      <div :class="box">
        <label for="it-name" class="text-kw-body-sm font-semibold">Name</label>
        <KwInputText id="it-name" v-model="name" placeholder="Jane Doe" />
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ name }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwInputText aria-label="Filled" variant="filled" placeholder="Filled" />
        <KwInputText aria-label="Invalid" invalid model-value="not-an-email" />
        <KwInputText aria-label="Disabled" disabled model-value="Disabled" />
        <KwInputText aria-label="Fluid" fluid placeholder="Fluid: full width" />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwInputText aria-label="Small" size="small" placeholder="Small" />
        <KwInputText aria-label="Normal" placeholder="Normal" />
        <KwInputText aria-label="Large" size="large" placeholder="Large" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInputText aria-label="Name" placeholder="Name" />
    </Variant>
  </Story>
</template>
