<script setup lang="ts">
import { Minus, Plus } from "@lucide/vue";
import KwAccordion from "./KwAccordion.vue";
import KwAccordionContent from "./KwAccordionContent.vue";
import KwAccordionHeader from "./KwAccordionHeader.vue";
import KwAccordionPanel from "./KwAccordionPanel.vue";

const box = "flex max-w-xl flex-col items-stretch gap-kw-8 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const faq = [
  { value: "0", q: "Can I change my plan later?", a: "Yes. The new price starts at the next invoice." },
  { value: "1", q: "Do you offer a free trial?", a: "Every plan has a 14-day trial. No card is needed." },
  { value: "2", q: "How do I export my data?", a: "Open Settings, then Export. You get a CSV file." },
];
</script>

<template>
  <Story title="KwAccordion">
    <Variant title="Basic">
      <div :class="box">
        <KwAccordion value="0">
          <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value">
            <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
            <KwAccordionContent>{{ item.a }}</KwAccordionContent>
          </KwAccordionPanel>
        </KwAccordion>
      </div>
    </Variant>

    <Variant title="Multiple, disabled, icons">
      <div :class="box">
        <KwAccordion :value="['0', '1']" multiple>
          <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value" :disabled="item.value === '2'">
            <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
            <KwAccordionContent>{{ item.a }}</KwAccordionContent>
          </KwAccordionPanel>
        </KwAccordion>
        <KwAccordion>
          <template #expandicon="scope"><Plus v-bind="scope" /></template>
          <template #collapseicon="scope"><Minus v-bind="scope" /></template>
          <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value">
            <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
            <KwAccordionContent>{{ item.a }}</KwAccordionContent>
          </KwAccordionPanel>
        </KwAccordion>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwAccordion value="0">
          <KwAccordionPanel value="0">
            <KwAccordionHeader>هل يمكنني تغيير خطتي؟</KwAccordionHeader>
            <KwAccordionContent>نعم، يبدأ السعر الجديد مع الفاتورة التالية.</KwAccordionContent>
          </KwAccordionPanel>
          <KwAccordionPanel value="1">
            <KwAccordionHeader>هل توجد فترة تجريبية؟</KwAccordionHeader>
            <KwAccordionContent>كل خطة لها فترة تجريبية مدتها 14 يومًا.</KwAccordionContent>
          </KwAccordionPanel>
        </KwAccordion>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwAccordion value="0">
        <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value">
          <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
          <KwAccordionContent>{{ item.a }}</KwAccordionContent>
        </KwAccordionPanel>
      </KwAccordion>
    </Variant>
  </Story>
</template>
