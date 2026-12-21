<script setup lang="ts">
import { Settings } from "@lucide/vue";
import { ref } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwPanel from "./KwPanel.vue";

const box = "flex max-w-lg flex-col gap-kw-4 bg-kw-bg p-kw-4";
const collapsed = ref(false);
</script>

<template>
  <Story title="KwPanel">
    <Variant title="Basic">
      <div :class="box">
        <KwPanel header="Revenue">
          <p class="m-0">Revenue grew 12% this month. Most of the growth came from annual plans.</p>
        </KwPanel>
      </div>
    </Variant>

    <Variant title="Toggleable">
      <!-- Tab to the button, then Enter or Space -->
      <div :class="box">
        <KwPanel v-model:collapsed="collapsed" header="Revenue" toggleable>
          <p class="m-0">Revenue grew 12% this month.</p>
        </KwPanel>
        <KwPanel header="Churn" toggleable collapsed>
          <p class="m-0">Churn fell to 2.1%.</p>
        </KwPanel>
        <span class="font-kw-body text-kw-body-sm text-kw-fg-muted">First panel collapsed: {{ collapsed }}</span>
      </div>
    </Variant>

    <Variant title="Icons and footer">
      <div :class="box">
        <KwPanel header="Team" toggleable>
          <template #icons>
            <KwButton aria-label="Team settings" severity="secondary" text rounded>
              <template #icon="scope"><Settings v-bind="scope" aria-hidden="true" /></template>
            </KwButton>
          </template>
          <p class="m-0">5 members, 2 invitations.</p>
          <template #footer>
            <KwButton label="Invite" size="small" />
          </template>
        </KwPanel>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwPanel header="Revenue" :pt="{ root: { class: 'bg-kw-bg!' }, title: { class: 'text-kw-body-lg!' } }">
          <p class="m-0">A smaller title on the page background.</p>
        </KwPanel>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwPanel header="الإيرادات" toggleable>
          <p class="m-0">نمت الإيرادات هذا الشهر.</p>
        </KwPanel>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwPanel header="Revenue" toggleable>
        <p>Revenue grew 12% this month.</p>
      </KwPanel>
    </Variant>
  </Story>
</template>
