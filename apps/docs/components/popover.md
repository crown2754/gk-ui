<script setup lang="ts">
import { ref } from "vue";

const manualOpen = ref(false);
const lastEvent = ref("—");
const pgHeading = ref("Popover title");
const pgContent = ref("Rich floating content anchored to the trigger.");
const pgPlacement = ref<"top" | "bottom" | "left" | "right">("bottom");
const pgTrigger = ref<"click" | "hover" | "focus" | "manual">("click");
const pgWidth = ref("");
const pgArrow = ref(true);
const pgDisabled = ref(false);
const pgOpen = ref(false);

function onOpenChange(e: CustomEvent<{ open: boolean }>) {
  lastEvent.value = `open-change → open: ${e.detail.open}`;
}

const codes = {
  basic: `<gk-popover content="Popovers can hold longer text than a tooltip.">
  <gk-button>Open popover</gk-button>
</gk-popover>`,
  heading: `<gk-popover heading="Delete project?" width="18rem">
  <gk-button variant="danger">Delete</gk-button>
  <div slot="content">This permanently removes the project and its data.</div>
  <div slot="footer">
    <gk-button size="sm" variant="secondary">Cancel</gk-button>
    <gk-button size="sm" variant="danger">Delete</gk-button>
  </div>
</gk-popover>`,
  placement: `<gk-popover heading="Top" content="Opens above." placement="top"><gk-button>Top</gk-button></gk-popover>
<gk-popover heading="Bottom" content="Opens below." placement="bottom"><gk-button>Bottom</gk-button></gk-popover>
<gk-popover heading="Left" content="Opens to the left." placement="left"><gk-button>Left</gk-button></gk-popover>
<gk-popover heading="Right" content="Opens to the right." placement="right"><gk-button>Right</gk-button></gk-popover>`,
  trigger: `<!-- host: const lastEvent = ref("—"); function onOpenChange(e: CustomEvent<{ open: boolean }>) { lastEvent.value = "open: " + e.detail.open } -->
<gk-popover heading="Click" content="Click again or click outside to close." trigger="click" @open-change="onOpenChange">
  <gk-button>click</gk-button>
</gk-popover>
<gk-popover heading="Hover" content="Opens after a short delay; move onto the panel to keep it open." trigger="hover" @open-change="onOpenChange">
  <gk-button>hover</gk-button>
</gk-popover>
<gk-popover heading="Focus" content="Opens while the trigger has focus." trigger="focus" @open-change="onOpenChange">
  <gk-button>focus</gk-button>
</gk-popover>
<span>{{ lastEvent }}</span>`,
  rich: `<gk-popover width="20rem">
  <gk-button>Rich content</gk-button>
  <strong slot="heading">Keyboard shortcuts</strong>
  <div slot="content">
    <p style="margin: 0 0 8px">Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
    <label>Name <input type="text" placeholder="Interactive content works" /></label>
  </div>
</gk-popover>`,
  noArrow: `<gk-popover heading="No arrow" content="The arrow is hidden." :arrow="false">
  <gk-button>No arrow</gk-button>
</gk-popover>`,
  controlled: `<!-- host: const manualOpen = ref(false) -->
<gk-button @click="manualOpen = !manualOpen">
  {{ manualOpen ? "Hide" : "Show" }} popover
</gk-button>
<gk-popover
  heading="Controlled"
  content="Visibility is driven by the open prop. Escape asks to close."
  trigger="manual"
  placement="right"
  :open="manualOpen"
  @open-change="manualOpen = $event.detail.open"
>
  <gk-button variant="secondary">Target</gk-button>
</gk-popover>`,
};
</script>

# Popover

Popover is a rich floating panel anchored to a trigger. Unlike [Tooltip](/components/tooltip) it can have a title, arbitrary and interactive content, and a footer of actions. The panel is portaled to `document.body`, so it is never clipped by `overflow: hidden` containers, and it flips to the opposite side when it does not fit in the viewport.

The panel always uses light surface colors (`--gk-color-surface` / `--gk-color-on-surface`), like Dialog and Select panels, so it stays readable on the dark docs theme.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Wrap a trigger in <code>&lt;gk-popover&gt;</code> and set <code>content</code>. The default trigger is <code>click</code>; click outside or press <kbd>Esc</kbd> to close.
  </template>
  <gk-popover content="Popovers can hold longer text than a tooltip.">
    <gk-button>Open popover</gk-button>
  </gk-popover>
</DemoCard>

<DemoCard title="Heading + footer actions" :code="codes.heading">
  <template #description>
    Add a <code>heading</code> prop (or <code>slot="heading"</code>), body content, and a <code>slot="footer"</code> row of actions. The footer is right-aligned and hidden when empty.
  </template>
  <gk-popover heading="Delete project?" width="18rem">
    <gk-button variant="danger">Delete</gk-button>
    <div slot="content">This permanently removes the project and its data.</div>
    <div slot="footer">
      <gk-button size="sm" variant="secondary">Cancel</gk-button>
      <gk-button size="sm" variant="danger">Delete</gk-button>
    </div>
  </gk-popover>
</DemoCard>

<DemoCard title="Placement" :code="codes.placement">
  <template #description>
    <code>placement</code> is <code>bottom</code> (default), <code>top</code>, <code>left</code>, or <code>right</code>. When the requested side does not fit the viewport, the popover flips to the opposite side.
  </template>
  <gk-popover heading="Top" content="Opens above." placement="top"><gk-button>Top</gk-button></gk-popover>
  <gk-popover heading="Bottom" content="Opens below." placement="bottom"><gk-button>Bottom</gk-button></gk-popover>
  <gk-popover heading="Left" content="Opens to the left." placement="left"><gk-button>Left</gk-button></gk-popover>
  <gk-popover heading="Right" content="Opens to the right." placement="right"><gk-button>Right</gk-button></gk-popover>
</DemoCard>

<DemoCard title="Trigger modes" :code="codes.trigger">
  <template #description>
    <code>click</code> (default), <code>hover</code> (with <code>delay</code> / <code>hideDelay</code>), <code>focus</code>, and <code>manual</code>. User-driven visibility changes fire <code>open-change</code>.
  </template>
  <gk-popover heading="Click" content="Click again or click outside to close." trigger="click" @open-change="onOpenChange">
    <gk-button>click</gk-button>
  </gk-popover>
  <gk-popover heading="Hover" content="Opens after a short delay; move onto the panel to keep it open." trigger="hover" @open-change="onOpenChange">
    <gk-button>hover</gk-button>
  </gk-popover>
  <gk-popover heading="Focus" content="Opens while the trigger has focus." trigger="focus" @open-change="onOpenChange">
    <gk-button>focus</gk-button>
  </gk-popover>
  <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">{{ lastEvent }}</span>
</DemoCard>

<DemoCard title="Rich content (slots)" :code="codes.rich">
  <template #description>
    Use <code>slot="heading"</code> and <code>slot="content"</code> for arbitrary markup, including interactive controls. While open, the slotted nodes are <em>moved</em> (not cloned) into the portaled panel, so event listeners and Vue bindings keep working; they return to their original position when the popover closes.
  </template>
  <gk-popover width="20rem">
    <gk-button>Rich content</gk-button>
    <strong slot="heading">Keyboard shortcuts</strong>
    <div slot="content">
      <p style="margin: 0 0 8px">Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
      <label>Name <input type="text" placeholder="Interactive content works" /></label>
    </div>
  </gk-popover>
</DemoCard>

<DemoCard title="No arrow" :code="codes.noArrow">
  <template #description>
    The arrow is on by default. Use <code>:arrow="false"</code> to hide it (a boolean attribute cannot express <code>false</code>, so set the property in Vue).
  </template>
  <gk-popover heading="No arrow" content="The arrow is hidden." :arrow="false">
    <gk-button>No arrow</gk-button>
  </gk-popover>
</DemoCard>

<DemoCard title="Controlled (manual)" :code="codes.controlled">
  <template #description>
    With <code>trigger="manual"</code> the popover ignores pointer, focus, and outside-click interaction; bind <code>:open</code> and listen to <code>@open-change</code> to stay in sync (Escape still requests a close).
  </template>
  <gk-button @click="manualOpen = !manualOpen">
    {{ manualOpen ? "Hide" : "Show" }} popover
  </gk-button>
  <gk-popover
    heading="Controlled"
    content="Visibility is driven by the open prop. Escape asks to close."
    trigger="manual"
    placement="right"
    :open="manualOpen"
    @open-change="manualOpen = $event.detail.open"
  >
    <gk-button variant="secondary">Target</gk-button>
  </gk-popover>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Heading
        <input v-model="pgHeading" type="text" style="min-width:10rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Content
        <input v-model="pgContent" type="text" style="min-width:14rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Placement
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="top">top</option>
          <option value="bottom">bottom</option>
          <option value="left">left</option>
          <option value="right">right</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Trigger
        <select v-model="pgTrigger" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="click">click</option>
          <option value="hover">hover</option>
          <option value="focus">focus</option>
          <option value="manual">manual</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Width
        <input v-model="pgWidth" type="text" placeholder="auto, e.g. 20rem" style="width:9rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgArrow" type="checkbox" /> arrow
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
      <label v-if="pgTrigger === 'manual'" style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgOpen" type="checkbox" /> open
      </label>
    </div>
    <div style="padding:2rem 0">
      <gk-popover
        :heading="pgHeading"
        :content="pgContent"
        :placement="pgPlacement"
        :trigger="pgTrigger"
        :width="pgWidth"
        :arrow="pgArrow"
        :disabled="pgDisabled"
        :open="pgTrigger === 'manual' ? pgOpen : undefined"
      >
        <gk-button>Target</gk-button>
      </gk-popover>
    </div>
  </div>
</DemoCard>

## API

### Popover Props

| Prop | Type | Default |
|------|------|---------|
| `heading` | `string` | `''` |
| `content` | `string` | `''` |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` |
| `trigger` | `'click' \| 'hover' \| 'focus' \| 'manual'` | `'click'` |
| `open` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `arrow` | `boolean` | `true` |
| `width` | `string` (CSS width) | `''` (auto) |
| `offset` | `number` (px) | `8` |
| `delay` | `number` (ms) | `100` |
| `hideDelay` (attr `hide-delay`) | `number` (ms) | `100` |
| `closeOnOutside` (attr `close-on-outside`) | `boolean` | `true` |

- `placement` is reflected. If the requested side does not fit the viewport, the popover flips to the opposite side (when that side fits).
- `click` toggles on click of the trigger. It closes on an outside click (unless `closeOnOutside` is `false`) and on Escape.
- `hover` opens after `delay` on pointer enter and closes after `hideDelay` on pointer leave; moving the pointer onto the panel keeps it open. `delay` / `hideDelay` apply to the `hover` and `focus` triggers; click and Escape are immediate.
- `focus` opens while the trigger (or the panel) has focus and closes when focus leaves both.
- `manual` ignores pointer, focus, and outside-click interaction; only `open` controls visibility. Escape still sets `open` to `false` and fires `open-change`, so bind `@open-change` to stay in sync.
- `arrow` and `closeOnOutside` default to `true`. In raw HTML a boolean attribute cannot express `false`; use the property or Vue `:arrow="false"` / `:closeOnOutside="false"` (use the camelCase name so Vue sets the property rather than an attribute).
- `width` is any CSS width (for example `20rem`). By default the panel is sized to its content, with `min-width: 12rem` and `max-width: 24rem`.
- Numeric props are coerced with `Number()`, so string values set by frameworks (`offset="12"`) work.
- `disabled` prevents opening and removes an open panel.

### Popover Slots

| Name | Description |
|------|-------------|
| default | The trigger element; the host is `display: inline-block` |
| `content` | Rich body content; overrides the `content` prop |
| `heading` | Rich title; overrides the `heading` prop |
| `footer` | Actions row, right-aligned; hidden when empty |

Because the panel is portaled to `document.body`, slotted nodes cannot render inside the shadow DOM. While the popover is open, the `heading`, `content`, and `footer` nodes are **moved** (not cloned) into the panel, and restored to their original position in the host when it closes or the element is disconnected. Event listeners and framework bindings on those nodes stay intact. Note that, while open, those nodes are not children of the host (and are styled from the document, not from the host's shadow root).

### Popover Events

| Name | Description |
|------|-------------|
| `open-change` | Visibility changed from user interaction (click, hover, focus, Escape, outside click); bubbles; `composed: true`; `detail: { open: boolean }`. Not fired when `open` is set programmatically. |

### CSS Parts

| Part | Description |
|------|-------------|
| `trigger` | Inline wrapper around the default slot |

The floating panel is portaled to `document.body` and lives outside the shadow root, so it is not exposed as a part. It is a `div.gk-popover-panel` styled from design tokens (`--gk-color-surface`, `--gk-color-on-surface`, `--gk-color-border`, `--gk-radius-md`, `--gk-shadow-md`), with `z-index: 2100`. Its sections are `.gk-popover-panel__heading`, `.gk-popover-panel__body`, and `.gk-popover-panel__footer`; the arrow is `.gk-popover-panel__arrow` and the active side is in `data-placement`. Styles are injected once as `<style id="gk-popover-styles">` in `document.head`.

### Accessibility

- The panel has `role="dialog"` (non-modal, focus is not trapped) and a unique `id`. When a heading is present it has `aria-labelledby` pointing at it.
- The first element in the default slot gets `aria-haspopup="dialog"` and `aria-expanded`; while open it also gets `aria-controls` pointing at the panel.
- With `trigger="click"`, opening moves focus into the panel only if it contains a focusable element, and Escape closes it and returns focus to the trigger.
- Escape closes an open popover for every trigger mode.
- The panel is removed from the document when closed and when the element is disconnected.
