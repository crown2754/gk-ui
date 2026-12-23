<script setup lang="ts">
import { ref } from "vue";

const current = ref("home");
const iconCurrent = ref("inbox");
const subCurrent = ref("p1");
const accCurrent = ref("");
const grpCurrent = ref("profile");
const hzCurrent = ref("home");
const pgValue = ref("home");
const pgMode = ref<"vertical" | "horizontal">("vertical");
const pgSize = ref<"sm" | "md">("md");
const pgAccordion = ref(false);

function onSelect(e: CustomEvent<{ value: string }>) {
  current.value = e.detail.value;
}
function onIconSelect(e: CustomEvent<{ value: string }>) {
  iconCurrent.value = e.detail.value;
}
function onSubSelect(e: CustomEvent<{ value: string }>) {
  subCurrent.value = e.detail.value;
}
function onAccSelect(e: CustomEvent<{ value: string }>) {
  accCurrent.value = e.detail.value;
}
function onGrpSelect(e: CustomEvent<{ value: string }>) {
  grpCurrent.value = e.detail.value;
}
function onHzSelect(e: CustomEvent<{ value: string }>) {
  hzCurrent.value = e.detail.value;
}
function onPgSelect(e: CustomEvent<{ value: string }>) {
  pgValue.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const current = ref('home'); function onSelect(e: CustomEvent<{ value: string }>) { current.value = e.detail.value } -->
<gk-menu :value="current" @select="onSelect">
  <gk-menu-item value="home">Home</gk-menu-item>
  <gk-menu-item value="docs">Documentation</gk-menu-item>
  <gk-menu-item value="pricing">Pricing</gk-menu-item>
  <gk-menu-item value="about">About</gk-menu-item>
</gk-menu>
<p>Selected: {{ current }}</p>`,
  icons: `<gk-menu :value="iconCurrent" @select="onIconSelect">
  <gk-menu-item value="inbox">
    <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>
    Inbox
  </gk-menu-item>
  <gk-menu-item value="starred">
    <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>
    Starred
  </gk-menu-item>
  <gk-menu-item value="sent">
    <span slot="icon">📤</span>
    Sent (emoji icon)
  </gk-menu-item>
</gk-menu>`,
  submenus: `<gk-menu :value="subCurrent" @select="onSubSelect">
  <gk-menu-item value="home">Home</gk-menu-item>
  <gk-submenu label="Products" open>
    <gk-menu-item value="p1">Product 1</gk-menu-item>
    <gk-menu-item value="p2">Product 2</gk-menu-item>
    <gk-submenu label="More">
      <gk-menu-item value="m1">Add-ons</gk-menu-item>
      <gk-menu-item value="m2">Integrations</gk-menu-item>
    </gk-submenu>
  </gk-submenu>
  <gk-submenu label="Support">
    <gk-menu-item value="faq">FAQ</gk-menu-item>
    <gk-menu-item value="contact">Contact</gk-menu-item>
  </gk-submenu>
</gk-menu>
<p>Selected: {{ subCurrent }}</p>`,
  accordion: `<gk-menu accordion :value="accCurrent" @select="onAccSelect">
  <gk-submenu label="Getting started" open>
    <gk-menu-item value="install">Install</gk-menu-item>
    <gk-menu-item value="usage">Usage</gk-menu-item>
  </gk-submenu>
  <gk-submenu label="Components">
    <gk-menu-item value="button">Button</gk-menu-item>
    <gk-menu-item value="menu">Menu</gk-menu-item>
  </gk-submenu>
  <gk-submenu label="Theming">
    <gk-menu-item value="tokens">Tokens</gk-menu-item>
    <gk-menu-item value="dark">Dark mode</gk-menu-item>
  </gk-submenu>
</gk-menu>`,
  groups: `<gk-menu :value="grpCurrent" @select="onGrpSelect">
  <gk-menu-group label="Account">
    <gk-menu-item value="profile">Profile</gk-menu-item>
    <gk-menu-item value="security">Security</gk-menu-item>
  </gk-menu-group>
  <gk-menu-group label="Workspace">
    <gk-menu-item value="members">Members</gk-menu-item>
    <gk-menu-item value="billing">Billing</gk-menu-item>
  </gk-menu-group>
</gk-menu>`,
  horizontal: `<gk-menu mode="horizontal" :value="hzCurrent" @select="onHzSelect">
  <gk-menu-item value="home">Home</gk-menu-item>
  <gk-submenu label="Products">
    <gk-menu-item value="p1">Product 1</gk-menu-item>
    <gk-menu-item value="p2">Product 2</gk-menu-item>
    <gk-submenu label="More">
      <gk-menu-item value="m1">Add-ons</gk-menu-item>
      <gk-menu-item value="m2">Integrations</gk-menu-item>
    </gk-submenu>
  </gk-submenu>
  <gk-submenu label="Support">
    <gk-menu-item value="faq">FAQ</gk-menu-item>
    <gk-menu-item value="contact">Contact</gk-menu-item>
  </gk-submenu>
  <gk-menu-item value="about" href="#about">About (link)</gk-menu-item>
</gk-menu>`,
  disabled: `<gk-menu value="a">
  <gk-menu-item value="a">Enabled</gk-menu-item>
  <gk-menu-item value="b" disabled>Disabled item</gk-menu-item>
  <gk-submenu label="Disabled submenu" disabled>
    <gk-menu-item value="c">Never reachable</gk-menu-item>
  </gk-submenu>
  <gk-menu-item value="d">Also enabled</gk-menu-item>
</gk-menu>`,
};
</script>

# Menu

Menu is a navigation list built from four elements: `gk-menu` (container), `gk-menu-item` (a link or action), `gk-submenu` (a nested list) and `gk-menu-group` (a labelled section). It runs vertically with inline submenus, or horizontally with popup submenus, and follows the WAI-ARIA menu keyboard pattern.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Set <code>value</code> to the active item and listen for <code>select</code>; <code>e.detail.value</code> holds the chosen item's <code>value</code>. The menu updates its own <code>value</code> on selection, so binding it back is optional.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:18rem">
    <gk-menu :value="current" @select="onSelect">
      <gk-menu-item value="home">Home</gk-menu-item>
      <gk-menu-item value="docs">Documentation</gk-menu-item>
      <gk-menu-item value="pricing">Pricing</gk-menu-item>
      <gk-menu-item value="about">About</gk-menu-item>
    </gk-menu>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">Selected: {{ current }}</span>
  </div>
</DemoCard>

<DemoCard title="Icons" :code="codes.icons">
  <template #description>
    Put an inline SVG or emoji in the <code>icon</code> slot. SVGs are sized to 18px and use <code>currentColor</code>.
  </template>
  <gk-menu :value="iconCurrent" @select="onIconSelect" style="width:100%;max-width:18rem">
    <gk-menu-item value="inbox">
      <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>
      Inbox
    </gk-menu-item>
    <gk-menu-item value="starred">
      <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>
      Starred
    </gk-menu-item>
    <gk-menu-item value="sent">
      <span slot="icon">📤</span>
      Sent (emoji icon)
    </gk-menu-item>
  </gk-menu>
</DemoCard>

<DemoCard title="Submenus" :code="codes.submenus">
  <template #description>
    <code>gk-submenu</code> expands inline with an animated height and indents its children one step per level. A collapsed submenu that contains the active item is highlighted too (the <code>active-path</code> state); collapse "Products" to see it.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:18rem">
    <gk-menu :value="subCurrent" @select="onSubSelect">
      <gk-menu-item value="home">Home</gk-menu-item>
      <gk-submenu label="Products" open>
        <gk-menu-item value="p1">Product 1</gk-menu-item>
        <gk-menu-item value="p2">Product 2</gk-menu-item>
        <gk-submenu label="More">
          <gk-menu-item value="m1">Add-ons</gk-menu-item>
          <gk-menu-item value="m2">Integrations</gk-menu-item>
        </gk-submenu>
      </gk-submenu>
      <gk-submenu label="Support">
        <gk-menu-item value="faq">FAQ</gk-menu-item>
        <gk-menu-item value="contact">Contact</gk-menu-item>
      </gk-submenu>
    </gk-menu>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">Selected: {{ subCurrent }}</span>
  </div>
</DemoCard>

<DemoCard title="Accordion" :code="codes.accordion">
  <template #description>
    <code>accordion</code> keeps one submenu open per level in vertical mode: opening one closes its siblings. If several submenus start with <code>open</code>, only the first stays open.
  </template>
  <gk-menu accordion :value="accCurrent" @select="onAccSelect" style="width:100%;max-width:18rem">
    <gk-submenu label="Getting started" open>
      <gk-menu-item value="install">Install</gk-menu-item>
      <gk-menu-item value="usage">Usage</gk-menu-item>
    </gk-submenu>
    <gk-submenu label="Components">
      <gk-menu-item value="button">Button</gk-menu-item>
      <gk-menu-item value="menu">Menu</gk-menu-item>
    </gk-submenu>
    <gk-submenu label="Theming">
      <gk-menu-item value="tokens">Tokens</gk-menu-item>
      <gk-menu-item value="dark">Dark mode</gk-menu-item>
    </gk-submenu>
  </gk-menu>
</DemoCard>

<DemoCard title="Groups" :code="codes.groups">
  <template #description>
    <code>gk-menu-group</code> renders a small muted heading above its items. The heading is not focusable and labels the group for assistive technology.
  </template>
  <gk-menu :value="grpCurrent" @select="onGrpSelect" style="width:100%;max-width:18rem">
    <gk-menu-group label="Account">
      <gk-menu-item value="profile">Profile</gk-menu-item>
      <gk-menu-item value="security">Security</gk-menu-item>
    </gk-menu-group>
    <gk-menu-group label="Workspace">
      <gk-menu-item value="members">Members</gk-menu-item>
      <gk-menu-item value="billing">Billing</gk-menu-item>
    </gk-menu-group>
  </gk-menu>
</DemoCard>

<DemoCard title="Horizontal" :code="codes.horizontal">
  <template #description>
    With <code>mode="horizontal"</code> the top level becomes a menubar and each <code>gk-submenu</code> opens a popup below its trigger. The popup closes on outside click, <code>Escape</code> and when an item is selected. An item with <code>href</code> renders as a link.
  </template>
  <div style="width:100%;min-height:13rem">
    <gk-menu mode="horizontal" :value="hzCurrent" @select="onHzSelect">
      <gk-menu-item value="home">Home</gk-menu-item>
      <gk-submenu label="Products">
        <gk-menu-item value="p1">Product 1</gk-menu-item>
        <gk-menu-item value="p2">Product 2</gk-menu-item>
        <gk-submenu label="More">
          <gk-menu-item value="m1">Add-ons</gk-menu-item>
          <gk-menu-item value="m2">Integrations</gk-menu-item>
        </gk-submenu>
      </gk-submenu>
      <gk-submenu label="Support">
        <gk-menu-item value="faq">FAQ</gk-menu-item>
        <gk-menu-item value="contact">Contact</gk-menu-item>
      </gk-submenu>
      <gk-menu-item value="about" href="#about">About (link)</gk-menu-item>
    </gk-menu>
  </div>
</DemoCard>

<DemoCard title="Disabled" :code="codes.disabled">
  <template #description>
    Disabled items and submenus use opacity 0.5, cannot be activated and are skipped by arrow-key navigation (they are never the roving tab stop).
  </template>
  <gk-menu value="a" style="width:100%;max-width:18rem">
    <gk-menu-item value="a">Enabled</gk-menu-item>
    <gk-menu-item value="b" disabled>Disabled item</gk-menu-item>
    <gk-submenu label="Disabled submenu" disabled>
      <gk-menu-item value="c">Never reachable</gk-menu-item>
    </gk-submenu>
    <gk-menu-item value="d">Also enabled</gk-menu-item>
  </gk-menu>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Mode
        <select v-model="pgMode" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="vertical">vertical</option>
          <option value="horizontal">horizontal</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Size
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgAccordion" type="checkbox" /> accordion
      </label>
    </div>
    <div style="min-height:13rem">
      <gk-menu
        :mode="pgMode"
        :size="pgSize"
        :accordion="pgAccordion"
        :value="pgValue"
        :style="pgMode === 'vertical' ? 'max-width:18rem' : ''"
        @select="onPgSelect"
      >
        <gk-menu-item value="home">Home</gk-menu-item>
        <gk-submenu label="Products">
          <gk-menu-item value="p1">Product 1</gk-menu-item>
          <gk-menu-item value="p2">Product 2</gk-menu-item>
          <gk-menu-item value="p3" disabled>Product 3 (disabled)</gk-menu-item>
        </gk-submenu>
        <gk-submenu label="Support">
          <gk-menu-item value="faq">FAQ</gk-menu-item>
          <gk-menu-item value="contact">Contact</gk-menu-item>
        </gk-submenu>
        <gk-menu-item value="about">About</gk-menu-item>
      </gk-menu>
    </div>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">Selected: {{ pgValue }}</span>
  </div>
</DemoCard>

## API

### Menu Props

| Prop | Type | Default |
|------|------|---------|
| `mode` | `'vertical' \| 'horizontal'` | `'vertical'` |
| `value` | `string` | `''` |
| `accordion` | `boolean` | `false` |
| `size` | `'sm' \| 'md'` | `'md'` |

`value` is the `value` of the active item. The menu sets it when an item is selected, and writes `active` onto every matching `gk-menu-item`. In vertical mode a collapsed submenu that contains the active item gets the `active-path` state, and in horizontal mode the top-level trigger does.

`accordion` only applies to vertical mode.

### Menu Item Props

| Prop | Type | Default |
|------|------|---------|
| `value` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `href` | `string` | `undefined` |
| `active` | `boolean` | `false` |

`active` is managed by the parent `gk-menu` from its `value`. With `href` the item renders an `<a>` instead of a `<button>`; it still emits `select`.

### Submenu Props

| Prop | Type | Default |
|------|------|---------|
| `label` | `string` | `''` |
| `open` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

In a vertical menu the submenu expands inline; in a horizontal menu it opens a popup panel (nested submenus fly out to the side). Setting `open` from code does not emit `open-change`.

### Menu Group Props

| Prop | Type | Default |
|------|------|---------|
| `label` | `string` | `''` |

### Menu Slots

| Name | Description |
|------|-------------|
| default | `gk-menu-item`, `gk-submenu` and `gk-menu-group` elements |

### Menu Item Slots

| Name | Description |
|------|-------------|
| default | Item label |
| `icon` | Leading icon (inline SVG or emoji) |

### Submenu Slots

| Name | Description |
|------|-------------|
| default | `gk-menu-item`, `gk-submenu` and `gk-menu-group` children |
| `label` | Rich trigger label (replaces the `label` prop) |
| `icon` | Leading icon of the trigger |

### Menu Group Slots

| Name | Description |
|------|-------------|
| default | `gk-menu-item` elements |

### Menu Events

| Name | Description |
|------|-------------|
| `select` | An enabled item was activated; bubbles; `composed: true`; `detail: { value: string, item: HTMLElement }` |

### Submenu Events

| Name | Description |
|------|-------------|
| `open-change` | The user opened or closed the submenu; bubbles; `composed: true`; `detail: { open: boolean }` |

### CSS Parts

| Part | Element | Description |
|------|---------|-------------|
| `base` | `gk-menu` | Container of the entries (flex column, or row when horizontal) |
| `control` | `gk-menu-item` | The `<button>` / `<a>` row |
| `icon` | `gk-menu-item`, `gk-submenu` | `icon` slot wrapper |
| `label` | `gk-menu-item`, `gk-submenu` | Label wrapper |
| `trigger` | `gk-submenu` | The trigger `<button>` |
| `chevron` | `gk-submenu` | Chevron icon (rotates when open) |
| `panel` | `gk-submenu` | Inline list or popup panel holding the children |
| `group` | `gk-menu-group` | `role="group"` wrapper |
| `heading` | `gk-menu-group` | The group heading |

### Keyboard

The menu has a single tab stop (roving tabindex): the active item, or the first enabled one. Disabled items are skipped.

| Key | Vertical | Horizontal |
|-----|----------|------------|
| `Enter` / `Space` | Activate the item / toggle the submenu | Activate the item / toggle the submenu |
| `ArrowDown` / `ArrowUp` | Next / previous visible item (wraps) | Top level: `ArrowDown` opens a submenu and focuses its first item. In a popup: next / previous item (wraps) |
| `ArrowRight` | Open a closed submenu; on an open one, move into it | Top level: next entry. In a popup: open a nested submenu, otherwise next top-level entry |
| `ArrowLeft` | Close the open submenu and focus its trigger | Top level: previous entry. In a popup: back to the parent trigger, or previous top-level entry |
| `Home` / `End` | First / last visible item | First / last entry of the current level |
| `Escape` | - | Close the popup and return focus to its trigger |

### Accessibility

- `gk-menu` has `role="menu"` (vertical) or `role="menubar"` (horizontal) and a matching `aria-orientation`.
- Items are native `<button>` (or `<a>`) elements with `role="menuitem"`. The active item has `aria-current="page"`.
- Submenu triggers have `role="menuitem"`, `aria-haspopup="true"`, `aria-expanded` and `aria-controls`. Closed submenu panels are `inert` and hidden.
- `gk-menu-group` is `role="group"` and `aria-labelledby` its heading.
- Disabled buttons are natively disabled; disabled links drop their `href` and set `aria-disabled="true"`.
- Expand / collapse and popup animations are disabled under `prefers-reduced-motion: reduce`.
