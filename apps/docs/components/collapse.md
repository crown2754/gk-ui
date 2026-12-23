<script setup lang="ts">
import { ref } from "vue";

const controlled = ref<string[]>(["a"]);
const pgValue = ref<string[]>(["a"]);
const pgAccordion = ref(false);
const pgBordered = ref(true);
const pgDisabled = ref(false);
const pgSize = ref<"sm" | "md" | "lg">("md");

function onControlledChange(e: CustomEvent<{ value: string[] }>) {
  controlled.value = e.detail.value;
}

function onPlaygroundChange(e: CustomEvent<{ value: string[] }>) {
  pgValue.value = e.detail.value;
}

const codes = {
  basic: `<gk-collapse>
  <gk-collapse-item value="a" heading="What is gk-ui?">
    A set of Lit 3 web components that work in any framework.
  </gk-collapse-item>
  <gk-collapse-item value="b" heading="Does it support dark mode?">
    Yes. Components read the chrome tokens (text, border) from the host theme.
  </gk-collapse-item>
  <gk-collapse-item value="c" heading="Is it accessible?">
    Headers are native buttons with aria-expanded and aria-controls.
  </gk-collapse-item>
</gk-collapse>`,
  accordion: `<gk-collapse accordion value="a">
  <gk-collapse-item value="a" heading="Step 1">Create an account.</gk-collapse-item>
  <gk-collapse-item value="b" heading="Step 2">Install the package.</gk-collapse-item>
  <gk-collapse-item value="c" heading="Step 3">Register the components.</gk-collapse-item>
</gk-collapse>`,
  disabled: `<gk-collapse>
  <gk-collapse-item value="a" heading="Enabled">Content A</gk-collapse-item>
  <gk-collapse-item value="b" heading="Disabled item" disabled>Content B</gk-collapse-item>
</gk-collapse>

<gk-collapse disabled>
  <gk-collapse-item value="a" heading="Whole group disabled">Content A</gk-collapse-item>
  <gk-collapse-item value="b" heading="Also disabled">Content B</gk-collapse-item>
</gk-collapse>`,
  slots: `<gk-collapse value="a">
  <gk-collapse-item value="a">
    <span slot="heading"><strong>Invoice</strong> #1024</span>
    <span slot="extra">Paid</span>
    Rich title and right-aligned extra content.
  </gk-collapse-item>
  <gk-collapse-item value="b" heading="Plain heading">
    <span slot="extra">3 items</span>
    Extra content sits before the chevron.
  </gk-collapse-item>
</gk-collapse>`,
  borderless: `<!-- Vue: :bordered="false" (property binding) -->
<gk-collapse :bordered="false">
  <gk-collapse-item value="a" heading="Borderless A">Content A</gk-collapse-item>
  <gk-collapse-item value="b" heading="Borderless B">Content B</gk-collapse-item>
</gk-collapse>`,
  controlled: `<!-- host: const controlled = ref<string[]>(['a']); function onControlledChange(e: CustomEvent<{ value: string[] }>) { controlled.value = e.detail.value } -->
<gk-collapse :value="controlled" @change="onControlledChange">
  <gk-collapse-item value="a" heading="Section A">Content A</gk-collapse-item>
  <gk-collapse-item value="b" heading="Section B">Content B</gk-collapse-item>
  <gk-collapse-item value="c" heading="Section C">Content C</gk-collapse-item>
</gk-collapse>
<p>Open: {{ controlled.join(', ') || 'none' }}</p>`,
  size: `<gk-collapse size="sm">
  <gk-collapse-item value="a" heading="Small (36px)">Content</gk-collapse-item>
</gk-collapse>
<gk-collapse size="md">
  <gk-collapse-item value="a" heading="Medium (44px)">Content</gk-collapse-item>
</gk-collapse>
<gk-collapse size="lg">
  <gk-collapse-item value="a" heading="Large (52px)">Content</gk-collapse-item>
</gk-collapse>`,
};
</script>

# Collapse

Collapse shows a stack of headers that expand and collapse their content. Use `gk-collapse` as the container and `gk-collapse-item` for each section. Add `accordion` to keep only one section open.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Click a header to toggle its section. Several sections can be open at once. Use the <code>value</code> attribute (<code>value="a,b"</code>) to open sections initially.
  </template>
  <gk-collapse style="width:100%;max-width:32rem">
    <gk-collapse-item value="a" heading="What is gk-ui?">
      A set of Lit 3 web components that work in any framework.
    </gk-collapse-item>
    <gk-collapse-item value="b" heading="Does it support dark mode?">
      Yes. Components read the chrome tokens (text, border) from the host theme.
    </gk-collapse-item>
    <gk-collapse-item value="c" heading="Is it accessible?">
      Headers are native buttons with aria-expanded and aria-controls.
    </gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="Accordion" :code="codes.accordion">
  <template #description>
    <code>accordion</code> keeps one section open: opening one closes the others, and a <code>value</code> with several entries is trimmed to the first.
  </template>
  <gk-collapse accordion value="a" style="width:100%;max-width:32rem">
    <gk-collapse-item value="a" heading="Step 1">Create an account.</gk-collapse-item>
    <gk-collapse-item value="b" heading="Step 2">Install the package.</gk-collapse-item>
    <gk-collapse-item value="c" heading="Step 3">Register the components.</gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
  <template #description>
    <code>disabled</code> on an item blocks that header; on <code>gk-collapse</code> it disables every item (opacity 0.5). Disabled headers are skipped by arrow-key navigation.
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:32rem">
    <gk-collapse>
      <gk-collapse-item value="a" heading="Enabled">Content A</gk-collapse-item>
      <gk-collapse-item value="b" heading="Disabled item" disabled>Content B</gk-collapse-item>
    </gk-collapse>
    <gk-collapse disabled>
      <gk-collapse-item value="a" heading="Whole group disabled">Content A</gk-collapse-item>
      <gk-collapse-item value="b" heading="Also disabled">Content B</gk-collapse-item>
    </gk-collapse>
  </div>
</DemoCard>

<DemoCard title="Custom heading / extra" :code="codes.slots">
  <template #description>
    The <code>heading</code> slot replaces the <code>heading</code> prop with rich content. The <code>extra</code> slot is right-aligned and sits before the chevron.
  </template>
  <gk-collapse value="a" style="width:100%;max-width:32rem">
    <gk-collapse-item value="a">
      <span slot="heading"><strong>Invoice</strong> #1024</span>
      <span slot="extra">Paid</span>
      Rich title and right-aligned extra content.
    </gk-collapse-item>
    <gk-collapse-item value="b" heading="Plain heading">
      <span slot="extra">3 items</span>
      Extra content sits before the chevron.
    </gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="Borderless" :code="codes.borderless">
  <template #description>
    <code>bordered</code> defaults to <code>true</code>. Use <code>:bordered="false"</code> to drop the outer border and keep only the bottom dividers. A plain HTML attribute cannot express <code>false</code>, so use the property (Vue <code>:bordered="false"</code>).
  </template>
  <gk-collapse :bordered="false" style="width:100%;max-width:32rem">
    <gk-collapse-item value="a" heading="Borderless A">Content A</gk-collapse-item>
    <gk-collapse-item value="b" heading="Borderless B">Content B</gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="Controlled" :code="codes.controlled">
  <template #description>
    Bind <code>:value</code> (an array, set as a property) and update it from <code>change</code> with <code>e.detail.value</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:32rem">
    <gk-collapse :value="controlled" @change="onControlledChange">
      <gk-collapse-item value="a" heading="Section A">Content A</gk-collapse-item>
      <gk-collapse-item value="b" heading="Section B">Content B</gk-collapse-item>
      <gk-collapse-item value="c" heading="Section C">Content C</gk-collapse-item>
    </gk-collapse>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">Open: {{ controlled.join(', ') || 'none' }}</span>
  </div>
</DemoCard>

<DemoCard title="Size" :code="codes.size">
  <template #description>
    Header height is 36 / 44 / 52px for <code>sm</code> / <code>md</code> / <code>lg</code>.
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:32rem">
    <gk-collapse size="sm">
      <gk-collapse-item value="a" heading="Small (36px)">Content</gk-collapse-item>
    </gk-collapse>
    <gk-collapse size="md">
      <gk-collapse-item value="a" heading="Medium (44px)">Content</gk-collapse-item>
    </gk-collapse>
    <gk-collapse size="lg">
      <gk-collapse-item value="a" heading="Large (52px)">Content</gk-collapse-item>
    </gk-collapse>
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
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgAccordion" type="checkbox" /> accordion
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgBordered" type="checkbox" /> bordered
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
    </div>
    <gk-collapse
      style="max-width:32rem"
      :size="pgSize"
      :accordion="pgAccordion"
      :bordered="pgBordered"
      :disabled="pgDisabled"
      :value="pgValue"
      @change="onPlaygroundChange"
    >
      <gk-collapse-item value="a" heading="Section A">Content A</gk-collapse-item>
      <gk-collapse-item value="b" heading="Section B (item disabled)" disabled>Content B</gk-collapse-item>
      <gk-collapse-item value="c" heading="Section C">
        <span slot="extra">extra</span>
        Content C
      </gk-collapse-item>
    </gk-collapse>
  </div>
</DemoCard>

## API

### Collapse Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string[]` | `[]` |
| `accordion` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `bordered` | `boolean` | `true` |
| `disabled` | `boolean` | `false` |

`value` lists the `value` of each open item. It is a property-only array; as an attribute it also accepts a comma-separated string, e.g. `value="a,b"`. With `accordion`, `value` is trimmed to its first entry. An item without a `value` is identified by its index (`"0"`, `"1"`, …).

`bordered` defaults to `true`. In raw HTML a boolean attribute cannot express `false`; use the property or Vue `:bordered="false"` (property binding).

### Collapse Item Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `heading` | `string` | `''` |
| `open` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

Inside `gk-collapse`, `open` is managed by the parent from its `value`. Standalone, `gk-collapse-item` works on its own and toggles `open` itself.

### Collapse Slots

| Name | Description |
|------|-------------|
| default | `gk-collapse-item` elements |

### Collapse Item Slots

| Name | Description |
|------|-------------|
| default | Body content |
| `heading` | Rich title (replaces the `heading` prop) |
| `extra` | Right-aligned header content, before the chevron |

### Collapse Events

| Name | Description |
|------|-------------|
| `change` | User toggled an item; bubbles; `composed: true`; `detail: { value: string[] }` |

Each item's own `change` event is stopped by the group and does not leak outside it.

### Collapse Item Events

| Name | Description |
|------|-------------|
| `change` | Standalone only: user toggled the item; bubbles; `composed: true`; `detail: { open: boolean }` |

### CSS Parts

| Part | Element | Description |
|------|---------|-------------|
| `base` | `gk-collapse` | Container holding the items (border and radius) |
| `header` | `gk-collapse-item` | The header `<button>` |
| `title` | `gk-collapse-item` | Title wrapper (`heading` slot / prop) |
| `extra` | `gk-collapse-item` | `extra` slot wrapper |
| `chevron` | `gk-collapse-item` | Chevron icon (rotates 90° when open) |
| `body` | `gk-collapse-item` | `role="region"` body wrapper |

### Keyboard

| Key | Action |
|-----|--------|
| `Enter` / `Space` | Toggle the focused item |
| `ArrowDown` | Focus the next enabled header (wraps) |
| `ArrowUp` | Focus the previous enabled header (wraps) |
| `Home` / `End` | Focus the first / last enabled header |

### Accessibility

- Each header is a native `<button>` with `aria-expanded` and `aria-controls` pointing at its body.
- The body is `role="region"` and `aria-labelledby` its header.
- Closed bodies are `inert` and hidden, so their content is not focusable or announced.
- Disabled headers are natively disabled and skipped by arrow-key navigation.
- Open/close animation (height and chevron) is disabled under `prefers-reduced-motion: reduce`.
