<script setup lang="ts">
import { ref } from "vue";
import KwPaginator from "./KwPaginator.vue";

const box = "flex flex-col items-stretch gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const first = ref(0);
const rows = ref(10);
</script>

<template>
  <Story title="KwPaginator">
    <Variant title="Basic">
      <div :class="box">
        <KwPaginator v-model:first="first" :rows="10" :total-records="120" />
      </div>
    </Variant>

    <Variant title="Rows and report">
      <div :class="box">
        <KwPaginator
          v-model:first="first"
          v-model:rows="rows"
          :total-records="120"
          :rows-per-page-options="[10, 20, 50]"
          template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink RowsPerPageDropdown"
          current-page-report-template="{first} to {last} of {totalRecords}"
        />
        <KwPaginator
          v-model:first="first"
          :rows="10"
          :total-records="120"
          template="PrevPageLink JumpToPageDropdown NextPageLink"
        />
        <KwPaginator v-model:first="first" :rows="10" :total-records="120" template="PrevPageLink JumpToPageInput NextPageLink" />
      </div>
    </Variant>

    <Variant title="Start and end">
      <div :class="box">
        <KwPaginator v-model:first="first" :rows="10" :total-records="120" template="PrevPageLink PageLinks NextPageLink">
          <template #start>Orders</template>
          <template #end>120 total</template>
        </KwPaginator>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwPaginator v-model:first="first" :rows="10" :total-records="120" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwPaginator v-model:first="first" :rows="10" :total-records="120" />
    </Variant>
  </Story>
</template>
