<script setup lang="ts">
import { ref } from "vue";
import KwCheckbox from "./KwCheckbox.vue";

const box = "flex flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-body text-kw-fg";
const row = "flex items-center gap-kw-2";
const terms = ref(false);
const plans = ref<string[]>(["pro"]);
</script>

<template>
  <Story title="KwCheckbox">
    <Variant title="Basic">
      <div :class="box">
        <div :class="row">
          <KwCheckbox v-model="terms" input-id="cb-terms" binary />
          <label for="cb-terms">I accept the terms</label>
        </div>
        <div v-for="p in ['free', 'pro', 'team']" :key="p" :class="row">
          <KwCheckbox v-model="plans" :input-id="`cb-${p}`" name="plans" :value="p" />
          <label :for="`cb-${p}`">Plan: {{ p }}</label>
        </div>
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ terms }} {{ plans }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <div :class="row"><KwCheckbox input-id="cb-s1" binary /><label for="cb-s1">Unchecked</label></div>
        <div :class="row"><KwCheckbox input-id="cb-s2" binary :model-value="true" /><label for="cb-s2">Checked</label></div>
        <div :class="row"><KwCheckbox input-id="cb-s3" binary indeterminate /><label for="cb-s3">Indeterminate</label></div>
        <div :class="row"><KwCheckbox input-id="cb-s4" binary invalid /><label for="cb-s4">Invalid</label></div>
        <div :class="row"><KwCheckbox input-id="cb-s5" binary variant="filled" /><label for="cb-s5">Filled</label></div>
        <div :class="row"><KwCheckbox input-id="cb-s6" binary disabled /><label for="cb-s6">Disabled</label></div>
        <div :class="row"><KwCheckbox input-id="cb-s7" binary disabled :model-value="true" /><label for="cb-s7">Disabled, checked</label></div>
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <div :class="row"><KwCheckbox input-id="cb-sm" binary size="small" :model-value="true" /><label for="cb-sm" class="text-kw-body-sm">Small</label></div>
        <div :class="row"><KwCheckbox input-id="cb-md" binary :model-value="true" /><label for="cb-md">Normal</label></div>
        <div :class="row"><KwCheckbox input-id="cb-lg" binary size="large" :model-value="true" /><label for="cb-lg" class="text-kw-body-lg">Large</label></div>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <div :class="row"><KwCheckbox input-id="cb-rtl" binary :model-value="true" /><label for="cb-rtl">أوافق على الشروط</label></div>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <div>
        <KwCheckbox v-model="terms" input-id="cb-plain" binary />
        <label for="cb-plain">I accept the terms</label>
      </div>
    </Variant>
  </Story>
</template>
