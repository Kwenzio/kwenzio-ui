<script setup lang="ts">
import { ref } from "vue";
import KwPassword from "./KwPassword.vue";

const box = "flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
const password = ref("");
</script>

<template>
  <Story title="KwPassword">
    <Variant title="Basic">
      <!-- type to see the strength meter. Tab to the eye icon, then Enter or Space -->
      <div :class="box">
        <label for="pw-new" class="text-kw-body-sm font-semibold">New password</label>
        <KwPassword v-model="password" input-id="pw-new" toggle-mask :input-props="{ autocomplete: 'new-password' }" />
        <KwPassword aria-label="No meter" :feedback="false" toggle-mask show-clear model-value="secret" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwPassword aria-label="Invalid" invalid :feedback="false" model-value="123" toggle-mask />
        <KwPassword aria-label="Filled" variant="filled" :feedback="false" toggle-mask />
        <KwPassword aria-label="Disabled" disabled :feedback="false" model-value="secret" />
        <KwPassword aria-label="Fluid" fluid :feedback="false" toggle-mask />
      </div>
    </Variant>

    <Variant title="Sizes">
      <div :class="box">
        <KwPassword aria-label="Small" size="small" :feedback="false" toggle-mask />
        <KwPassword aria-label="Normal" :feedback="false" toggle-mask />
        <KwPassword aria-label="Large" size="large" :feedback="false" toggle-mask />
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwPassword
          v-model="password"
          aria-label="Password"
          toggle-mask
          :pt="{ meterLabel: { class: 'data-[p~=strong]:bg-kw-accent!' }, maskIcon: { class: 'text-kw-primary!' } }"
        />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwPassword aria-label="كلمة المرور" toggle-mask show-clear model-value="secret" :feedback="false" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwPassword v-model="password" aria-label="Password" toggle-mask />
    </Variant>
  </Story>
</template>
