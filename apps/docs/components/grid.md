<script setup lang="ts">
import { ref } from "vue";

const box = "padding:8px 12px;border-radius:4px;background:color-mix(in srgb, var(--gk-color-brand, rgb(242,206,94)) 25%, transparent);color:var(--gk-color-text);text-align:center";

const pgSpan = ref(6);
const pgOffset = ref(0);
const pgGutter = ref(16);
const pgJustify = ref<"start" | "center" | "end" | "space-between" | "space-around" | "space-evenly">("start");
const pgAlign = ref<"top" | "middle" | "bottom" | "stretch">("top");
const pgNowrap = ref(false);

const codes = {
  basic: `<\style>
  .box { padding: 8px 12px; border-radius: 4px; background: #f2ce5e40; text-align: center; }
<\/style>

<gk-row>
  <gk-col span="24"><div class="box">24</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="12"><div class="box">12</div></gk-col>
  <gk-col span="12"><div class="box">12</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="8"><div class="box">8</div></gk-col>
  <gk-col span="8"><div class="box">8</div></gk-col>
  <gk-col span="8"><div class="box">8</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
</gk-row>`,
  gutter: `<gk-row gutter="20">
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
</gk-row>`,
  offset: `<gk-row>
  <gk-col span="8"><div class="box">span 8</div></gk-col>
  <gk-col span="8" offset="8"><div class="box">span 8, offset 8</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="6" offset="6"><div class="box">span 6, offset 6</div></gk-col>
  <gk-col span="6" offset="6"><div class="box">span 6, offset 6</div></gk-col>
</gk-row>`,
  order: `<gk-row>
  <gk-col span="8" order="3"><div class="box">A (order 3)</div></gk-col>
  <gk-col span="8" order="1"><div class="box">B (order 1)</div></gk-col>
  <gk-col span="8" order="2"><div class="box">C (order 2)</div></gk-col>
</gk-row>`,
  align: `<gk-row justify="start">...</gk-row>
<gk-row justify="center">...</gk-row>
<gk-row justify="end">...</gk-row>
<gk-row justify="space-between">...</gk-row>
<gk-row justify="space-around">...</gk-row>
<gk-row justify="space-evenly">...</gk-row>

<gk-row align="top">...</gk-row>
<gk-row align="middle">...</gk-row>
<gk-row align="bottom">...</gk-row>
<gk-row align="stretch">...</gk-row>`,
  responsive: `<gk-row gutter="12">
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">1</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">2</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">3</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">4</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">5</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">6</div></gk-col>
</gk-row>`,
};
</script>

# Grid

Grid is a 24-column layout made of <code>gk-row</code> and <code>gk-col</code>. A row lays out columns on a flex line, and each column takes a share of the row width in 24ths.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Give each <code>gk-col</code> a <code>span</code> from 0 to 24 (default 24). Spans in a row add up to 24; extra columns wrap onto a new line. The demos use a small <code>.box</code> helper for the colored items.
  </template>
  <div style="display:grid;gap:8px;width:100%;overflow:hidden">
    <gk-row>
      <gk-col span="24"><div :style="box">24</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="12"><div :style="box">12</div></gk-col>
      <gk-col span="12"><div :style="box">12</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="8"><div :style="box">8</div></gk-col>
      <gk-col span="8"><div :style="box">8</div></gk-col>
      <gk-col span="8"><div :style="box">8</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="Gutter" :code="codes.gutter">
  <template #description>
    <code>gutter</code> (px) sets the horizontal space between columns. The row exposes it as <code>--gk-row-gutter</code>; each column gets half of it as padding on both sides and the row cancels the outer halves with a negative margin, so the content stays flush with the container.
  </template>
  <div style="width:100%;overflow:hidden">
    <gk-row gutter="20">
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="Offset" :code="codes.offset">
  <template #description>
    <code>offset</code> leaves empty columns before a column, using a left margin of <code>offset / 24</code> of the row width.
  </template>
  <div style="display:grid;gap:8px;width:100%;overflow:hidden">
    <gk-row>
      <gk-col span="8"><div :style="box">span 8</div></gk-col>
      <gk-col span="8" offset="8"><div :style="box">span 8, offset 8</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="6" offset="6"><div :style="box">span 6, offset 6</div></gk-col>
      <gk-col span="6" offset="6"><div :style="box">span 6, offset 6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="Order" :code="codes.order">
  <template #description>
    <code>order</code> changes the visual order (CSS <code>order</code>) without touching the DOM. DOM order is A, B, C but the display order follows the numbers.
  </template>
  <div style="width:100%;overflow:hidden">
    <gk-row>
      <gk-col span="8" order="3"><div :style="box">A (order 3)</div></gk-col>
      <gk-col span="8" order="1"><div :style="box">B (order 1)</div></gk-col>
      <gk-col span="8" order="2"><div :style="box">C (order 2)</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="Alignment" :code="codes.align">
  <template #description>
    <code>justify</code> distributes columns along the row (<code>start</code>, <code>center</code>, <code>end</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>). <code>align</code> aligns them vertically (<code>top</code>, <code>middle</code>, <code>bottom</code>, <code>stretch</code>).
  </template>
  <div style="display:grid;gap:8px;width:100%;overflow:hidden">
    <gk-row justify="start"><gk-col span="6"><div :style="box">start</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="center"><gk-col span="6"><div :style="box">center</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="end"><gk-col span="6"><div :style="box">end</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="space-between"><gk-col span="6"><div :style="box">between</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="space-around"><gk-col span="6"><div :style="box">around</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="space-evenly"><gk-col span="6"><div :style="box">evenly</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row align="top"><gk-col span="6"><div :style="box + ';height:24px'">top</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
    <gk-row align="middle"><gk-col span="6"><div :style="box + ';height:24px'">middle</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
    <gk-row align="bottom"><gk-col span="6"><div :style="box + ';height:24px'">bottom</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
    <gk-row align="stretch"><gk-col span="6"><div :style="box + ';height:100%'">stretch</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
  </div>
</DemoCard>

<DemoCard title="Responsive" :code="codes.responsive">
  <template #description>
    <code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code> and <code>xl</code> override <code>span</code> by viewport width: <code>xs</code> from 0, <code>sm</code> from 576px, <code>md</code> from 768px, <code>lg</code> from 992px, <code>xl</code> from 1200px. The largest matching breakpoint that has a value wins. This demo goes from 1 to 6 columns per line as you widen the window.
  </template>
  <div style="width:100%;overflow:hidden">
    <gk-row gutter="12">
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">1</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">2</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">3</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">4</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">5</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Span
        <input v-model.number="pgSpan" type="number" min="0" max="24" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Offset (first column)
        <input v-model.number="pgOffset" type="number" min="0" max="24" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Gutter
        <input v-model.number="pgGutter" type="number" min="0" max="64" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Justify
        <select v-model="pgJustify" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="start">start</option>
          <option value="center">center</option>
          <option value="end">end</option>
          <option value="space-between">space-between</option>
          <option value="space-around">space-around</option>
          <option value="space-evenly">space-evenly</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Align
        <select v-model="pgAlign" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="top">top</option>
          <option value="middle">middle</option>
          <option value="bottom">bottom</option>
          <option value="stretch">stretch</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgNowrap" type="checkbox" /> nowrap
      </label>
    </div>
    <div style="width:100%;overflow:hidden">
      <gk-row
        :gutter="Number(pgGutter) || 0"
        :justify="pgJustify"
        :align="pgAlign"
        :nowrap="pgNowrap"
      >
        <gk-col :span="Number(pgSpan)" :offset="Number(pgOffset)"><div :style="box + ';height:32px'">A</div></gk-col>
        <gk-col :span="Number(pgSpan)"><div :style="box + ';height:56px'">B</div></gk-col>
        <gk-col :span="Number(pgSpan)"><div :style="box + ';height:44px'">C</div></gk-col>
        <gk-col :span="Number(pgSpan)"><div :style="box + ';height:32px'">D</div></gk-col>
      </gk-row>
    </div>
  </div>
</DemoCard>

## API

### Row Props

| Prop | Type | Default |
|------|------|---------|
| `gutter` | `number` | `0` |
| `justify` | `'start' \| 'center' \| 'end' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'start'` |
| `align` | `'top' \| 'middle' \| 'bottom' \| 'stretch'` | `'top'` |
| `nowrap` | `boolean` | `false` |

`gutter` is in pixels (negative or invalid values become 0). It is written to the row as the CSS variable `--gk-row-gutter`, which columns read as `padding-inline: calc(var(--gk-row-gutter) / 2)`; the row has a matching `margin-inline: calc(var(--gk-row-gutter) / -2)`. Because of this negative margin, the row extends half a gutter beyond its container on each side; put it in a container with padding or `overflow: hidden` if that causes horizontal scrolling.

Columns wrap by default. Use `nowrap` to keep them on one line.

### Row Slots

| Name | Description |
|------|-------------|
| default | `gk-col` elements |

### Col Props

| Prop | Type | Default |
|------|------|---------|
| `span` | `number` (0-24) | `24` |
| `offset` | `number` (0-24) | `0` |
| `order` | `number` | `0` |
| `xs` | `number` (0-24) | `undefined` |
| `sm` | `number` (0-24) | `undefined` |
| `md` | `number` (0-24) | `undefined` |
| `lg` | `number` (0-24) | `undefined` |
| `xl` | `number` (0-24) | `undefined` |

Numbers are coerced with `Number()` and clamped to 0-24, so string attributes and Vue bindings work. `span="0"` hides the column (`display: none`). A column's width is `flex: 0 0 calc(span / 24 * 100%)`, so spans that add up to 24 fill exactly one row.

Responsive props use `window.matchMedia` with these `min-width` breakpoints: `xs` 0, `sm` 576px, `md` 768px, `lg` 992px, `xl` 1200px (so `xs` is below 576px, `sm` is 576px and up, and so on). The value of the largest matching breakpoint that is set wins, and a smaller breakpoint carries upward until a larger one overrides it (mobile first); `span` is the fallback when none apply. Breakpoints follow the viewport, not the row width. Columns only listen to media queries while a responsive prop is set, and they stop on disconnect. Where `matchMedia` is unavailable, `span` is used.

### Col Slots

| Name | Description |
|------|-------------|
| default | Column content |

### CSS Parts

Neither element exposes a CSS part; both render a plain default slot and are styled through their host.

### Accessibility

- Grid is purely presentational: it has no role and sets no ARIA attributes.
- `order` changes the visual order only. Reading and focus order stay in DOM order, so avoid large reorderings for content that must be read sequentially.
- A column with `span="0"` is `display: none` and is removed from the accessibility tree.
