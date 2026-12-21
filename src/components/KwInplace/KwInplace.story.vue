<script setup lang="ts">
import { Check, Pencil, X } from "@lucide/vue";
import { ref } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwInplace from "./KwInplace.vue";

const box = "flex max-w-lg flex-col items-start gap-kw-4 bg-kw-bg p-kw-4 font-kw-body text-kw-body text-kw-fg";

// the saved name, and the draft that the input edits
const company = ref("Acme Inc.");
const draft = ref(company.value);
const save = (close: () => void) => {
  company.value = draft.value.trim() || company.value;
  close();
};

const active = ref(false);
</script>

<template>
  <Story title="KwInplace">
    <Variant title="Basic">
      <!-- Tab to the text, then Enter or Space. Escape closes -->
      <div :class="box">
        <KwInplace @open="draft = company">
          <template #display>
            {{ company }}
            <Pencil class="size-[1em] text-kw-fg-muted" aria-hidden="true" />
          </template>
          <template #content="{ closeCallback }">
            <KwInputText v-model="draft" aria-label="Company name" @keydown.enter="save(closeCallback)" />
            <KwButton aria-label="Save" @click="save(closeCallback)">
              <template #icon="scope"><Check v-bind="scope" aria-hidden="true" /></template>
            </KwButton>
            <KwButton aria-label="Cancel" severity="secondary" text @click="closeCallback">
              <template #icon="scope"><X v-bind="scope" aria-hidden="true" /></template>
            </KwButton>
          </template>
        </KwInplace>
      </div>
    </Variant>

    <Variant title="v-model:active">
      <div :class="box">
        <KwInplace v-model:active="active">
          <template #display>Show the API key</template>
          <template #content>
            <code>kw_test_51Hx…a9F2</code>
          </template>
        </KwInplace>
        <KwButton :label="active ? 'Hide' : 'Show'" size="small" severity="secondary" @click="active = !active" />
      </div>
    </Variant>

    <Variant title="Disabled">
      <div :class="box">
        <KwInplace disabled>
          <template #display>Acme Inc. (read only)</template>
          <template #content><KwInputText aria-label="Company name" /></template>
        </KwInplace>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwInplace :pt="{ display: { class: 'border border-dashed border-kw-border-strong' } }">
          <template #display>Add a description</template>
          <template #content><KwInputText aria-label="Description" placeholder="Description" /></template>
        </KwInplace>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwInplace>
          <template #display>
            شركة أكمي
            <Pencil class="size-[1em] text-kw-fg-muted" aria-hidden="true" />
          </template>
          <template #content="{ closeCallback }">
            <KwInputText aria-label="اسم الشركة" model-value="شركة أكمي" />
            <KwButton label="حفظ" @click="closeCallback" />
          </template>
        </KwInplace>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInplace>
        <template #display>Acme Inc.</template>
        <template #content="{ closeCallback }">
          <input aria-label="Company name" value="Acme Inc." />
          <button type="button" @click="closeCallback">Save</button>
        </template>
      </KwInplace>
    </Variant>
  </Story>
</template>
