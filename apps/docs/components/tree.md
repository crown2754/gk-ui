<script setup lang="ts">
import { ref } from "vue";

const data = [
  {
    key: "fruit",
    label: "Fruit",
    children: [
      { key: "apple", label: "Apple" },
      { key: "pear", label: "Pear", disabled: true },
    ],
  },
  {
    key: "veg",
    label: "Vegetable",
    children: [{ key: "carrot", label: "Carrot" }],
  },
];

const selected = ref("");
const checked = ref<string[]>([]);

function onSelect(e: Event) {
  selected.value = (e as CustomEvent<{ key: string }>).detail.key;
}
function onCheck(e: Event) {
  checked.value = (e as CustomEvent<{ checkedKeys: string[] }>).detail.checkedKeys;
}

const codes = {
  basic: `<gk-tree :data.prop="data" default-expand-all @select="onSelect"></gk-tree>`,
  check: `<gk-tree checkable :data.prop="data" default-expand-all @check-change="onCheck"></gk-tree>`,
};
</script>

# Tree

Tree shows nested nodes. Expand a branch, select a node, or check nodes when `checkable` is set. Checking a parent checks its enabled descendants.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Pass <code>data</code> as a property. Each node has <code>key</code>, <code>label</code>, and optional <code>children</code> and <code>disabled</code>. <code>select</code> fires with the chosen key. Disabled nodes cannot be selected.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-tree :data.prop="data" default-expand-all @select="onSelect"></gk-tree>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">Selected: {{ selected || "—" }}</div>
  </div>
</DemoCard>

<DemoCard title="Checkable" :code="codes.check">
  <template #description>
    <code>checkable</code> adds a checkbox to each node. A parent is checked when every enabled descendant is checked, and indeterminate when only some are. <code>check-change</code> reports <code>checkedKeys</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-tree checkable :data.prop="data" default-expand-all @check-change="onCheck"></gk-tree>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">Checked: {{ checked.join(", ") || "—" }}</div>
  </div>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `data` | `GkTreeNode[]` | `[]` |
| `checkable` | `boolean` | `false` |
| `defaultExpandAll` (attr `default-expand-all`) | `boolean` | `false` |
| `expandedKeys` (attr `expanded-keys`) | `string[]` | `[]` |
| `checkedKeys` (attr `checked-keys`) | `string[]` | `[]` |
| `selectedKey` (attr `selected-key`) | `string` | `''` |

`data`, `expandedKeys`, and `checkedKeys` accept JSON attributes. Prefer properties.

### GkTreeNode

| Field | Type | Description |
|-------|------|-------------|
| `key` | `string` | Unique key |
| `label` | `string` | Visible text |
| `disabled` | `boolean` | Cannot be selected or checked |
| `children` | `GkTreeNode[]` | Nested nodes |

### Events

| Event | Detail | Description |
|-------|--------|-------------|
| `select` | `{ key, node }` | A node was selected |
| `expand-change` | `{ key, expanded, expandedKeys }` | A branch was expanded or collapsed |
| `check-change` | `{ key, checked, checkedKeys }` | A checkbox changed |

### Accessibility

- The root is `role="tree"` and each node is `role="treeitem"`.
- Branches expose `aria-expanded`.
- Expand controls and node labels are real buttons.
