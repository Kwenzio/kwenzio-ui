<script setup lang="ts">
import { ref } from "vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwFieldset from "./KwFieldset.vue";

const box = "flex max-w-lg flex-col gap-kw-4 bg-kw-bg p-kw-4";
const collapsed = ref(false);
</script>

<template>
  <Story title="KwFieldset">
    <Variant title="Basic">
      <div :class="box">
        <KwFieldset legend="Billing address">
          <div class="flex flex-col gap-kw-3">
            <KwInputText aria-label="Street" placeholder="Street" fluid />
            <KwInputText aria-label="City" placeholder="City" fluid />
          </div>
        </KwFieldset>
      </div>
    </Variant>

    <Variant title="Toggleable">
      <!-- Tab to the legend button, then Enter or Space -->
      <div :class="box">
        <KwFieldset v-model:collapsed="collapsed" legend="Advanced settings" toggleable>
          <p class="m-0 font-kw-body text-kw-body">These settings change how invoices are sent.</p>
        </KwFieldset>
        <KwFieldset legend="Notes" toggleable collapsed>
          <p class="m-0 font-kw-body text-kw-body">Notes for the team.</p>
        </KwFieldset>
        <span class="font-kw-body text-kw-body-sm text-kw-fg-muted">First fieldset collapsed: {{ collapsed }}</span>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwFieldset legend="Billing address" :pt="{ root: { class: 'bg-kw-surface' }, legendLabel: { class: 'text-kw-primary' } }">
          <p class="m-0 font-kw-body text-kw-body">A filled fieldset with a primary legend.</p>
        </KwFieldset>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwFieldset legend="عنوان الفواتير" toggleable>
          <p class="m-0 font-kw-body text-kw-body">الشارع والمدينة.</p>
        </KwFieldset>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwFieldset legend="Billing address" toggleable>
        <p>Street and city.</p>
      </KwFieldset>
    </Variant>
  </Story>
</template>
