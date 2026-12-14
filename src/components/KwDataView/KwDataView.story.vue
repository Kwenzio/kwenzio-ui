<script setup lang="ts">
import { PackageOpen } from "@lucide/vue";
import { ref } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwEmptyState from "../KwEmptyState/KwEmptyState.vue";
import KwSelectButton from "../KwSelectButton/KwSelectButton.vue";
import KwTag from "../KwTag/KwTag.vue";
import KwDataView from "./KwDataView.vue";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { id: 1, name: "Standing desk", category: "Furniture", price: 420, inStock: true },
  { id: 2, name: "Desk lamp", category: "Lighting", price: 45, inStock: true },
  { id: 3, name: "Office chair", category: "Furniture", price: 260, inStock: false },
  { id: 4, name: "Monitor arm", category: "Accessories", price: 85, inStock: true },
  { id: 5, name: "Cable tray", category: "Accessories", price: 30, inStock: true },
  { id: 6, name: "Bookshelf", category: "Furniture", price: 140, inStock: false },
  { id: 7, name: "Floor lamp", category: "Lighting", price: 95, inStock: true },
  { id: 8, name: "Footrest", category: "Accessories", price: 40, inStock: true },
];

const box = "max-w-3xl bg-kw-bg p-kw-4";
// story-only item styles: the list and grid slots are the user's markup
const row = "flex items-center justify-between gap-kw-4 px-kw-4 py-kw-3";
const card = "flex flex-col gap-kw-2 rounded-kw-md border border-kw-border bg-kw-surface p-kw-4";
const price = (value: number) => `$${value}`;

const layout = ref<"list" | "grid">("grid");
const sortOrder = ref(1);
</script>

<template>
  <Story title="KwDataView">
    <Variant title="List">
      <div :class="box">
        <KwDataView :value="products.slice(0, 4)" data-key="id">
          <template #list="{ items }">
            <ul class="m-0 list-none divide-y divide-kw-border p-0">
              <li v-for="item in items as Product[]" :key="item.id" :class="row">
                <span>{{ item.name }}</span>
                <span class="text-kw-fg-muted">{{ price(item.price) }}</span>
              </li>
            </ul>
          </template>
        </KwDataView>
      </div>
    </Variant>

    <Variant title="Grid and layout switch">
      <div :class="box">
        <KwDataView :value="products" :layout="layout" data-key="id">
          <template #header>
            <div class="flex items-center justify-between gap-kw-4">
              <span class="font-semibold">Products</span>
              <KwSelectButton v-model="layout" :options="['list', 'grid']" :allow-empty="false" aria-label="Layout" />
            </div>
          </template>
          <template #list="{ items }">
            <ul class="m-0 list-none divide-y divide-kw-border p-0">
              <li v-for="item in items as Product[]" :key="item.id" :class="row">
                <span>{{ item.name }}</span>
                <span class="text-kw-fg-muted">{{ price(item.price) }}</span>
              </li>
            </ul>
          </template>
          <template #grid="{ items }">
            <ul class="m-0 grid list-none grid-cols-2 gap-kw-4 p-kw-4 sm:grid-cols-4">
              <li v-for="item in items as Product[]" :key="item.id" :class="card">
                <span class="text-kw-body-sm text-kw-fg-muted">{{ item.category }}</span>
                <span class="font-semibold">{{ item.name }}</span>
                <span>{{ price(item.price) }}</span>
                <KwTag :value="item.inStock ? 'In stock' : 'Sold out'" :severity="item.inStock ? 'success' : 'warn'" />
              </li>
            </ul>
          </template>
        </KwDataView>
      </div>
    </Variant>

    <Variant title="Paginator and sort">
      <!-- 2 paginators: their <nav> landmarks are "Pagination, top" and "Pagination, bottom" -->
      <div :class="box">
        <KwDataView :value="products" paginator :rows="3" paginator-position="both" sort-field="price" :sort-order="sortOrder" data-key="id">
          <template #header>
            <KwButton :label="sortOrder === 1 ? 'Price: low to high' : 'Price: high to low'" size="small" severity="secondary" @click="sortOrder = -sortOrder" />
          </template>
          <template #list="{ items }">
            <ul class="m-0 list-none divide-y divide-kw-border p-0">
              <li v-for="item in items as Product[]" :key="item.id" :class="row">
                <span>{{ item.name }}</span>
                <span class="text-kw-fg-muted">{{ price(item.price) }}</span>
              </li>
            </ul>
          </template>
        </KwDataView>
      </div>
    </Variant>

    <Variant title="Empty">
      <div :class="box">
        <KwDataView :value="[]">
          <template #empty>
            <KwEmptyState title="No products yet" description="Products that you add show here." :heading-level="3">
              <template #icon><PackageOpen :size="48" :stroke-width="1.5" aria-hidden="true" /></template>
            </KwEmptyState>
          </template>
        </KwDataView>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwDataView
          :value="products.slice(0, 3)"
          data-key="id"
          :pt="{ root: { class: 'rounded-kw-lg border border-kw-border bg-kw-surface' }, header: { class: 'font-semibold' } }"
        >
          <template #header>Recently viewed</template>
          <template #list="{ items }">
            <ul class="m-0 list-none p-0">
              <li v-for="item in items as Product[]" :key="item.id" :class="row">{{ item.name }}</li>
            </ul>
          </template>
        </KwDataView>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwDataView :value="products" paginator :rows="3" data-key="id">
          <template #list="{ items }">
            <ul class="m-0 list-none divide-y divide-kw-border p-0">
              <li v-for="item in items as Product[]" :key="item.id" :class="row">
                <span>{{ item.name }}</span>
                <span class="text-kw-fg-muted">{{ price(item.price) }}</span>
              </li>
            </ul>
          </template>
        </KwDataView>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwDataView :value="products" paginator :rows="3" data-key="id">
        <template #list="{ items }">
          <ul>
            <li v-for="item in items as Product[]" :key="item.id">{{ item.name }}, {{ price(item.price) }}</li>
          </ul>
        </template>
      </KwDataView>
    </Variant>
  </Story>
</template>
