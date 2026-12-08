<script setup lang="ts">
import { ref } from "vue";
import KwInputMask from "./KwInputMask.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const phone = ref("");
</script>

<template>
  <Story title="KwInputMask">
    <Variant title="Basic">
      <div :class="box">
        <label for="im-phone" class="text-kw-body-sm font-semibold">Phone</label>
        <KwInputMask id="im-phone" v-model="phone" mask="(999) 999-9999" placeholder="(555) 123-4567" />
        <KwInputMask aria-label="Date" mask="99/99/9999" placeholder="dd/mm/yyyy" slot-char="dd/mm/yyyy" />
        <KwInputMask aria-label="Serial" mask="a*-999-a999" placeholder="ab-123-c456" />
        <span class="text-kw-body-sm text-kw-fg-muted">Phone: {{ phone }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwInputMask aria-label="Invalid" invalid mask="999" />
        <KwInputMask aria-label="Filled" variant="filled" mask="999" />
        <KwInputMask aria-label="Disabled" disabled mask="999" model-value="123" />
        <KwInputMask aria-label="Fluid" fluid mask="999" />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwInputMask aria-label="Small" size="small" mask="999" placeholder="Small" />
        <KwInputMask aria-label="Normal" mask="999" placeholder="Normal" />
        <KwInputMask aria-label="Large" size="large" mask="999" placeholder="Large" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInputMask v-model="phone" aria-label="Phone" mask="(999) 999-9999" />
    </Variant>
  </Story>
</template>
