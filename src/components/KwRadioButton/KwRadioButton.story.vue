<script setup lang="ts">
import { ref } from "vue";
import KwRadioButton from "./KwRadioButton.vue";

const box = "flex flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-body text-kw-fg";
const row = "flex items-center gap-kw-2";
const plan = ref("pro");
</script>

<template>
  <Story title="KwRadioButton">
    <Variant title="Basic">
      <div :class="box">
        <fieldset class="flex flex-col gap-kw-3">
          <legend class="mb-kw-2 font-semibold">Plan</legend>
        <div v-for="p in ['free', 'pro', 'team']" :key="p" :class="row">
          <KwRadioButton v-model="plan" :input-id="`rb-${p}`" name="plan" :value="p" />
          <label :for="`rb-${p}`">{{ p }}</label>
        </div>
        </fieldset>
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ plan }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <div :class="row"><KwRadioButton input-id="rb-s1" name="s1" value="a" /><label for="rb-s1">Unchecked</label></div>
        <div :class="row"><KwRadioButton input-id="rb-s2" name="s2" value="a" model-value="a" /><label for="rb-s2">Checked</label></div>
        <div :class="row"><KwRadioButton input-id="rb-s3" name="s3" value="a" invalid /><label for="rb-s3">Invalid</label></div>
        <div :class="row"><KwRadioButton input-id="rb-s4" name="s4" value="a" variant="filled" /><label for="rb-s4">Filled</label></div>
        <div :class="row"><KwRadioButton input-id="rb-s5" name="s5" value="a" disabled /><label for="rb-s5">Disabled</label></div>
        <div :class="row"><KwRadioButton input-id="rb-s6" name="s6" value="a" model-value="a" disabled /><label for="rb-s6">Disabled, checked</label></div>
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <div :class="row"><KwRadioButton input-id="rb-sm" name="sz1" value="a" model-value="a" size="small" /><label for="rb-sm" class="text-kw-body-sm">Small</label></div>
        <div :class="row"><KwRadioButton input-id="rb-md" name="sz2" value="a" model-value="a" /><label for="rb-md">Normal</label></div>
        <div :class="row"><KwRadioButton input-id="rb-lg" name="sz3" value="a" model-value="a" size="large" /><label for="rb-lg" class="text-kw-body-lg">Large</label></div>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <div :class="row"><KwRadioButton input-id="rb-rtl" name="rtl" value="a" model-value="a" /><label for="rb-rtl">الخطة</label></div>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <div>
        <KwRadioButton v-model="plan" input-id="rb-plain" name="plain" value="pro" />
        <label for="rb-plain">Pro</label>
      </div>
    </Variant>
  </Story>
</template>
