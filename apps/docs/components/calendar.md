<script setup lang="ts">
import { ref } from "vue";

const value = ref("2026-09-17");

function onInput(e: CustomEvent<{ value: string }>) {
  value.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const value = ref("2026-09-17"); function onInput(e: CustomEvent<{ value: string }>) { value.value = e.detail.value } -->
<gk-calendar :value="value" @input="onInput"></gk-calendar>
<p>Value: {{ value }}</p>`,
  disabled: `<gk-calendar disabled value="2026-09-17"></gk-calendar>`,
};
</script>

# Calendar

Calendar shows a month grid on the page. `value` is an ISO date `YYYY-MM-DD`. Use the header arrows to change months, then click a day to commit.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <div style="display:grid;gap:0.75rem;max-width:20rem">
    <gk-calendar :value="value" @input="onInput"></gk-calendar>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
  <gk-calendar disabled value="2026-09-17"></gk-calendar>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `locale` | `'en' \| 'zh-TW'` | document language |
| `disabled` | `boolean` | `false` |

`value` is ISO `YYYY-MM-DD` or empty. Invalid values keep the previous date. In Vue, set boolean false with camelCase property bindings such as `.disabled="false"`.

### Events

| Name | Description |
|------|-------------|
| `input` | Day selected; bubbles; `composed: true`; `detail.value` is `YYYY-MM-DD` |
| `change` | Same commit as `input` |
