<script setup lang="ts">
import { ref } from "vue";

const value = ref("");
const options = ["Apple", "Apricot", "Banana", "Pear"];
const labeled = [
  { value: "apple", label: "Apple" },
  { value: "pear", label: "Pear" },
];

function onInput(e: CustomEvent<{ value: string }>) {
  value.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const value = ref(""); const options = ["Apple", "Apricot", "Banana", "Pear"]; function onInput(e: CustomEvent<{ value: string }>) { value.value = e.detail.value } -->
<gk-auto-complete :value="value" :options="options" placeholder="水果" @input="onInput"></gk-auto-complete>
<p>Value: {{ value }}</p>`,
  labeled: `<!-- host: const labeled = [{ value: "apple", label: "Apple" }, { value: "pear", label: "Pear" }] -->
<gk-auto-complete :options="labeled" placeholder="選擇水果"></gk-auto-complete>`,
  disabled: `<gk-auto-complete disabled placeholder="停用"></gk-auto-complete>`,
};
</script>

# AutoComplete 自動完成

帶本機建議清單的文字欄。`options` 可以是字串或 `{ value, label }`。輸入會過濾清單；點選列會提交 `value`。清單 portal 到 `document.body`。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <div style="display:grid;gap:0.75rem;max-width:18rem">
    <gk-auto-complete :value="value" :options="options" placeholder="水果" @input="onInput"></gk-auto-complete>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="值與標籤" :code="codes.labeled">
  <gk-auto-complete :options="labeled" placeholder="選擇水果"></gk-auto-complete>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <gk-auto-complete disabled placeholder="停用"></gk-auto-complete>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `options` | `string[] \| { value: string; label: string }[]` | `[]` |
| `placeholder` | `string` | `''` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | `boolean` | `false` |
| `status` | `'success' \| 'warning' \| 'error' \| ''` | `''` |
| `open` | `boolean` | `false` |

請以屬性綁定 `options`。在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.disabled="false"`。

### Events

| Name | Description |
|------|-------------|
| `input` | 輸入文字或選取值；bubbles；`composed: true`；`detail.value` |
| `change` | 選取選項；`detail.value` |
| `search` | 輸入時查詢變更；`detail.value` |
| `gk-open-change` | 清單開關；`detail: { open: boolean }` |
