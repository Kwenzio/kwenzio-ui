<script setup lang="ts">
import { ref } from "vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwTextarea from "../KwTextarea/KwTextarea.vue";
import KwFloatLabel from "./KwFloatLabel.vue";

const box = "flex max-w-sm flex-col gap-kw-6 bg-kw-bg p-kw-4 pt-kw-6 font-kw-body text-kw-fg";
const variants = ["over", "in", "on"] as const;
const email = ref("");
</script>

<template>
  <Story title="KwFloatLabel">
    <Variant title="Variants">
      <div :class="box">
        <KwFloatLabel v-for="v in variants" :key="v" :variant="v">
          <KwInputText :id="`fl-${v}`" fluid />
          <label :for="`fl-${v}`">Variant: {{ v }}</label>
        </KwFloatLabel>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwFloatLabel>
          <KwInputText id="fl-email" v-model="email" fluid />
          <label for="fl-email">Email</label>
        </KwFloatLabel>
        <KwFloatLabel variant="on">
          <KwInputText id="fl-invalid" invalid model-value="not-an-email" fluid />
          <label for="fl-invalid">Invalid</label>
        </KwFloatLabel>
        <KwFloatLabel variant="in">
          <KwInputText id="fl-disabled" disabled fluid />
          <label for="fl-disabled">Disabled</label>
        </KwFloatLabel>
        <KwFloatLabel variant="in">
          <KwTextarea id="fl-notes" rows="3" fluid />
          <label for="fl-notes">Notes</label>
        </KwFloatLabel>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwFloatLabel v-for="v in variants" :key="v" :variant="v">
          <KwInputText :id="`fl-rtl-${v}`" fluid />
          <label :for="`fl-rtl-${v}`">الاسم</label>
        </KwFloatLabel>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwFloatLabel>
        <KwInputText id="fl-plain" />
        <label for="fl-plain">Email</label>
      </KwFloatLabel>
    </Variant>
  </Story>
</template>
