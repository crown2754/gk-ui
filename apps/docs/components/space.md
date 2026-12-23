<script setup lang="ts">
import { ref } from "vue";

const box = "padding:8px 12px;border-radius:4px;background:color-mix(in srgb, var(--gk-color-brand, rgb(242,206,94)) 25%, transparent);color:var(--gk-color-text);text-align:center";

const pgDirection = ref<"horizontal" | "vertical">("horizontal");
const pgSize = ref<"sm" | "md" | "lg" | "custom">("md");
const pgCustomSize = ref(24);
const pgAlign = ref<"" | "start" | "center" | "end" | "baseline" | "stretch">("");
const pgWrap = ref(false);
const pgFill = ref(false);
const pgDivider = ref(false);
const pgCount = ref(5);

const codes = {
  basic: `<\style>
  .box { padding: 8px 12px; border-radius: 4px; background: #f2ce5e40; text-align: center; }
<\/style>

<gk-space>
  <div class="box">Item 1</div>
  <div class="box">Item 2</div>
  <div class="box">Item 3</div>
</gk-space>`,
  vertical: `<gk-space direction="vertical">
  <div class="box">Item 1</div>
  <div class="box">Item 2</div>
  <div class="box">Item 3</div>
</gk-space>`,
  size: `<gk-space size="sm">...</gk-space>
<gk-space size="md">...</gk-space>
<gk-space size="lg">...</gk-space>
<gk-space size="32">...</gk-space>`,
  align: `<gk-space align="start">...</gk-space>
<gk-space align="center">...</gk-space>
<gk-space align="end">...</gk-space>
<gk-space align="baseline">...</gk-space>
<gk-space align="stretch">...</gk-space>`,
  wrap: `<gk-space wrap style="width: 260px">
  <div class="box">Item 1</div>
  <!-- ... -->
  <div class="box">Item 8</div>
</gk-space>`,
  divider: `<gk-space divider>
  <a href="#">Home</a>
  <a href="#">Docs</a>
  <a href="#">GitHub</a>
</gk-space>

<gk-space divider direction="vertical">
  <span>Line 1</span>
  <span>Line 2</span>
  <span>Line 3</span>
</gk-space>`,
  fill: `<gk-space fill>
  <div class="box" style="flex: 1">Grows</div>
  <div class="box">Fixed</div>
</gk-space>`,
};
</script>

# Space

Space adds consistent spacing between its children. It is a flex wrapper with a preset gap, in a row or a column.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Children are laid out in a row with a 12px gap (<code>size="md"</code>). The demos below use a small <code>.box</code> helper for the colored items.
  </template>
  <gk-space>
    <div :style="box">Item 1</div>
    <div :style="box">Item 2</div>
    <div :style="box">Item 3</div>
  </gk-space>
</DemoCard>

<DemoCard title="Vertical" :code="codes.vertical">
  <template #description>
    <code>direction="vertical"</code> stacks children in a column. Children stretch to the width of the widest item by default.
  </template>
  <gk-space direction="vertical">
    <div :style="box">Item 1</div>
    <div :style="box">A longer item 2</div>
    <div :style="box">Item 3</div>
  </gk-space>
</DemoCard>

<DemoCard title="Sizes" :code="codes.size">
  <template #description>
    <code>size</code> accepts <code>sm</code> / <code>md</code> / <code>lg</code> (8 / 12 / 16px) or any number of pixels, such as <code>size="32"</code>.
  </template>
  <div style="display:grid;gap:1rem">
    <gk-space size="sm"><div :style="box">sm</div><div :style="box">8px</div><div :style="box">gap</div></gk-space>
    <gk-space size="md"><div :style="box">md</div><div :style="box">12px</div><div :style="box">gap</div></gk-space>
    <gk-space size="lg"><div :style="box">lg</div><div :style="box">16px</div><div :style="box">gap</div></gk-space>
    <gk-space size="32"><div :style="box">32</div><div :style="box">32px</div><div :style="box">gap</div></gk-space>
  </div>
</DemoCard>

<DemoCard title="Align" :code="codes.align">
  <template #description>
    <code>align</code> sets the cross-axis alignment. When omitted, horizontal spaces use <code>center</code> and vertical spaces use <code>stretch</code>.
  </template>
  <div style="display:grid;gap:1rem">
    <gk-space align="start"><div :style="box + ';height:20px'">start</div><div :style="box + ';height:56px'">56</div><div :style="box">text</div></gk-space>
    <gk-space align="center"><div :style="box + ';height:20px'">center</div><div :style="box + ';height:56px'">56</div><div :style="box">text</div></gk-space>
    <gk-space align="end"><div :style="box + ';height:20px'">end</div><div :style="box + ';height:56px'">56</div><div :style="box">text</div></gk-space>
    <gk-space align="baseline"><div :style="box + ';font-size:12px'">baseline</div><div :style="box + ';font-size:24px'">24px</div><div :style="box">text</div></gk-space>
    <gk-space align="stretch"><div :style="box + ';height:20px'">stretch</div><div :style="box + ';height:56px'">56</div><div :style="box">text</div></gk-space>
  </div>
</DemoCard>

<DemoCard title="Wrap" :code="codes.wrap">
  <template #description>
    With <code>wrap</code>, items flow onto new lines when they do not fit. Without it, items stay on one line.
  </template>
  <gk-space wrap style="width:260px">
    <div :style="box">Item 1</div>
    <div :style="box">Item 2</div>
    <div :style="box">Item 3</div>
    <div :style="box">Item 4</div>
    <div :style="box">Item 5</div>
    <div :style="box">Item 6</div>
    <div :style="box">Item 7</div>
    <div :style="box">Item 8</div>
  </gk-space>
</DemoCard>

<DemoCard title="Divider" :code="codes.divider">
  <template #description>
    <code>divider</code> draws a thin line between children. It is CSS only: the gap is split in half on both sides of a 1px border that is added to every child except the last, so it overrides the end padding and border of direct children.
  </template>
  <div style="display:grid;gap:1rem">
    <gk-space divider>
      <a href="#" @click.prevent>Home</a>
      <a href="#" @click.prevent>Docs</a>
      <a href="#" @click.prevent>GitHub</a>
    </gk-space>
    <gk-space divider direction="vertical">
      <span>Line 1</span>
      <span>Line 2</span>
      <span>Line 3</span>
    </gk-space>
  </div>
</DemoCard>

<DemoCard title="Fill" :code="codes.fill">
  <template #description>
    By default Space is as wide as its content. <code>fill</code> makes it take the full width (<code>width: 100%</code>) so children can grow with <code>flex: 1</code>.
  </template>
  <gk-space fill>
    <div :style="box + ';flex:1'">Grows</div>
    <div :style="box">Fixed</div>
  </gk-space>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Direction
        <select v-model="pgDirection" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="horizontal">horizontal</option>
          <option value="vertical">vertical</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Size
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
          <option value="custom">custom (px)</option>
        </select>
      </label>
      <label v-if="pgSize === 'custom'" style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Custom size
        <input v-model.number="pgCustomSize" type="number" min="0" max="80" style="width:6rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Align
        <select v-model="pgAlign" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="">(default)</option>
          <option value="start">start</option>
          <option value="center">center</option>
          <option value="end">end</option>
          <option value="baseline">baseline</option>
          <option value="stretch">stretch</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Items
        <input v-model.number="pgCount" type="number" min="1" max="12" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgWrap" type="checkbox" /> wrap
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgFill" type="checkbox" /> fill
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDivider" type="checkbox" /> divider
      </label>
    </div>
    <div style="width:100%;max-width:420px;padding:8px;border:1px dashed var(--gk-color-border, rgb(224, 224, 230));border-radius:4px">
      <gk-space
        :direction="pgDirection"
        :size="pgSize === 'custom' ? Number(pgCustomSize) : pgSize"
        :align="pgAlign || undefined"
        :wrap="pgWrap"
        :fill="pgFill"
        :divider="pgDivider"
      >
        <div v-for="n in Math.max(1, Number(pgCount) || 1)" :key="n" :style="box + ';height:' + (n % 2 ? 32 : 52) + 'px'">Item {{ n }}</div>
      </gk-space>
    </div>
  </div>
</DemoCard>

## API

### Space Props

| Prop | Type | Default |
|------|------|---------|
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | `'sm' \| 'md' \| 'lg' \| number \| string` | `'md'` |
| `align` | `'start' \| 'center' \| 'end' \| 'baseline' \| 'stretch'` | `undefined` |
| `wrap` | `boolean` | `false` |
| `fill` | `boolean` | `false` |
| `divider` | `boolean` | `false` |

`size` maps `sm` / `md` / `lg` to 8 / 12 / 16px. A number or numeric string (for example `size="20"`) is used as pixels; negative values become 0 and unrecognised strings fall back to `md`. The gap is exposed internally as `--_gap`.

When `align` is not set, horizontal spaces align items to the `center` and vertical spaces use `stretch`.

`fill` makes the host a block-level flex container with `width: 100%`; otherwise it is `inline-flex` and only as wide as its content.

`divider` adds a 1px border (14% of `--gk-color-text`) to the end of every child except the last, and splits the gap into padding and margin on each side of the line. It is CSS only, so it applies to direct children and overrides their end padding, margin, and border; with `wrap`, lines also appear at the end of each row.

### Space Slots

| Name | Description |
|------|-------------|
| default | The items to space out |

### CSS Parts

| Part | Description |
|------|-------------|
| `base` | The flex container that holds the slot |

### Accessibility

- Space is purely presentational: it has no role and sets no ARIA attributes.
- Visual order follows DOM order, so reading and focus order are unchanged.
