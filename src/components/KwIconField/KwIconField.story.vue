<script setup lang="ts">
import KwInputIcon from "../KwInputIcon/KwInputIcon.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwIconField from "./KwIconField.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
</script>

<template>
  <Story title="KwIconField">
    <Variant title="Start and end">
      <div :class="box">
        <KwIconField>
          <KwInputIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </KwInputIcon>
          <KwInputText aria-label="Search" placeholder="Search" />
        </KwIconField>
        <KwIconField>
          <KwInputText aria-label="Email" placeholder="Email" />
          <KwInputIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          </KwInputIcon>
        </KwIconField>
        <KwIconField>
          <KwInputIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </KwInputIcon>
          <KwInputText aria-label="Search, small" size="small" placeholder="Small, both sides" />
          <KwInputIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></svg>
          </KwInputIcon>
        </KwIconField>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwIconField>
          <KwInputIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </KwInputIcon>
          <KwInputText aria-label="بحث" placeholder="بحث" />
        </KwIconField>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwIconField>
        <KwInputIcon>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </KwInputIcon>
        <KwInputText aria-label="Search" placeholder="Search" />
      </KwIconField>
    </Variant>
  </Story>
</template>
