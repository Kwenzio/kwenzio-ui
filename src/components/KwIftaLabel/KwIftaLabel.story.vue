<script setup lang="ts">
import KwInputText from "../KwInputText/KwInputText.vue";
import KwTextarea from "../KwTextarea/KwTextarea.vue";
import KwIftaLabel from "./KwIftaLabel.vue";

const box = "flex max-w-sm flex-col gap-kw-4 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
</script>

<template>
  <Story title="KwIftaLabel">
    <Variant title="Basic">
      <div :class="box">
        <KwIftaLabel>
          <KwInputText id="ifta-email" placeholder="jane@example.com" fluid />
          <label for="ifta-email">Email</label>
        </KwIftaLabel>
        <KwIftaLabel>
          <KwTextarea id="ifta-notes" rows="3" fluid />
          <label for="ifta-notes">Notes</label>
        </KwIftaLabel>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwIftaLabel>
          <KwInputText id="ifta-invalid" invalid model-value="not-an-email" fluid />
          <label for="ifta-invalid">Invalid</label>
        </KwIftaLabel>
        <KwIftaLabel>
          <KwInputText id="ifta-disabled" disabled model-value="Disabled" fluid />
          <label for="ifta-disabled">Disabled</label>
        </KwIftaLabel>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwIftaLabel>
          <KwInputText id="ifta-rtl" fluid />
          <label for="ifta-rtl">الاسم</label>
        </KwIftaLabel>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwIftaLabel>
        <KwInputText id="ifta-plain" />
        <label for="ifta-plain">Email</label>
      </KwIftaLabel>
    </Variant>
  </Story>
</template>
