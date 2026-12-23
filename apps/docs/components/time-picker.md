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
  size: `<gk-time-picker size="sm" placeholder="Small"></gk-time-picker>
<gk-time-picker size="md" placeholder="Medium"></gk-time-picker>
<gk-time-picker size="lg" placeholder="Large"></gk-time-picker>`,
  disabled: `<gk-time-picker disabled value="08:30:00"></gk-time-picker>`,
};
</script>

# Time Picker

Time Picker selects a clock time. The default value format is `HH:mm:ss`. Set `format="HH:mm"` to omit seconds. The trigger matches Input sizing; the panel portals to `document.body` and uses a light surface.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Bind <code>value</code> and listen for <code>input</code> with <code>e.detail.value</code>. Click an hour, minute, and second to commit.
  </template>
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-time-picker :value="value" @input="onInput" clearable></gk-time-picker>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="Hours and minutes" :code="codes.hm">
  <template #description>
    <code>format="HH:mm"</code> stores <code>HH:mm</code> and hides the second column.
  </template>
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-time-picker format="HH:mm" :value="hmValue" @input="onHmInput"></gk-time-picker>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ hmValue || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="Size" :code="codes.size">
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-time-picker size="sm" placeholder="Small"></gk-time-picker>
    <gk-time-picker size="md" placeholder="Medium"></gk-time-picker>
    <gk-time-picker size="lg" placeholder="Large"></gk-time-picker>
  </div>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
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

`value` is `HH:mm:ss` (or `HH:mm` when `format="HH:mm"`) or empty. Invalid values keep the previous valid time. In Vue, set boolean false with camelCase property bindings such as `.clearable="false"`.

### Events

| Name | Description |
|------|-------------|
| `input` | Value changed; bubbles; `composed: true`; `detail.value` is the time string |
| `change` | Same commits as `input` |
| `gk-open-change` | Panel open state; `detail: { open: boolean }` |
