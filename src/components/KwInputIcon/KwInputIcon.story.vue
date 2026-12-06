<script setup lang="ts">
import KwIconField from "../KwIconField/KwIconField.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwInputIcon from "./KwInputIcon.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
</script>

<template>
  <!-- KwInputIcon works only in a KwIconField. See the KwIconField story for more -->
  <Story title="KwInputIcon">
    <Variant title="In an icon field">
      <div :class="box">
        <KwIconField>
          <KwInputIcon :pt="{ root: { class: 'text-kw-primary' } }">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          </KwInputIcon>
          <KwInputText aria-label="Username" model-value="jane" />
        </KwIconField>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInputIcon>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
      </KwInputIcon>
    </Variant>
  </Story>
</template>
