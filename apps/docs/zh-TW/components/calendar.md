<script setup lang="ts">
import { ref } from "vue";

const value = ref("2026-09-17");

function onInput(e: CustomEvent<{ value: string }>) {
  value.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const value = ref("2026-09-17"); function onInput(e: CustomEvent<{ value: string }>) { value.value = e.detail.value } -->
<gk-calendar locale="zh-TW" :value="value" @input="onInput"></gk-calendar>
<p>Value: {{ value }}</p>`,
  disabled: `<gk-calendar locale="zh-TW" disabled value="2026-09-17"></gk-calendar>`,
};
</script>

# Calendar 日曆

在頁面上顯示月份格線。`value` 為 ISO 日期 `YYYY-MM-DD`。用標題列箭頭切換月份，再點選日期提交。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <div style="display:grid;gap:0.75rem;max-width:20rem">
    <gk-calendar locale="zh-TW" :value="value" @input="onInput"></gk-calendar>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <gk-calendar locale="zh-TW" disabled value="2026-09-17"></gk-calendar>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `locale` | `'en' \| 'zh-TW'` | 文件語言 |
| `disabled` | `boolean` | `false` |

`value` 為 ISO `YYYY-MM-DD` 或空字串。無效值會保留上一個日期。在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.disabled="false"`。

### Events

| Name | Description |
|------|-------------|
| `input` | 選取日期；bubbles；`composed: true`；`detail.value` 為 `YYYY-MM-DD` |
| `change` | 與 `input` 相同的提交時機 |
