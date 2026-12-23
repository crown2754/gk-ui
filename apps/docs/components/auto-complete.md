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
<gk-auto-complete :value="value" :options="options" placeholder="Fruit" @input="onInput"></gk-auto-complete>
<p>Value: {{ value }}</p>`,
  labeled: `<!-- host: const labeled = [{ value: "apple", label: "Apple" }, { value: "pear", label: "Pear" }] -->
<gk-auto-complete :options="labeled" placeholder="Pick a fruit"></gk-auto-complete>`,
  disabled: `<gk-auto-complete disabled placeholder="Disabled"></gk-auto-complete>`,
};
</script>

# AutoComplete

AutoComplete is a text field with a local suggestion list. `options` can be strings or `{ value, label }` objects. Typing filters the list; choosing a row commits `value`. The list portals to `document.body`.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <div style="display:grid;gap:0.75rem;max-width:18rem">
    <gk-auto-complete :value="value" :options="options" placeholder="Fruit" @input="onInput"></gk-auto-complete>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ value || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="Value and label" :code="codes.labeled">
  <gk-auto-complete :options="labeled" placeholder="Pick a fruit"></gk-auto-complete>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
  <gk-auto-complete disabled placeholder="Disabled"></gk-auto-complete>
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

Bind `options` as a property. In Vue, set boolean false with camelCase property bindings such as `.disabled="false"`.

### Events

| Name | Description |
|------|-------------|
| `input` | Typed text or selected value; bubbles; `composed: true`; `detail.value` |
| `change` | Option selected; `detail.value` |
| `search` | Query changed while typing; `detail.value` |
| `gk-open-change` | List open state; `detail: { open: boolean }` |
