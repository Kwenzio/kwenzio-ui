<script setup lang="ts">
import { ref } from "vue";
import KwTextarea from "./KwTextarea.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const note = ref("");
</script>

<template>
  <Story title="KwTextarea">
    <Variant title="Basic">
      <div :class="box">
        <label for="ta-note" class="text-kw-body-sm font-semibold">Note</label>
        <KwTextarea id="ta-note" v-model="note" rows="4" placeholder="Write a note" />
        <span class="text-kw-body-sm text-kw-fg-muted">{{ note.length }} characters</span>
      </div>
    </Variant>

    <Variant title="Auto resize">
      <div :class="box">
        <KwTextarea aria-label="Comment" auto-resize rows="2" placeholder="Type more lines: the field grows" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwTextarea aria-label="Filled" variant="filled" rows="2" placeholder="Filled" />
        <KwTextarea aria-label="Invalid" invalid rows="2" model-value="Too short" />
        <KwTextarea aria-label="Disabled" disabled rows="2" model-value="Disabled" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwTextarea aria-label="Note" rows="3" placeholder="Note" />
    </Variant>
  </Story>
</template>
