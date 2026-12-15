<script setup lang="ts">
import { Heart } from "@lucide/vue";
import { ref } from "vue";
import KwRating from "./KwRating.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const stars = ref(3);
</script>

<template>
  <Story title="KwRating">
    <Variant title="Basic">
      <!-- Tab to the stars, then the arrow keys -->
      <div :class="box">
        <KwRating v-model="stars" />
        <span class="text-kw-body-sm text-kw-fg-muted">Rating: {{ stars }}</span>
        <KwRating :model-value="7" :stars="10" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwRating :model-value="4" readonly />
        <KwRating :model-value="2" disabled />
      </div>
    </Variant>

    <Variant title="Custom icons">
      <div :class="box">
        <KwRating v-model="stars">
          <template #onicon><Heart class="size-[1.25em] fill-current" aria-hidden="true" /></template>
          <template #officon><Heart class="size-[1.25em]" aria-hidden="true" /></template>
        </KwRating>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwRating v-model="stars" :pt="{ option: { class: 'data-[p~=active]:text-kw-warning!' } }" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwRating v-model="stars" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwRating v-model="stars" />
    </Variant>
  </Story>
</template>
