<script setup lang="ts">
import { ref } from "vue";

const basicText = ref("");
const clearValue = ref("Clear me");
const countValue = ref("Hello");
const autoValue = ref("Type more lines and the field grows.");
const pgValue = ref("Playground text");
const pgSize = ref<"sm" | "md" | "lg">("md");
const pgStatus = ref<"" | "success" | "warning" | "error">("");
const pgResize = ref<"none" | "vertical" | "horizontal" | "both">("vertical");
const pgDisabled = ref(false);
const pgReadonly = ref(false);
const pgClearable = ref(true);
const pgShowCount = ref(true);
const pgAutosize = ref(false);

function onBasicInput(e: CustomEvent<{ value: string }>) {
  basicText.value = e.detail.value;
}

function onClearInput(e: CustomEvent<{ value: string }>) {
  clearValue.value = e.detail.value;
}

function onCountInput(e: CustomEvent<{ value: string }>) {
  countValue.value = e.detail.value;
}

function onAutoInput(e: CustomEvent<{ value: string }>) {
  autoValue.value = e.detail.value;
}

function onPlaygroundInput(e: CustomEvent<{ value: string }>) {
  pgValue.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const basicText = ref(""); function onBasicInput(e: CustomEvent<{ value: string }>) { basicText.value = e.detail.value } -->
<gk-textarea placeholder="Write a note" :value="basicText" @input="onBasicInput"></gk-textarea>
<p>Value: {{ basicText }}</p>`,
  size: `<gk-textarea size="sm" rows="2" placeholder="Small"></gk-textarea>
<gk-textarea size="md" rows="2" placeholder="Medium"></gk-textarea>
<gk-textarea size="lg" rows="2" placeholder="Large"></gk-textarea>`,
  status: `<gk-textarea status="success" rows="2" value="Looks good"></gk-textarea>
<gk-textarea status="warning" rows="2" value="Check this"></gk-textarea>
<gk-textarea status="error" rows="2" value="Invalid"></gk-textarea>`,
  clearable: `<!-- host: const clearValue = ref("Clear me"); function onClearInput(e: CustomEvent<{ value: string }>) { clearValue.value = e.detail.value } -->
<gk-textarea
  clearable
  placeholder="Clearable"
  :value="clearValue"
  @input="onClearInput"
></gk-textarea>`,
  showCount: `<!-- host: const countValue = ref("Hello"); function onCountInput(e: CustomEvent<{ value: string }>) { countValue.value = e.detail.value } -->
<gk-textarea
  show-count
  maxlength="50"
  placeholder="Up to 50 characters"
  :value="countValue"
  @input="onCountInput"
></gk-textarea>
<gk-textarea show-count placeholder="Count without a limit"></gk-textarea>`,
  autosize: `<!-- host: const autoValue = ref("…"); function onAutoInput(e: CustomEvent<{ value: string }>) { autoValue.value = e.detail.value } -->
<gk-textarea
  autosize
  min-rows="2"
  max-rows="6"
  placeholder="Grows with content"
  :value="autoValue"
  @input="onAutoInput"
></gk-textarea>`,
  disabledReadonly: `<gk-textarea disabled rows="2" value="Cannot edit"></gk-textarea>
<gk-textarea readonly rows="2" value="Read only"></gk-textarea>`,
};
</script>

# Textarea

Textarea collects multi-line text with sizes aligned to Input, plus status, clearable, character count, autosize, and resize control.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Bind <code>value</code> and listen for <code>input</code> with <code>e.detail.value</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea placeholder="Write a note" :value="basicText" @input="onBasicInput"></gk-textarea>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ basicText || "(empty)" }}</p>
  </div>
</DemoCard>

<DemoCard title="Size" :code="codes.size">
  <template #description>
    Sizes match Input: <code>sm</code>, <code>md</code>, and <code>lg</code> (font 14 / 14 / 15px).
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea size="sm" rows="2" placeholder="Small"></gk-textarea>
    <gk-textarea size="md" rows="2" placeholder="Medium"></gk-textarea>
    <gk-textarea size="lg" rows="2" placeholder="Large"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="Status" :code="codes.status">
  <template #description>
    Validation feedback via <code>status</code>: <code>success</code>, <code>warning</code>, or <code>error</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea status="success" rows="2" value="Looks good"></gk-textarea>
    <gk-textarea status="warning" rows="2" value="Check this"></gk-textarea>
    <gk-textarea status="error" rows="2" value="Invalid"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="Clearable" :code="codes.clearable">
  <template #description>
    <code>clearable</code> shows a clear button when the value is non-empty and the field is interactive. Clearing fires <code>input</code> and <code>change</code>.
  </template>
  <div style="width:100%;max-width:24rem">
    <gk-textarea
      clearable
      placeholder="Clearable"
      :value="clearValue"
      @input="onClearInput"
    ></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="Show count" :code="codes.showCount">
  <template #description>
    <code>show-count</code> renders a footer counter: <code>n / max</code> when <code>maxlength</code> is set, otherwise just <code>n</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea
      show-count
      maxlength="50"
      placeholder="Up to 50 characters"
      :value="countValue"
      @input="onCountInput"
    ></gk-textarea>
    <gk-textarea show-count placeholder="Count without a limit"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="Autosize" :code="codes.autosize">
  <template #description>
    <code>autosize</code> grows the height with content. Clamp it with <code>min-rows</code> and <code>max-rows</code>; beyond the maximum the field scrolls.
  </template>
  <div style="width:100%;max-width:24rem">
    <gk-textarea
      autosize
      min-rows="2"
      max-rows="6"
      placeholder="Grows with content"
      :value="autoValue"
      @input="onAutoInput"
    ></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="Disabled / readonly" :code="codes.disabledReadonly">
  <template #description>
    <code>disabled</code> blocks interaction; <code>readonly</code> keeps focus but prevents edits.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea disabled rows="2" value="Cannot edit"></gk-textarea>
    <gk-textarea readonly rows="2" value="Read only"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Size
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Status
        <select v-model="pgStatus" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="">(none)</option>
          <option value="success">success</option>
          <option value="warning">warning</option>
          <option value="error">error</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Resize
        <select v-model="pgResize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="none">none</option>
          <option value="vertical">vertical</option>
          <option value="horizontal">horizontal</option>
          <option value="both">both</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgReadonly" type="checkbox" /> readonly
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgClearable" type="checkbox" /> clearable
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgShowCount" type="checkbox" /> show-count
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgAutosize" type="checkbox" /> autosize
      </label>
    </div>
    <div style="width:100%;max-width:28rem">
      <gk-textarea
        :size="pgSize"
        :status="pgStatus"
        :resize="pgResize"
        :disabled="pgDisabled"
        :readonly="pgReadonly"
        :clearable="pgClearable"
        :show-count="pgShowCount"
        :autosize="pgAutosize"
        maxlength="120"
        min-rows="2"
        max-rows="6"
        placeholder="Type something…"
        :value="pgValue"
        @input="onPlaygroundInput"
      ></gk-textarea>
    </div>
  </div>
</DemoCard>

## API

### Textarea Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `readonly` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `status` | `'success' \| 'warning' \| 'error' \| ''` | `''` |
| `rows` | `number` | `3` |
| `name` | `string` | `''` |
| `maxlength` | `number` | — (no limit) |
| `showCount` (attr `show-count`) | `boolean` | `false` |
| `clearable` | `boolean` | `false` |
| `autosize` | `boolean` | `false` |
| `minRows` (attr `min-rows`) | `number` | `2` |
| `maxRows` (attr `max-rows`) | `number` | — (no limit) |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | `'vertical'` |

`minRows` / `maxRows` only apply with `autosize`; autosize disables manual resizing.

### Textarea Events

| Name | Description |
|------|-------------|
| `input` | Value changed (typing or clear); bubbles; `composed: true`; `detail: { value: string }` |
| `change` | Native-style change (blur/commit or clear); bubbles; `composed: true`; `detail: { value: string }` |

The native `input` / `change` events are stopped inside the component. Bind Vue/Alpine to these CustomEvents and read `e.detail.value`.

### CSS Parts

| Part | Description |
|------|-------------|
| `base` | Outer surface (border, background, focus ring) |
| `textarea` | Native `<textarea>` |
| `count` | Character counter footer |
| `clear` | Clear button |

### Accessibility

- Renders a native `<textarea>`, so keyboard, selection, and IME behavior are built in.
- Provide an accessible name with a surrounding `<label>` or `aria-label` on the host context; use `placeholder` only as a hint.
- The clear button has `aria-label="Clear"` and appears only when the field is editable and non-empty.
- `disabled` removes the field from the tab order; `readonly` keeps focus but blocks edits.
- The counter is decorative (`aria-hidden`); use `maxlength` to enforce limits natively.
