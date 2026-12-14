<script setup lang="ts">
import { File, Folder, FolderOpen } from "@lucide/vue";
import type { TreeExpandedKeys, TreeSelectionKeys } from "primevue/tree";
import type { TreeNode } from "primevue/treenode";
import { ref } from "vue";
import KwTree from "./KwTree.vue";

const box = "flex max-w-sm flex-col gap-kw-4 bg-kw-bg p-kw-4 font-kw-body text-kw-body text-kw-fg";

const files: TreeNode[] = [
  {
    key: "docs",
    label: "Documents",
    children: [
      {
        key: "work",
        label: "Work",
        children: [
          { key: "report", label: "Q3 report.pdf" },
          { key: "budget", label: "Budget 2027.xlsx" },
        ],
      },
      { key: "home", label: "Home", children: [{ key: "lease", label: "Lease.pdf" }] },
    ],
  },
  {
    key: "pics",
    label: "Pictures",
    children: [
      { key: "trip", label: "Trip to Mombasa.jpg" },
      { key: "logo", label: "Logo.svg" },
    ],
  },
  { key: "notes", label: "Notes.txt" },
];

const expanded = ref<TreeExpandedKeys>({ docs: true });
const single = ref<TreeSelectionKeys>({ report: true });
const multiple = ref<TreeSelectionKeys>({});
const checked = ref<TreeSelectionKeys>({ report: { checked: true, partialChecked: false } });

// lazy children: each folder loads its files when it opens
const lazy = ref<TreeNode[]>([
  { key: "a", label: "Invoices", leaf: false },
  { key: "b", label: "Contracts", leaf: false },
]);
const loadChildren = (node: TreeNode) => {
  if (node.children) return;
  node.loading = true;
  setTimeout(() => {
    node.children = [1, 2, 3].map((n) => ({ key: `${node.key}-${n}`, label: `${node.label} ${n}.pdf` }));
    node.loading = false;
    lazy.value = [...lazy.value];
  }, 1000);
};

const loading = ref(true);

const rtlFiles: TreeNode[] = [
  { key: "docs", label: "المستندات", children: [{ key: "r", label: "التقرير.pdf" }] },
  { key: "notes", label: "ملاحظات.txt" },
];
</script>

<template>
  <Story title="KwTree">
    <Variant title="Basic">
      <!-- Tab into the tree. Up and Down move, Right opens, Left closes or goes to the parent -->
      <div :class="box">
        <KwTree v-model:expanded-keys="expanded" :value="files" aria-label="Files">
          <template #nodeicon="{ node, class: iconClass }">
            <component
              :is="node.children ? (expanded[node.key] ? FolderOpen : Folder) : File"
              :class="iconClass"
              class="size-4"
              aria-hidden="true"
            />
          </template>
        </KwTree>
      </div>
    </Variant>

    <Variant title="Single selection">
      <div :class="box">
        <KwTree v-model:selection-keys="single" :value="files" selection-mode="single" aria-label="Files" />
        <p class="text-kw-body-sm text-kw-fg-muted">Selected: {{ Object.keys(single).join(", ") || "none" }}</p>
      </div>
    </Variant>

    <Variant title="Multiple selection">
      <!-- each click adds or removes a node -->
      <div :class="box">
        <KwTree v-model:selection-keys="multiple" :value="files" selection-mode="multiple" aria-label="Files" />
        <p class="text-kw-body-sm text-kw-fg-muted">Selected: {{ Object.keys(multiple).join(", ") || "none" }}</p>
      </div>
    </Variant>

    <Variant title="Checkbox">
      <div :class="box">
        <KwTree v-model:selection-keys="checked" :value="files" selection-mode="checkbox" aria-label="Files" />
      </div>
    </Variant>

    <Variant title="Filter">
      <div :class="box">
        <KwTree :value="files" filter filter-mode="lenient" filter-placeholder="Search files" aria-label="Files" />
      </div>
    </Variant>

    <Variant title="Lazy and loading">
      <div :class="box">
        <KwTree :value="lazy" loading-mode="icon" aria-label="Archive" @node-expand="loadChildren" />
        <KwTree :value="files" :loading="loading" aria-label="Files" />
        <label class="flex items-center gap-kw-2"><input v-model="loading" type="checkbox" /> Loading</label>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwTree
          :value="files"
          aria-label="Files"
          :pt="{
            root: { class: 'rounded-kw-lg border border-kw-border p-kw-2' },
            nodeLabel: ({ state }) => ({ class: state.leaf ? 'text-kw-fg-muted' : 'font-semibold' }),
          }"
        />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwTree :value="rtlFiles" selection-mode="checkbox" aria-label="الملفات" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwTree :value="files" selection-mode="checkbox" filter aria-label="Files" />
    </Variant>
  </Story>
</template>
