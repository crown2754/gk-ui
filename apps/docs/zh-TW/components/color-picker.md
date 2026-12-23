<script setup lang="ts">
import { ref } from "vue";

const value = ref("#18a058");
const presets = ["#d03050", "#f0a020", "#18a058", "#2080f0", "#1f2225"];

function onInput(e: CustomEvent<{ value: string }>) {
  value.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const value = ref("#18a058"); function onInput(e: CustomEvent<{ value: string }>) { value.value = e.detail.value } -->
<gk-color-picker :value="value" @input="onInput"></gk-color-picker>
<p>Value: {{ value }}</p>`,
  presets: `<!-- host: const presets = ["#d03050", "#f0a020", "#18a058", "#2080f0", "#1f2225"] -->
<gk-color-picker value="#2080f0" :presets="presets"></gk-color-picker>`,
  disabled: `<gk-color-picker disabled value="#d03050"></gk-color-picker>`,
};
</script>

# Color Picker 顏色選擇

以十六進位色碼儲存顏色，例如 `#18a058`。觸發器顯示色票與目前值。面板包含原生選色、hex 欄位與預設色，並 portal 到 `document.body`。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-color-picker :value="value" @input="onInput"></gk-color-picker>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="預設色" :code="codes.presets">
  <template #description>
    以字串陣列屬性綁定 <code>presets</code>。
  </template>
  <gk-color-picker value="#2080f0" :presets="presets"></gk-color-picker>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <gk-color-picker disabled value="#d03050"></gk-color-picker>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `presets` | `string[]` | 內建色盤 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `status` | `'success' \| 'warning' \| 'error' \| ''` | `''` |
| `open` | `boolean` | `false` |

`value` 接受 `#RGB` 或 `#RRGGBB`，並正規化為小寫 `#rrggbb`。無效文字會保留上一個顏色。在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.disabled="false"`。

### Events

| Name | Description |
|------|-------------|
| `input` | 值變更；bubbles；`composed: true`；`detail.value` 為 hex 字串 |
| `change` | 與 `input` 相同的提交時機 |
| `gk-open-change` | 面板開關；`detail: { open: boolean }` |
