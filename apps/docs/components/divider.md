<script setup lang="ts">
import { ref } from "vue";

const pgDirection = ref<"horizontal" | "vertical">("horizontal");
const pgPlacement = ref<"left" | "center" | "right">("center");
const pgSize = ref<"sm" | "md" | "lg">("md");
const pgDashed = ref(false);
const pgText = ref("Section");

const codes = {
  basic: `<p>Content above</p>
<gk-divider></gk-divider>
<p>Content below</p>`,
  text: `<gk-divider>Center</gk-divider>
<gk-divider title-placement="left">Left</gk-divider>
<gk-divider title-placement="right">Right</gk-divider>`,
  dashed: `<gk-divider dashed></gk-divider>
<gk-divider dashed>Dashed with text</gk-divider>`,
  vertical: `<div>
  <a href="#">Home</a>
  <gk-divider direction="vertical"></gk-divider>
  <a href="#">Docs</a>
  <gk-divider direction="vertical"></gk-divider>
  <a href="#">GitHub</a>
</div>`,
  size: `<gk-divider size="sm">Small</gk-divider>
<gk-divider size="md">Medium</gk-divider>
<gk-divider size="lg">Large</gk-divider>

<a href="#">Link</a>
<gk-divider direction="vertical" size="lg"></gk-divider>
<a href="#">Link</a>`,
};
</script>

# Divider

Divider separates content with a 1px line. It can be horizontal with an optional label, or vertical between inline items.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    A horizontal divider fills the available width and has no label by default.
  </template>
  <div style="width:100%">
    <p style="margin:0">Content above</p>
    <gk-divider></gk-divider>
    <p style="margin:0">Content below</p>
  </div>
</DemoCard>

<DemoCard title="With text" :code="codes.text">
  <template #description>
    Default slot text becomes the label. Use <code>title-placement</code> to place it at <code>left</code>, <code>center</code> (default), or <code>right</code>; left and right keep a short line (about 5%) on the label's side.
  </template>
  <div style="width:100%">
    <gk-divider>Center</gk-divider>
    <gk-divider title-placement="left">Left</gk-divider>
    <gk-divider title-placement="right">Right</gk-divider>
  </div>
</DemoCard>

<DemoCard title="Dashed" :code="codes.dashed">
  <template #description>
    <code>dashed</code> switches the line style from solid to dashed.
  </template>
  <div style="width:100%">
    <gk-divider dashed></gk-divider>
    <gk-divider dashed>Dashed with text</gk-divider>
  </div>
</DemoCard>

<DemoCard title="Vertical" :code="codes.vertical">
  <template #description>
    <code>direction="vertical"</code> renders an inline line 1em tall. Any slot content is ignored.
  </template>
  <div>
    <a href="#" @click.prevent>Home</a>
    <gk-divider direction="vertical"></gk-divider>
    <a href="#" @click.prevent>Docs</a>
    <gk-divider direction="vertical"></gk-divider>
    <a href="#" @click.prevent>GitHub</a>
  </div>
</DemoCard>

<DemoCard title="Size" :code="codes.size">
  <template #description>
    <code>size</code> controls spacing: horizontal margin is 8 / 16 / 24px, vertical inline margin is 6 / 8 / 12px for <code>sm</code> / <code>md</code> / <code>lg</code>.
  </template>
  <div style="width:100%">
    <gk-divider size="sm">Small</gk-divider>
    <gk-divider size="md">Medium</gk-divider>
    <gk-divider size="lg">Large</gk-divider>
    <div>
      <a href="#" @click.prevent>Link</a>
      <gk-divider direction="vertical" size="lg"></gk-divider>
      <a href="#" @click.prevent>Link</a>
    </div>
  </div>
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
        Title placement
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="left">left</option>
          <option value="center">center</option>
          <option value="right">right</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Size
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Text
        <input v-model="pgText" type="text" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDashed" type="checkbox" /> dashed
      </label>
    </div>
    <div v-if="pgDirection === 'horizontal'" style="width:100%">
      <p style="margin:0">Content above</p>
      <gk-divider :title-placement="pgPlacement" :size="pgSize" :dashed="pgDashed">{{ pgText }}</gk-divider>
      <p style="margin:0">Content below</p>
    </div>
    <div v-else>
      <span>Left</span>
      <gk-divider direction="vertical" :size="pgSize" :dashed="pgDashed"></gk-divider>
      <span>Right</span>
    </div>
  </div>
</DemoCard>

## API

### Divider Props

| Prop | Type | Default |
|------|------|---------|
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `titlePlacement` (attr `title-placement`) | `'left' \| 'center' \| 'right'` | `'center'` |
| `dashed` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |

`titlePlacement` only applies to horizontal dividers that have label text. `size` controls spacing only: horizontal margin 8 / 16 / 24px, vertical inline margin 6 / 8 / 12px.

### Divider Slots

| Name | Description |
|------|-------------|
| default | Optional label text (horizontal only; ignored when vertical) |

### CSS Parts

| Part | Description |
|------|-------------|
| `line` | The 1px line (one on each side of the label) |
| `label` | The label slot, shown only when it has content |

### Accessibility

- The host has `role="separator"`.
- `aria-orientation="vertical"` is set only for vertical dividers; horizontal is the default orientation.
- The label is plain text and is read as part of the page content.
