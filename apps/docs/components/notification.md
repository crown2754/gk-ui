<script setup lang="ts">
import { ref } from "vue";
import { gkNotification } from "@gk-ui/core";

const pgType = ref<"" | "info" | "success" | "warning" | "danger">("info");
const pgTitle = ref("Deployment finished");
const pgMessage = ref("Build #128 is live on production.");
const pgDuration = ref(4500);
const pgPlacement = ref<"top-right" | "top-left" | "bottom-right" | "bottom-left">("top-right");
const pgClosable = ref(true);

function showBasic() {
  gkNotification.open({
    title: "New message",
    message: "You have 3 unread messages in your inbox.",
  });
}

function showString() {
  gkNotification.info("Plain string shorthand");
}

function showInfo() {
  gkNotification.info({ title: "Info", message: "A new version is available." });
}

function showSuccess() {
  gkNotification.success({ title: "Saved", message: "Your changes have been saved." });
}

function showWarning() {
  gkNotification.warning({ title: "Storage almost full", message: "You have used 92% of your quota." });
}

function showDanger() {
  gkNotification.danger({ title: "Upload failed", message: "The server rejected the file." });
}

function showShort() {
  gkNotification.success({ title: "Quick", message: "Disappears after 1 second.", duration: 1000 });
}

function showSticky() {
  gkNotification.warning({
    title: "Sticky",
    message: "Stays until you close it.",
    duration: 0,
  });
}

function showPlacement(placement: "top-right" | "top-left" | "bottom-right" | "bottom-left") {
  gkNotification.info({
    title: placement,
    message: "Placement " + placement,
    placement,
  });
}

function showRich() {
  const body = document.createElement("div");
  const text = document.createElement("p");
  text.style.margin = "0 0 0.5rem";
  text.textContent = "Version 2.4 is ready to install.";
  const button = document.createElement("gk-button");
  button.setAttribute("variant", "primary");
  button.textContent = "Restart now";
  body.append(text, button);
  const handle = gkNotification.info({
    title: "Update available",
    content: body,
    duration: 0,
  });
  button.addEventListener("click", () => handle.close());
}

function showOnClose() {
  gkNotification.info({
    title: "Watch the reason",
    message: "Close it, or wait for the timeout.",
    duration: 3000,
    onClose: (reason) => {
      gkNotification.success({ message: "Closed by: " + reason, duration: 1500 });
    },
  });
}

function closeAll() {
  gkNotification.closeAll();
}

function showPlayground() {
  gkNotification.open({
    type: pgType.value,
    title: pgTitle.value,
    message: pgMessage.value,
    duration: Number(pgDuration.value),
    placement: pgPlacement.value,
    closable: pgClosable.value,
  });
}

const codes = {
  basic: `<gk-button @click="() => gkNotification.open({
  title: 'New message',
  message: 'You have 3 unread messages in your inbox.',
})">Open</gk-button>
<gk-button @click="() => gkNotification.info('Plain string shorthand')">String shorthand</gk-button>`,
  types: `<gk-button @click="() => gkNotification.info({ title: 'Info', message: 'A new version is available.' })">Info</gk-button>
<gk-button @click="() => gkNotification.success({ title: 'Saved', message: 'Your changes have been saved.' })">Success</gk-button>
<gk-button @click="() => gkNotification.warning({ title: 'Storage almost full', message: 'You have used 92% of your quota.' })">Warning</gk-button>
<gk-button @click="() => gkNotification.danger({ title: 'Upload failed', message: 'The server rejected the file.' })">Danger</gk-button>`,
  duration: `<gk-button @click="() => gkNotification.success({ title: 'Quick', message: 'Disappears after 1 second.', duration: 1000 })">
  1 second
</gk-button>
<gk-button @click="() => gkNotification.warning({ title: 'Sticky', message: 'Stays until you close it.', duration: 0 })">
  Duration 0 (sticky)
</gk-button>
<gk-button @click="() => gkNotification.closeAll()">Close all</gk-button>`,
  placement: `<gk-button @click="() => gkNotification.info({ title: 'top-right', placement: 'top-right' })">Top right</gk-button>
<gk-button @click="() => gkNotification.info({ title: 'top-left', placement: 'top-left' })">Top left</gk-button>
<gk-button @click="() => gkNotification.info({ title: 'bottom-right', placement: 'bottom-right' })">Bottom right</gk-button>
<gk-button @click="() => gkNotification.info({ title: 'bottom-left', placement: 'bottom-left' })">Bottom left</gk-button>`,
  rich: `function showRich() {
  const body = document.createElement('div');
  const text = document.createElement('p');
  text.textContent = 'Version 2.4 is ready to install.';
  const button = document.createElement('gk-button');
  button.setAttribute('variant', 'primary');
  button.textContent = 'Restart now';
  body.append(text, button);

  const handle = gkNotification.info({
    title: 'Update available',
    content: body,
    duration: 0,
  });
  button.addEventListener('click', () => handle.close());
}`,
  onClose: `gkNotification.info({
  title: 'Watch the reason',
  message: 'Close it, or wait for the timeout.',
  duration: 3000,
  onClose: (reason) => {
    // 'timeout' | 'close-button' | 'api'
    gkNotification.success({ message: 'Closed by: ' + reason, duration: 1500 });
  },
});`,
};
</script>

# Notification

Notification shows richer, floating feedback cards in a screen corner: a title, a message, an optional type accent and a close button. It is opened imperatively through `gkNotification`; cards stack per placement, auto-close after a delay, and pause while hovered or focused. For short, single-line toasts use [Message](./message.md).

A `gk-notification-provider` is created on `document.body` the first time you call the API. Add your own provider only if you want to set a default `placement` or a `limit`.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Call <code>gkNotification.open</code> with a <code>title</code> and <code>message</code>. Cards close themselves after 4500 ms and show a close button by default. The shorthands also accept a plain string as the message.
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button variant="primary" @click="showBasic">Open</gk-button>
    <gk-button @click="showString">String shorthand</gk-button>
  </div>
</DemoCard>

<DemoCard title="Types" :code="codes.types">
  <template #description>
    <code>info</code>, <code>success</code>, <code>warning</code> and <code>danger</code> add a coloured icon and accent bar. Warning and danger are announced assertively (<code>role="alert"</code>); the others politely (<code>role="status"</code>).
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button variant="info" @click="showInfo">Info</gk-button>
    <gk-button variant="success" @click="showSuccess">Success</gk-button>
    <gk-button variant="warning" @click="showWarning">Warning</gk-button>
    <gk-button variant="danger" @click="showDanger">Danger</gk-button>
  </div>
</DemoCard>

<DemoCard title="Duration" :code="codes.duration">
  <template #description>
    <code>duration</code> is in milliseconds (default <code>4500</code>). <code>0</code> keeps the card until it is closed. Hovering or focusing a card pauses its timer.
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button variant="success" @click="showShort">1 second</gk-button>
    <gk-button variant="warning" @click="showSticky">Duration 0 (sticky)</gk-button>
    <gk-button @click="closeAll">Close all</gk-button>
  </div>
</DemoCard>

<DemoCard title="Placement" :code="codes.placement">
  <template #description>
    Pass <code>placement</code> per call: <code>top-right</code> (default), <code>top-left</code>, <code>bottom-right</code> or <code>bottom-left</code>. Cards stack per placement; bottom placements grow upwards.
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button @click="showPlacement('top-right')">Top right</gk-button>
    <gk-button @click="showPlacement('top-left')">Top left</gk-button>
    <gk-button @click="showPlacement('bottom-right')">Bottom right</gk-button>
    <gk-button @click="showPlacement('bottom-left')">Bottom left</gk-button>
  </div>
</DemoCard>

<DemoCard title="Rich content" :code="codes.rich">
  <template #description>
    Pass a DOM node as <code>content</code> to fill the card body with links or buttons (it replaces <code>message</code>). This card is sticky and is closed from its own button through the returned handle.
  </template>
  <gk-button variant="primary" @click="showRich">Show update</gk-button>
</DemoCard>

<DemoCard title="onClose" :code="codes.onClose">
  <template #description>
    <code>onClose</code> receives the reason: <code>'timeout'</code>, <code>'close-button'</code> or <code>'api'</code> (handle, <code>closeAll</code> or <code>limit</code>).
  </template>
  <gk-button @click="showOnClose">Open with onClose</gk-button>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of options interactively, then press Open.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Type
        <select v-model="pgType" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="">plain</option>
          <option value="info">info</option>
          <option value="success">success</option>
          <option value="warning">warning</option>
          <option value="danger">danger</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Placement
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="top-right">top-right</option>
          <option value="top-left">top-left</option>
          <option value="bottom-right">bottom-right</option>
          <option value="bottom-left">bottom-left</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Title
        <input v-model="pgTitle" type="text" style="min-width:10rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Message
        <input v-model="pgMessage" type="text" style="min-width:14rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Duration (ms)
        <input v-model.number="pgDuration" type="number" min="0" step="500" style="width:7rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgClosable" type="checkbox" /> closable
      </label>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
      <gk-button variant="primary" @click="showPlayground">Open</gk-button>
      <gk-button @click="closeAll">Close all</gk-button>
    </div>
  </div>
</DemoCard>

## Provider

Mount your own provider to set the default `placement` or cap the visible cards per placement with `limit`. The most recently interacted-with provider is the one `gkNotification` uses.

```html
<gk-notification-provider placement="bottom-right" limit="3">
  <!-- your app -->
</gk-notification-provider>
```

## API

### `gkNotification`

Imported from `@gk-ui/core`. If no `<gk-notification-provider>` is connected, one is created on `document.body`.

| Method | Signature | Notes |
|--------|-----------|-------|
| `open` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | Plain notification; a string is used as `message` |
| `info` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'info'` |
| `success` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'success'` |
| `warning` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'warning'` |
| `danger` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'danger'` |
| `closeAll` | `() => void` | Closes everything on the active provider (reason `'api'`); never creates a provider |

**`GkNotificationOptions`**

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `title` | `string` | — | Heading |
| `message` | `string` | — | Plain-text body |
| `content` | `Node` | — | Rich body; replaces `message` |
| `type` | `'info' \| 'success' \| 'warning' \| 'danger' \| ''` | `''` | Shorthands set it for you |
| `duration` | `number` | `4500` | Milliseconds; `0` is sticky |
| `closable` | `boolean` | `true` | Close button (the API defaults it on; the element defaults it off) |
| `placement` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | provider's `placement` | |
| `onClose` | `(reason: 'timeout' \| 'close-button' \| 'api') => void` | — | Called once when the card closes |
| `key` | `string` | auto | Re-opening a still-open key updates that card in place and restarts its timer |

**`GkNotificationHandle`:** `{ key: string; close(): void; update(patch): void }`. `close()` uses reason `'api'`; `update` accepts `title`, `message`, `content`, `type`, `duration`, `closable` and `onClose`. Both are no-ops once the card is closed.

### `gk-notification-provider` Props

| Prop | Type | Default |
|------|------|---------|
| `placement` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` |
| `limit` | `number` | `0` |

`placement` is the default for calls without one. `limit` caps the visible cards **per placement**; when exceeded, the oldest is closed (reason `'api'`). `0` means unlimited.

### `gk-notification-provider` Slots

| Name | Description |
|------|-------------|
| default | Application / page content |

### `gk-notification-provider` Methods

| Method | Description |
|--------|-------------|
| `open(options)` | Same as `gkNotification.open`, on this provider |
| `close(key)` | Close one notification by key |
| `closeAll()` | Close all notifications on this provider |

### `gk-notification` Props

The element is what the provider renders; you can also use it directly.

| Prop | Type | Default |
|------|------|---------|
| `title` | `string` | `''` |
| `message` | `string` | `''` |
| `type` | `'info' \| 'success' \| 'warning' \| 'danger' \| ''` | `''` |
| `duration` | `number` | `4500` |
| `closable` | `boolean` | `false` |

`duration` is coerced with `Number()`, so attribute and Vue string values work. `0` disables auto-close.

### `gk-notification` Slots

| Name | Description |
|------|-------------|
| default | Rich body; overrides `message` |

### `gk-notification` Methods

| Method | Description |
|--------|-------------|
| `close(reason?)` | Fire `close` (default reason `'api'`), play the leave animation and remove the element |
| `restartTimer()` | Restart the auto-close countdown |

### `gk-notification` Events

| Name | Detail | Description |
|------|--------|-------------|
| `close` | `{ reason: 'timeout' \| 'close-button' \| 'api' }` | Fired once when closing starts; bubbles, `composed: true`, not cancelable. The element then removes itself |

### CSS Parts (`gk-notification`)

| Part | Description |
|------|-------------|
| `base` | Card surface |
| `icon` | Type icon |
| `body` | Title + content wrapper |
| `title` | Title |
| `content` | Message / slot wrapper |
| `close` | Close button |

### CSS Custom Properties

| Property | Description |
|----------|-------------|
| `--gk-notification-width` | Card width (default `360px`) |
| `--gk-notification-accent` | Accent colour of the bar and icon |

### Accessibility

- `info`, `success` and plain notifications use `role="status"` with `aria-live="polite"`; `warning` and `danger` use `role="alert"` with `aria-live="assertive"`.
- The timer pauses while the pointer is over a card or focus is inside it, and resumes afterwards. Prefer `duration: 0` for messages users must act on.
- The close button is a native `<button>` labelled “Close”.
- Enter and leave animations are disabled under `prefers-reduced-motion: reduce`.
