<script setup lang="ts">
import { ref } from "vue";
import KwInputOtp from "./KwInputOtp.vue";

const box = "flex flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const code = ref("");
</script>

<template>
  <Story title="KwInputOtp">
    <Variant title="Basic">
      <div :class="box">
        <KwInputOtp v-model="code" integer-only aria-label="Verification code" />
        <KwInputOtp :length="6" integer-only aria-label="Code, 6 digits" />
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ code }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwInputOtp aria-label="Invalid" invalid model-value="12" />
        <KwInputOtp aria-label="Masked" mask model-value="1234" />
        <KwInputOtp aria-label="Filled" variant="filled" />
        <KwInputOtp aria-label="Disabled" disabled model-value="12" />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwInputOtp aria-label="Small" size="small" model-value="12" />
        <KwInputOtp aria-label="Normal" model-value="12" />
        <KwInputOtp aria-label="Large" size="large" model-value="12" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInputOtp v-model="code" aria-label="Verification code" />
    </Variant>
  </Story>
</template>
