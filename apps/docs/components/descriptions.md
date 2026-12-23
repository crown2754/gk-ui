<script setup lang="ts">
import { ref } from "vue";

const pgColumn = ref(3);
const pgBordered = ref(true);
const pgSize = ref<"sm" | "md" | "lg">("md");
const pgLayout = ref<"horizontal" | "vertical">("horizontal");

const codes = {
  basic: `<gk-descriptions>
  <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
  <gk-descriptions-item label="City">London</gk-descriptions-item>
  <gk-descriptions-item label="Team">Analytical Engines</gk-descriptions-item>
  <gk-descriptions-item label="Joined">1843-07-10</gk-descriptions-item>
  <gk-descriptions-item label="Status">Active</gk-descriptions-item>
</gk-descriptions>`,
  extra: `<gk-descriptions title="User info" column="2">
  <gk-button slot="extra" size="sm">Edit</gk-button>
  <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
  <gk-descriptions-item label="City">London</gk-descriptions-item>
  <gk-descriptions-item label="Team">Analytical Engines</gk-descriptions-item>
</gk-descriptions>`,
  bordered: `<gk-descriptions bordered title="Order" label-width="120px">
  <gk-descriptions-item label="Order no.">A-10024</gk-descriptions-item>
  <gk-descriptions-item label="Customer">Grace Hopper</gk-descriptions-item>
  <gk-descriptions-item label="Status">Shipped</gk-descriptions-item>
  <gk-descriptions-item label="Created">2026-12-01</gk-descriptions-item>
  <gk-descriptions-item label="Total">USD 128.00</gk-descriptions-item>
  <gk-descriptions-item label="Note" span="3">Leave at the front desk.</gk-descriptions-item>
</gk-descriptions>`,
  span: `<gk-descriptions bordered column="3">
  <gk-descriptions-item label="Product">Cloud storage</gk-descriptions-item>
  <gk-descriptions-item label="Billing" span="2">Monthly</gk-descriptions-item>
  <gk-descriptions-item label="Price">$12</gk-descriptions-item>
  <gk-descriptions-item label="Address" span="3">221B Baker Street, London</gk-descriptions-item>
  <gk-descriptions-item label="Wide" span="9">span is clamped to column (3)</gk-descriptions-item>
</gk-descriptions>`,
  vertical: `<gk-descriptions layout="vertical" column="3">
  <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
  <gk-descriptions-item label="City">London</gk-descriptions-item>
</gk-descriptions>
<gk-descriptions layout="vertical" bordered column="3">
  <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
  <gk-descriptions-item label="City">London</gk-descriptions-item>
</gk-descriptions>`,
  size: `<gk-descriptions size="sm" bordered column="2" title="Small">
  <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
</gk-descriptions>
<gk-descriptions size="md" bordered column="2" title="Medium">
  <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
</gk-descriptions>
<gk-descriptions size="lg" bordered column="2" title="Large">
  <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
  <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
</gk-descriptions>`,
  slot: `<gk-descriptions colon column="2">
  <span slot="title">Custom <em>title</em></span>
  <gk-descriptions-item>
    <span slot="label">Website</span>
    <a href="https://example.com">example.com</a>
  </gk-descriptions-item>
  <gk-descriptions-item>
    <strong slot="label">Tags</strong>
    <gk-tag>Lit</gk-tag> <gk-tag>Web Components</gk-tag>
  </gk-descriptions-item>
  <gk-descriptions-item label="Empty value"></gk-descriptions-item>
  <gk-descriptions-item label="Colon">Shown after labels</gk-descriptions-item>
</gk-descriptions>`,
};
</script>

# Descriptions

Descriptions displays a read-only list of key/value pairs, such as the details of a user, an order, or a record. Items flow into a configurable number of columns and can optionally be drawn as a bordered, table-like grid.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Each <code>gk-descriptions-item</code> has a <code>label</code> and its default slot is the value. By default items are laid out in 3 columns.
  </template>
  <gk-descriptions style="width:100%">
    <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
    <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
    <gk-descriptions-item label="City">London</gk-descriptions-item>
    <gk-descriptions-item label="Team">Analytical Engines</gk-descriptions-item>
    <gk-descriptions-item label="Joined">1843-07-10</gk-descriptions-item>
    <gk-descriptions-item label="Status">Active</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="With title and extra" :code="codes.extra">
  <template #description>
    Use <code>title</code> (or the <code>title</code> slot) for the heading and the <code>extra</code> slot for actions on the right side of the header.
  </template>
  <gk-descriptions title="User info" column="2" style="width:100%">
    <gk-button slot="extra" size="sm">Edit</gk-button>
    <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
    <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
    <gk-descriptions-item label="City">London</gk-descriptions-item>
    <gk-descriptions-item label="Team">Analytical Engines</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="Bordered" :code="codes.bordered">
  <template #description>
    <code>bordered</code> draws a table-like grid with a tinted label cell. <code>label-width</code> sets a fixed width for the label column in the horizontal layout.
  </template>
  <gk-descriptions bordered title="Order" label-width="120px" style="width:100%">
    <gk-descriptions-item label="Order no.">A-10024</gk-descriptions-item>
    <gk-descriptions-item label="Customer">Grace Hopper</gk-descriptions-item>
    <gk-descriptions-item label="Status">Shipped</gk-descriptions-item>
    <gk-descriptions-item label="Created">2026-12-01</gk-descriptions-item>
    <gk-descriptions-item label="Total">USD 128.00</gk-descriptions-item>
    <gk-descriptions-item label="Note" span="3">Leave at the front desk.</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="Column and span" :code="codes.span">
  <template #description>
    <code>column</code> sets the number of columns; an item's <code>span</code> makes it occupy several columns and is clamped to <code>column</code>. Items that do not fit in the current row wrap to the next one.
  </template>
  <gk-descriptions bordered column="3" style="width:100%">
    <gk-descriptions-item label="Product">Cloud storage</gk-descriptions-item>
    <gk-descriptions-item label="Billing" span="2">Monthly</gk-descriptions-item>
    <gk-descriptions-item label="Price">$12</gk-descriptions-item>
    <gk-descriptions-item label="Address" span="3">221B Baker Street, London</gk-descriptions-item>
    <gk-descriptions-item label="Wide" span="9">span is clamped to column (3)</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="Vertical layout" :code="codes.vertical">
  <template #description>
    <code>layout="vertical"</code> puts each label above its value, with or without borders.
  </template>
  <div style="display:grid;gap:1.5rem;width:100%">
    <gk-descriptions layout="vertical" column="3">
      <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
      <gk-descriptions-item label="City">London</gk-descriptions-item>
    </gk-descriptions>
    <gk-descriptions layout="vertical" bordered column="3">
      <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
      <gk-descriptions-item label="City">London</gk-descriptions-item>
    </gk-descriptions>
  </div>
</DemoCard>

<DemoCard title="Sizes" :code="codes.size">
  <template #description>
    <code>size</code> controls font size (13 / 14 / 15px) and cell padding or row spacing.
  </template>
  <div style="display:grid;gap:1.5rem;width:100%">
    <gk-descriptions size="sm" bordered column="2" title="Small">
      <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
    </gk-descriptions>
    <gk-descriptions size="md" bordered column="2" title="Medium">
      <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
    </gk-descriptions>
    <gk-descriptions size="lg" bordered column="2" title="Large">
      <gk-descriptions-item label="Name">Ada</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
    </gk-descriptions>
  </div>
</DemoCard>

<DemoCard title="Custom label slot" :code="codes.slot">
  <template #description>
    The <code>label</code> slot replaces the <code>label</code> prop with rich content, and the default slot can hold any markup. <code>colon</code> appends “:” after labels in the non-bordered horizontal layout. An empty item shows nothing.
  </template>
  <gk-descriptions colon column="2" style="width:100%">
    <span slot="title">Custom <em>title</em></span>
    <gk-descriptions-item>
      <span slot="label">Website</span>
      <a href="https://example.com">example.com</a>
    </gk-descriptions-item>
    <gk-descriptions-item>
      <strong slot="label">Tags</strong>
      <gk-tag>Lit</gk-tag> <gk-tag>Web Components</gk-tag>
    </gk-descriptions-item>
    <gk-descriptions-item label="Empty value"></gk-descriptions-item>
    <gk-descriptions-item label="Colon">Shown after labels</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Column
        <input v-model.number="pgColumn" type="number" min="1" max="6" style="width:6rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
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
        Layout
        <select v-model="pgLayout" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="horizontal">horizontal</option>
          <option value="vertical">vertical</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgBordered" type="checkbox" /> bordered
      </label>
    </div>
    <gk-descriptions
      title="Playground"
      :column="Number(pgColumn) || 1"
      :size="pgSize"
      :layout="pgLayout"
      :bordered="pgBordered"
    >
      <gk-descriptions-item label="Name">Ada Lovelace</gk-descriptions-item>
      <gk-descriptions-item label="Role">Engineer</gk-descriptions-item>
      <gk-descriptions-item label="City">London</gk-descriptions-item>
      <gk-descriptions-item label="Team">Analytical Engines</gk-descriptions-item>
      <gk-descriptions-item label="Joined">1843-07-10</gk-descriptions-item>
      <gk-descriptions-item label="Status">Active</gk-descriptions-item>
      <gk-descriptions-item label="Address" span="2">221B Baker Street, London</gk-descriptions-item>
    </gk-descriptions>
  </div>
</DemoCard>

## API

### Descriptions Props

| Prop | Type | Default |
|------|------|---------|
| `title` | `string` | `''` |
| `column` | `number` | `3` |
| `bordered` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `layout` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `colon` | `boolean` | `false` |
| `labelWidth` (attr `label-width`) | `string` | — |

`column` is coerced with `Number()` and clamped to at least 1, so string values from attributes or Vue bindings work. `colon` only applies to the non-bordered horizontal layout. `labelWidth` accepts any CSS length (for example `120px` or `8rem`) and only applies to the horizontal layout; without it the label column is sized by its content (or `9em` when bordered). `size`, `layout`, `bordered` and `colon` are reflected as attributes.

### Descriptions Slots

| Name | Description |
|------|-------------|
| default | `gk-descriptions-item` children |
| `title` | Rich heading; overrides the `title` prop |
| `extra` | Right side of the header, e.g. a button |

### Descriptions CSS Parts

| Part | Description |
|------|-------------|
| `base` | Outer wrapper |
| `header` | Header row (hidden when there is no title or extra content) |
| `title` | Title container |
| `extra` | Extra-slot container |
| `grid` | CSS grid holding the items |

### Descriptions CSS Custom Properties

| Property | Description |
|----------|-------------|
| `--gk-descriptions-bg` | Background of bordered cells (defaults to `--gk-color-surface-elevated`) |
| `--gk-color-border` | Border and divider color |
| `--gk-color-text-muted` | Label color |

### Descriptions Item Props

| Prop | Type | Default |
|------|------|---------|
| `label` | `string` | `''` |
| `span` | `number` | `1` |

`span` is coerced with `Number()`, clamped to at least 1, and limited to the parent's `column`. In bordered mode the last item of each row is stretched to fill the row, so the grid never shows empty cells.

### Descriptions Item Slots

| Name | Description |
|------|-------------|
| default | The value. An empty value renders nothing (no placeholder) |
| `label` | Rich label; overrides the `label` prop |

### Descriptions Item CSS Parts

| Part | Description |
|------|-------------|
| `label` | Label cell (hidden when there is no label) |
| `value` | Value cell |

### Accessibility

- `gk-descriptions` has `role="list"` and each `gk-descriptions-item` has `role="listitem"`. The label and value are read together as the item's text, in that order.
- When `title` is set and you did not provide your own `aria-label`, it is used as the list's `aria-label`. If you use the `title` slot, set `aria-label` yourself.
- The component is read-only and has no keyboard interaction. Interactive content in the `extra` slot or in values keeps its own semantics and focus behavior.
- The colon added by `colon` is generated by CSS and is not read out.
