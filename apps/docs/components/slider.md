<script setup lang="ts">
import { ref } from "vue";

const basic = ref(30);
const stepValue = ref(50);
const decimalValue = ref(0.5);
const rangeLow = ref(20);
const rangeHigh = ref(70);
const marksValue = ref(37);
const marksRangeLow = ref(25);
const marksRangeHigh = ref(75);
const marks = [
  { value: 0, label: "0°C" },
  { value: 25, label: "25°C" },
  { value: 50, label: "50°C" },
  { value: 75, label: "75°C" },
  { value: 100, label: "100°C" },
];
const showValue = ref(40);
const pgValue = ref(30);
const pgLow = ref(20);
const pgHigh = ref(80);
const pgMin = ref(0);
const pgMax = ref(100);
const pgStep = ref(1);
const pgSize = ref<"sm" | "md">("md");
const pgRange = ref(false);
const pgShowValue = ref(true);
const pgDisabled = ref(false);

function onBasic(e: CustomEvent<{ value: number }>) {
  basic.value = e.detail.value;
}

function onStep(e: CustomEvent<{ value: number }>) {
  stepValue.value = e.detail.value;
}

function onDecimal(e: CustomEvent<{ value: number }>) {
  decimalValue.value = e.detail.value;
}

function onRange(e: CustomEvent<{ low: number; high: number }>) {
  rangeLow.value = e.detail.low;
  rangeHigh.value = e.detail.high;
}

function onMarks(e: CustomEvent<{ value: number }>) {
  marksValue.value = e.detail.value;
}

function onMarksRange(e: CustomEvent<{ low: number; high: number }>) {
  marksRangeLow.value = e.detail.low;
  marksRangeHigh.value = e.detail.high;
}

function onShowValue(e: CustomEvent<{ value: number }>) {
  showValue.value = e.detail.value;
}

function onPgValue(e: CustomEvent<{ value: number }>) {
  pgValue.value = e.detail.value;
}

function onPgRange(e: CustomEvent<{ low: number; high: number }>) {
  pgLow.value = e.detail.low;
  pgHigh.value = e.detail.high;
}

const codes = {
  basic: `<!-- host: const basic = ref(30); function onBasic(e: CustomEvent<{ value: number }>) { basic.value = e.detail.value } -->
<gk-slider
  aria-label="Volume"
  :value="basic"
  @input="onBasic"
></gk-slider>
<p>Value: {{ basic }}</p>`,
  step: `<!-- host: const stepValue = ref(50); const decimalValue = ref(0.5); ... -->
<gk-slider aria-label="Step 10" :step="10" :value="stepValue" @input="onStep"></gk-slider>
<!-- decimal steps: no float noise (0.1 + 0.2 is 0.3) -->
<gk-slider
  aria-label="Opacity"
  :min="0"
  :max="1"
  :step="0.1"
  show-value
  :value="decimalValue"
  @input="onDecimal"
></gk-slider>`,
  range: `<!-- host: const rangeLow = ref(20); const rangeHigh = ref(70); function onRange(e: CustomEvent<{ low: number; high: number }>) { rangeLow.value = e.detail.low; rangeHigh.value = e.detail.high } -->
<gk-slider
  range
  low-label="Minimum price"
  high-label="Maximum price"
  :low="rangeLow"
  :high="rangeHigh"
  @input="onRange"
></gk-slider>
<p>{{ rangeLow }} – {{ rangeHigh }}</p>`,
  marks: `<!-- host: const marks = [{ value: 0, label: "0°C" }, { value: 25, label: "25°C" }, ...] -->
<!-- bind arrays with .prop in Vue -->
<gk-slider
  aria-label="Temperature"
  :step="5"
  :marks.prop="marks"
  :value="marksValue"
  @input="onMarks"
></gk-slider>
<!-- raw HTML can pass a JSON attribute -->
<gk-slider
  range
  marks='[{"value":0,"label":"Low"},{"value":50,"label":"Mid"},{"value":100,"label":"High"}]'
></gk-slider>`,
  showValue: `<!-- host: const showValue = ref(40); function onShowValue(e: CustomEvent<{ value: number }>) { showValue.value = e.detail.value } -->
<gk-slider
  aria-label="Brightness"
  show-value
  :value="showValue"
  @input="onShowValue"
></gk-slider>`,
  disabled: `<gk-slider aria-label="Disabled" disabled :value="40"></gk-slider>
<gk-slider range disabled :low="20" :high="60"></gk-slider>`,
  size: `<gk-slider size="sm" aria-label="Small" :value="30"></gk-slider>
<gk-slider size="md" aria-label="Medium" :value="60"></gk-slider>`,
};
</script>

# Slider

Slider picks a number (or a range of two numbers) by dragging a thumb along a track. It supports keyboard control, step snapping with decimal steps, tick marks with labels, and an optional floating value label.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Listen for <code>input</code> (fires continuously while dragging) or <code>change</code> (fires when the change is committed) and read <code>e.detail.value</code>. The component also updates its own <code>value</code> on interaction. Provide an accessible name with <code>aria-label</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-slider aria-label="Volume" :value="basic" @input="onBasic"></gk-slider>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">Value: {{ basic }}</p>
  </div>
</DemoCard>

<DemoCard title="Step" :code="codes.step">
  <template #description>
    Values snap to <code>min + n × step</code>. Decimal steps such as <code>0.1</code> are rounded so you never see float noise like <code>0.30000000000000004</code>.
  </template>
  <div style="display:grid;gap:2rem;width:100%;max-width:24rem;padding-top:1.5rem">
    <gk-slider aria-label="Step 10" :step="10" :value="stepValue" @input="onStep"></gk-slider>
    <gk-slider
      aria-label="Opacity"
      :min="0"
      :max="1"
      :step="0.1"
      show-value
      :value="decimalValue"
      @input="onDecimal"
    ></gk-slider>
  </div>
</DemoCard>

<DemoCard title="Range" :code="codes.range">
  <template #description>
    Add <code>range</code> to show two thumbs driven by <code>low</code> and <code>high</code>. The thumbs cannot cross, and clicking the track moves the closer thumb. Events carry <code>e.detail.low</code> and <code>e.detail.high</code>. Name the thumbs with <code>low-label</code> / <code>high-label</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-slider
      range
      low-label="Minimum price"
      high-label="Maximum price"
      :low="rangeLow"
      :high="rangeHigh"
      @input="onRange"
    ></gk-slider>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">{{ rangeLow }} – {{ rangeHigh }}</p>
  </div>
</DemoCard>

<DemoCard title="Marks" :code="codes.marks">
  <template #description>
    <code>marks</code> renders ticks and labels under the track. Each mark is <code>{ value, label? }</code>. In Vue bind the array as a property with <code>:marks.prop</code>; in raw HTML pass a JSON attribute.
  </template>
  <div style="display:grid;gap:1.5rem;width:100%;max-width:28rem;padding:0 0.5rem">
    <gk-slider
      aria-label="Temperature"
      :step="5"
      :marks.prop="marks"
      :value="marksValue"
      @input="onMarks"
    ></gk-slider>
    <gk-slider
      range
      :marks.prop="marks"
      :low="marksRangeLow"
      :high="marksRangeHigh"
      @input="onMarksRange"
    ></gk-slider>
  </div>
</DemoCard>

<DemoCard title="Show value" :code="codes.showValue">
  <template #description>
    <code>show-value</code> floats a label above the thumb while it is hovered, focused or dragged.
  </template>
  <div style="width:100%;max-width:24rem;padding-top:1.75rem">
    <gk-slider aria-label="Brightness" show-value :value="showValue" @input="onShowValue"></gk-slider>
  </div>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
  <template #description>
    <code>disabled</code> dims the slider and blocks pointer and keyboard input.
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:24rem">
    <gk-slider aria-label="Disabled" disabled :value="40"></gk-slider>
    <gk-slider range disabled :low="20" :high="60"></gk-slider>
  </div>
</DemoCard>

<DemoCard title="Size" :code="codes.size">
  <template #description>
    Two sizes: <code>sm</code> and <code>md</code> (default).
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:24rem">
    <gk-slider size="sm" aria-label="Small" :value="30"></gk-slider>
    <gk-slider size="md" aria-label="Medium" :value="60"></gk-slider>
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
        <select v-model="pgSize" style="min-width:6rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        min
        <input v-model.number="pgMin" type="number" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        max
        <input v-model.number="pgMax" type="number" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        step
        <input v-model.number="pgStep" type="number" min="0.01" step="0.1" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgRange" type="checkbox" /> range
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgShowValue" type="checkbox" /> show-value
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
    </div>
    <div style="display:grid;gap:0.75rem;max-width:28rem;padding-top:1.75rem">
      <gk-slider
        aria-label="Playground"
        :value="pgValue"
        :low="pgLow"
        :high="pgHigh"
        :min="pgMin"
        :max="pgMax"
        :step="pgStep > 0 ? pgStep : 1"
        :size="pgSize"
        :range="pgRange"
        :show-value="pgShowValue"
        :disabled="pgDisabled"
        @input="pgRange ? onPgRange($event) : onPgValue($event)"
      ></gk-slider>
      <p style="margin:0;font-size:0.875rem;opacity:0.8">
        <template v-if="pgRange">Low: {{ pgLow }}, High: {{ pgHigh }}</template>
        <template v-else>Value: {{ pgValue }}</template>
      </p>
    </div>
  </div>
</DemoCard>

## API

### Slider Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `number` | `0` |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `step` | `number` | `1` |
| `disabled` | `boolean` | `false` |
| `range` | `boolean` | `false` |
| `low` | `number` | `0` |
| `high` | `number` | `100` |
| `show-value` (`showValue`) | `boolean` | `false` |
| `marks` | `{ value: number; label?: string }[]` (property, or JSON attribute) | `[]` |
| `size` | `'sm' \| 'md'` (reflected) | `'md'` |
| `low-label` (`lowLabel`) | `string` | `'Minimum'` |
| `high-label` (`highLabel`) | `string` | `'Maximum'` |

Numeric props accept numeric strings (Vue and HTML attributes deliver strings) and are coerced with `Number()`. Values are clamped to `min`…`max` and snapped to `min + n × step`. `low` and `high` are only used in `range` mode; they are resolved against `min` / `max` when rendered, so a `low` below `min` or a `high` above `max` is clamped, and `low` can never exceed `high`. The component updates its own `value` / `low` / `high` on user interaction, so it works uncontrolled; rebind them from `input` / `change` to keep external state in sync.

`aria-label` on the host names the thumb in single mode. In `range` mode the thumbs are named by `low-label` and `high-label`. `show-value` is an opt-in boolean, so it works as a plain attribute in any framework.

The pure helper `snapToStep(value, min, max, step)` is exported for reuse; it clamps and snaps without float noise.

### Slider Slots

None.

### Slider Events

| Name | Description |
|------|-------------|
| `input` | The value is changing: fires continuously while dragging and on every key step; bubbles; `composed: true`; `detail: { value: number }`, or `{ low: number; high: number }` in `range` mode |
| `change` | A change was committed: pointer release (including a track click) or a key press, and only when the value differs from before; bubbles; `composed: true`; same `detail` as `input` |

### Slider CSS Parts

| Part | Description |
|------|-------------|
| `base` | Outer container |
| `track` | Interactive track area (pointer target) |
| `rail` | Background rail |
| `fill` | Filled portion (`--gk-color-brand`) |
| `tick` | Mark tick |
| `thumb` | Draggable handle (`role="slider"`); one in single mode, two in range mode |
| `value` | Floating value label (when `show-value`) |
| `marks` | Row holding the mark labels |
| `mark-label` | A single mark label |

### Keyboard

Keys apply to the focused thumb.

| Key | Action |
|-----|--------|
| <kbd>→</kbd> / <kbd>↑</kbd> | Increase by `step` |
| <kbd>←</kbd> / <kbd>↓</kbd> | Decrease by `step` |
| <kbd>PageUp</kbd> | Increase by 10 steps |
| <kbd>PageDown</kbd> | Decrease by 10 steps |
| <kbd>Home</kbd> | Jump to `min` (a range thumb stops at the other thumb) |
| <kbd>End</kbd> | Jump to `max` (a range thumb stops at the other thumb) |

### Accessibility

- Each thumb has `role="slider"`, `tabindex="0"` (`-1` when disabled), `aria-orientation="horizontal"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext` and `aria-disabled`.
- In `range` mode the low thumb's `aria-valuemax` is the high value and the high thumb's `aria-valuemin` is the low value, so assistive technology reports the real movable range.
- `aria-valuetext` uses the label of a mark at the current value when there is one, otherwise the number.
- Provide `aria-label` (single) or `low-label` / `high-label` (range) when there is no visible label.
- The floating value label is `aria-hidden`; the value is already exposed through `aria-valuenow` / `aria-valuetext`.
- `focus()` on the host focuses the first thumb.
