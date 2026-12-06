<script setup lang="ts">
import { ref } from "vue";
import KwSelectButton from "./KwSelectButton.vue";

const box = "flex flex-col items-start gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const options = ["Monthly", "Yearly", "Lifetime"];
const billing = ref("Monthly");
const days = ref<string[]>(["Mon"]);
</script>

<template>
  <Story title="KwSelectButton">
    <Variant title="Basic">
      <div :class="box">
        <span id="sb-billing" class="text-kw-body-sm font-semibold">Billing</span>
        <KwSelectButton v-model="billing" :options="options" aria-labelledby="sb-billing" />
        <KwSelectButton v-model="days" :options="['Mon', 'Tue', 'Wed']" multiple aria-labelledby="sb-billing" />
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ billing }} {{ days }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwSelectButton :options="options" invalid />
        <KwSelectButton :options="options" model-value="Yearly" disabled />
        <KwSelectButton :options="[{ label: 'Free', value: 'f' }, { label: 'Pro', value: 'p', off: true }]" option-label="label" option-value="value" option-disabled="off" model-value="f" />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwSelectButton :options="options" model-value="Monthly" size="small" />
        <KwSelectButton :options="options" model-value="Monthly" />
        <KwSelectButton :options="options" model-value="Monthly" size="large" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwSelectButton :options="['شهري', 'سنوي']" model-value="شهري" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwSelectButton v-model="billing" :options="options" />
    </Variant>
  </Story>
</template>
