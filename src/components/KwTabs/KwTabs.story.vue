<script setup lang="ts">
import { ref } from "vue";
import KwTab from "./KwTab.vue";
import KwTabList from "./KwTabList.vue";
import KwTabPanel from "./KwTabPanel.vue";
import KwTabPanels from "./KwTabPanels.vue";
import KwTabs from "./KwTabs.vue";

const box = "flex flex-col items-stretch gap-kw-8 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const tab = ref("overview");
const many = Array.from({ length: 20 }, (_, i) => `Tab ${i + 1}`);
</script>

<template>
  <Story title="KwTabs">
    <Variant title="Basic">
      <div :class="box">
        <KwTabs v-model:value="tab">
          <KwTabList>
            <KwTab value="overview">Overview</KwTab>
            <KwTab value="billing">Billing</KwTab>
            <KwTab value="members">Members</KwTab>
            <KwTab value="audit" disabled>Audit log</KwTab>
          </KwTabList>
          <KwTabPanels>
            <KwTabPanel value="overview">Your workspace at a glance.</KwTabPanel>
            <KwTabPanel value="billing">Plan, invoices and payment method.</KwTabPanel>
            <KwTabPanel value="members">People who can see this workspace.</KwTabPanel>
            <KwTabPanel value="audit">Every change, with who and when.</KwTabPanel>
          </KwTabPanels>
        </KwTabs>
      </div>
    </Variant>

    <Variant title="Scrollable">
      <div :class="[box, 'max-w-xl']">
        <KwTabs value="Tab 1" scrollable>
          <KwTabList>
            <KwTab v-for="name in many" :key="name" :value="name">{{ name }}</KwTab>
          </KwTabList>
          <KwTabPanels>
            <KwTabPanel v-for="name in many" :key="name" :value="name">Content of {{ name }}.</KwTabPanel>
          </KwTabPanels>
        </KwTabs>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="[box, 'max-w-xl']">
        <KwTabs value="Tab 1" scrollable>
          <KwTabList>
            <KwTab v-for="name in many" :key="name" :value="name">{{ name }}</KwTab>
          </KwTabList>
          <KwTabPanels>
            <KwTabPanel v-for="name in many" :key="name" :value="name">Content of {{ name }}.</KwTabPanel>
          </KwTabPanels>
        </KwTabs>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwTabs v-model:value="tab">
        <KwTabList>
          <KwTab value="overview">Overview</KwTab>
          <KwTab value="billing">Billing</KwTab>
        </KwTabList>
        <KwTabPanels>
          <KwTabPanel value="overview">Your workspace at a glance.</KwTabPanel>
          <KwTabPanel value="billing">Plan, invoices and payment method.</KwTabPanel>
        </KwTabPanels>
      </KwTabs>
    </Variant>
  </Story>
</template>
