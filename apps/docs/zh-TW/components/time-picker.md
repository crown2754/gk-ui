<script setup lang="ts">
import { ref } from "vue";

const value = ref("08:30:00");
const hmValue = ref("09:15");

function onInput(e: CustomEvent<{ value: string }>) {
  value.value = e.detail.value;
}

function onHmInput(e: CustomEvent<{ value: string }>) {
  hmValue.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const value = ref("08:30:00"); function onInput(e: CustomEvent<{ value: string }>) { value.value = e.detail.value } -->
<gk-time-picker :value="value" @input="onInput" clearable></gk-time-picker>
<p>Value: {{ value }}</p>`,
  hm: `<!-- host: const hmValue = ref("09:15"); function onHmInput(e: CustomEvent<{ value: string }>) { hmValue.value = e.detail.value } -->
<gk-time-picker format="HH:mm" :value="hmValue" @input="onHmInput"></gk-time-picker>`,
  size: `<gk-time-picker size="sm" placeholder="小"></gk-time-picker>
<gk-time-picker size="md" placeholder="中"></gk-time-picker>
<gk-time-picker size="lg" placeholder="大"></gk-time-picker>`,
  disabled: `<gk-time-picker disabled value="08:30:00"></gk-time-picker>`,
};
</script>

# Time Picker 時間選擇

選擇時鐘時間。預設值格式為 `HH:mm:ss`。設定 `format="HH:mm"` 可省略秒。觸發器對齊 Input 尺寸；面板 portal 到 `document.body`，並使用淺色表面。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <template #description>
    綁定 <code>value</code>，並聽 <code>input</code> 的 <code>e.detail.value</code>。點選時、分、秒即提交。
  </template>
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-time-picker :value="value" @input="onInput" clearable></gk-time-picker>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="時與分" :code="codes.hm">
  <template #description>
    <code>format="HH:mm"</code> 以 <code>HH:mm</code> 儲存，並隱藏秒欄。
  </template>
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-time-picker format="HH:mm" :value="hmValue" @input="onHmInput"></gk-time-picker>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ hmValue || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-time-picker size="sm" placeholder="小"></gk-time-picker>
    <gk-time-picker size="md" placeholder="中"></gk-time-picker>
    <gk-time-picker size="lg" placeholder="大"></gk-time-picker>
  </div>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <gk-time-picker disabled value="08:30:00"></gk-time-picker>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `format` | `'HH:mm:ss' \| 'HH:mm'` | `'HH:mm:ss'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `clearable` | `boolean` | `false` |
| `round` | `boolean` | `false` |
| `status` | `'success' \| 'warning' \| 'error' \| ''` | `''` |
| `open` | `boolean` | `false` |

`value` 為 `HH:mm:ss`（`format="HH:mm"` 時為 `HH:mm`）或空字串。無效值會保留上一個有效時間。在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.clearable="false"`。

### Events

| Name | Description |
|------|-------------|
| `input` | 值變更；bubbles；`composed: true`；`detail.value` 為時間字串 |
| `change` | 與 `input` 相同的提交時機 |
| `gk-open-change` | 面板開關；`detail: { open: boolean }` |
