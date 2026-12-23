<script setup lang="ts">
import { ref } from "vue";

const data = [
  {
    key: "fruit",
    label: "水果",
    children: [
      { key: "apple", label: "蘋果" },
      { key: "pear", label: "梨子", disabled: true },
    ],
  },
  {
    key: "veg",
    label: "蔬菜",
    children: [{ key: "carrot", label: "胡蘿蔔" }],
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

# Tree 樹狀

Tree 顯示巢狀節點。可以展開分支、選取節點；設定 `checkable` 後也可以勾選。勾選父節點會一併勾選可勾選的子孫。

## 示範

<DemoCard title="基本" :code="codes.basic">
  <template #description>
    以 property 傳入 <code>data</code>。每個節點有 <code>key</code>、<code>label</code>，以及可選的 <code>children</code> 與 <code>disabled</code>。<code>select</code> 會帶上選到的 key。停用的節點不能選取。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-tree :data.prop="data" default-expand-all @select="onSelect"></gk-tree>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">已選：{{ selected || "—" }}</div>
  </div>
</DemoCard>

<DemoCard title="可勾選" :code="codes.check">
  <template #description>
    <code>checkable</code> 會在每個節點加上核取方塊。所有可勾選的子孫都勾選時，父節點為勾選；只勾一部分時為半選。<code>check-change</code> 會回報 <code>checkedKeys</code>。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-tree checkable :data.prop="data" default-expand-all @check-change="onCheck"></gk-tree>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">已勾選：{{ checked.join("、") || "—" }}</div>
  </div>
</DemoCard>

## API

### 屬性

| 屬性 | 型別 | 預設值 |
|------|------|---------|
| `data` | `GkTreeNode[]` | `[]` |
| `checkable` | `boolean` | `false` |
| `defaultExpandAll`（attr `default-expand-all`） | `boolean` | `false` |
| `expandedKeys`（attr `expanded-keys`） | `string[]` | `[]` |
| `checkedKeys`（attr `checked-keys`） | `string[]` | `[]` |
| `selectedKey`（attr `selected-key`） | `string` | `''` |

`data`、`expandedKeys` 與 `checkedKeys` 可用 JSON attribute 傳入。建議改用 property。

### GkTreeNode

| 欄位 | 型別 | 說明 |
|-------|------|-------------|
| `key` | `string` | 唯一鍵 |
| `label` | `string` | 顯示文字 |
| `disabled` | `boolean` | 不可選取或勾選 |
| `children` | `GkTreeNode[]` | 子節點 |

### 事件

| 事件 | 內容 | 說明 |
|-------|--------|-------------|
| `select` | `{ key, node }` | 選取了節點 |
| `expand-change` | `{ key, expanded, expandedKeys }` | 展開或收合分支 |
| `check-change` | `{ key, checked, checkedKeys }` | 核取方塊變更 |

### 無障礙

- 根節點為 `role="tree"`，每個節點為 `role="treeitem"`。
- 分支帶有 `aria-expanded`。
- 展開控制與節點名稱都是真正的按鈕。
