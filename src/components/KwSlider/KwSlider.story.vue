<script setup lang="ts">
import { ref } from "vue";
import KwSlider from "./KwSlider.vue";

const box = "flex max-w-sm flex-col gap-kw-6 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const volume = ref(40);
const price = ref([20, 80]);
</script>

<template>
  <Story title="KwSlider">
    <Variant title="Basic">
      <!-- Tab to a handle, then the arrow keys, Page Up, Page Down, Home or End -->
      <div :class="box">
        <KwSlider v-model="volume" aria-label="Volume" />
        <span class="text-kw-body-sm text-kw-fg-muted">Volume: {{ volume }}</span>
        <KwSlider v-model="price" range aria-label="Price" />
        <span class="text-kw-body-sm text-kw-fg-muted">Price: {{ price[0] }} to {{ price[1] }}</span>
        <KwSlider :model-value="50" :step="10" aria-label="Step 10" />
      </div>
    </Variant>

    <Variant title="Vertical">
      <div class="flex gap-kw-8 bg-kw-bg p-kw-4">
        <KwSlider v-model="volume" orientation="vertical" aria-label="Volume" />
        <KwSlider v-model="price" range orientation="vertical" aria-label="Price" />
      </div>
    </Variant>

    <Variant title="Disabled">
      <div :class="box">
        <KwSlider :model-value="30" disabled aria-label="Disabled" />
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwSlider
          v-model="volume"
          aria-label="Volume"
          :pt="{ range: { class: 'bg-kw-accent!' }, handle: { class: 'border-kw-accent!' } }"
        />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwSlider v-model="volume" aria-label="الصوت" />
        <KwSlider v-model="price" range aria-label="السعر" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwSlider v-model="volume" aria-label="Volume" />
    </Variant>
  </Story>
</template>
