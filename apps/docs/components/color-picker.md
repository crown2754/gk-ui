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

# Color Picker

Color Picker stores a hex color such as `#18a058`. The trigger shows a swatch and the current value. The panel includes a native color control, a hex field, and presets. The panel portals to `document.body`.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <div style="display:grid;gap:0.75rem;max-width:16rem">
    <gk-color-picker :value="value" @input="onInput"></gk-color-picker>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="Presets" :code="codes.presets">
  <template #description>
    Bind <code>presets</code> as a string array property.
  </template>
  <gk-color-picker value="#2080f0" :presets="presets"></gk-color-picker>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
  <gk-color-picker disabled value="#d03050"></gk-color-picker>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `presets` | `string[]` | built-in palette |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `status` | `'success' \| 'warning' \| 'error' \| ''` | `''` |
| `open` | `boolean` | `false` |

`value` accepts `#RGB` or `#RRGGBB` and normalizes to lowercase `#rrggbb`. Invalid text keeps the previous color. In Vue, set boolean false with camelCase property bindings such as `.disabled="false"`.

### Events

| Name | Description |
|------|-------------|
| `input` | Value changed; bubbles; `composed: true`; `detail.value` is the hex string |
| `change` | Same commits as `input` |
| `gk-open-change` | Panel open state; `detail: { open: boolean }` |
