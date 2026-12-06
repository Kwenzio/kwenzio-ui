<script setup lang="ts">
import KwProgressSpinner from "./KwProgressSpinner.vue";
</script>

<template>
  <Story title="KwProgressSpinner">
    <Variant title="Basic">
      <div class="flex items-center gap-kw-4 bg-kw-bg p-kw-4">
        <KwProgressSpinner aria-label="Loading" />
        <KwProgressSpinner aria-label="Loading" stroke-width="6" :pt="{ root: { class: 'size-kw-5!' } }" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwProgressSpinner aria-label="Loading" />
    </Variant>
  </Story>
</template>
