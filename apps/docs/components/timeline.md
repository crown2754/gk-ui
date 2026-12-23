<script setup lang="ts">
import { ref } from "vue";

const pgType = ref<"default" | "brand" | "success" | "warning" | "danger">("brand");
const pgPlacement = ref<"top" | "bottom">("bottom");
const pgSize = ref<"sm" | "md">("md");
const pgHollow = ref(false);
const pgReverse = ref(false);
const pgTimestamp = ref(true);

const codes = {
  basic: `<gk-timeline>
  <gk-timeline-item timestamp="2026-03-01">Project created</gk-timeline-item>
  <gk-timeline-item timestamp="2026-03-08">First prototype shared</gk-timeline-item>
  <gk-timeline-item timestamp="2026-03-20">Public beta released</gk-timeline-item>
</gk-timeline>`,
  types: `<gk-timeline>
  <gk-timeline-item type="default">Default</gk-timeline-item>
  <gk-timeline-item type="brand">Brand</gk-timeline-item>
  <gk-timeline-item type="success">Deployment succeeded</gk-timeline-item>
  <gk-timeline-item type="warning">Build is slower than usual</gk-timeline-item>
  <gk-timeline-item type="danger">Health check failed</gk-timeline-item>
</gk-timeline>`,
  hollow: `<gk-timeline>
  <gk-timeline-item type="success">Completed step</gk-timeline-item>
  <gk-timeline-item type="brand" hollow>Current step</gk-timeline-item>
  <gk-timeline-item hollow>Upcoming step</gk-timeline-item>
</gk-timeline>`,
  dot: `<gk-timeline>
  <gk-timeline-item type="success" timestamp="09:00">
    <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
    Order confirmed
  </gk-timeline-item>
  <gk-timeline-item type="brand" timestamp="11:30">
    <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="1" y="6" width="14" height="10" rx="1" /><path d="M15 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
    </svg>
    Out for delivery
  </gk-timeline-item>
  <gk-timeline-item timestamp="Tomorrow">
    <span slot="dot" aria-hidden="true">📦</span>
    Arrives at your door
  </gk-timeline-item>
</gk-timeline>`,
  placement: `<gk-timeline>
  <gk-timeline-item timestamp="2026-03-01">Timestamp below (default)</gk-timeline-item>
  <gk-timeline-item timestamp="2026-03-08" timestamp-placement="top">Timestamp above</gk-timeline-item>
  <gk-timeline-item>
    <time slot="timestamp" datetime="2026-03-20">Mar 20 &middot; custom slot</time>
    Timestamp from the slot
  </gk-timeline-item>
</gk-timeline>`,
  reverse: `<gk-timeline reverse>
  <gk-timeline-item timestamp="Step 1 (first in the DOM)">Oldest</gk-timeline-item>
  <gk-timeline-item timestamp="Step 2">Middle</gk-timeline-item>
  <gk-timeline-item timestamp="Step 3 (last in the DOM)">Newest</gk-timeline-item>
</gk-timeline>`,
  size: `<gk-timeline size="sm">
  <gk-timeline-item timestamp="09:00">Small size</gk-timeline-item>
  <gk-timeline-item timestamp="10:00">Tighter spacing and smaller text</gk-timeline-item>
</gk-timeline>`,
};
</script>

# Timeline

Timeline lists events in order along a vertical line, such as an activity log, a changelog, or order tracking. Put `gk-timeline-item` elements inside `gk-timeline`; each item has a dot on the line and its content on the right.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Default slot content is the item body. <code>timestamp</code> adds a muted line below it. The parent hides the line under the last item for you.
  </template>
  <gk-timeline>
    <gk-timeline-item timestamp="2026-03-01">Project created</gk-timeline-item>
    <gk-timeline-item timestamp="2026-03-08">First prototype shared</gk-timeline-item>
    <gk-timeline-item timestamp="2026-03-20">Public beta released</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Types" :code="codes.types">
  <template #description>
    <code>type</code> colors the dot: <code>default</code>, <code>brand</code>, <code>success</code>, <code>warning</code>, or <code>danger</code>.
  </template>
  <gk-timeline>
    <gk-timeline-item type="default">Default</gk-timeline-item>
    <gk-timeline-item type="brand">Brand</gk-timeline-item>
    <gk-timeline-item type="success">Deployment succeeded</gk-timeline-item>
    <gk-timeline-item type="warning">Build is slower than usual</gk-timeline-item>
    <gk-timeline-item type="danger">Health check failed</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Hollow dot" :code="codes.hollow">
  <template #description>
    <code>hollow</code> turns the dot into a ring, which works well for the current or upcoming steps.
  </template>
  <gk-timeline>
    <gk-timeline-item type="success">Completed step</gk-timeline-item>
    <gk-timeline-item type="brand" hollow>Current step</gk-timeline-item>
    <gk-timeline-item hollow>Upcoming step</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Custom dot" :code="codes.dot">
  <template #description>
    The <code>dot</code> slot replaces the circle with an icon or emoji. Size it to about 16px. It inherits the <code>type</code> color through <code>currentColor</code>, and is hidden from assistive technology, so keep the meaning in the text.
  </template>
  <gk-timeline>
    <gk-timeline-item type="success" timestamp="09:00">
      <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      Order confirmed
    </gk-timeline-item>
    <gk-timeline-item type="brand" timestamp="11:30">
      <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="1" y="6" width="14" height="10" rx="1" /><path d="M15 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
      </svg>
      Out for delivery
    </gk-timeline-item>
    <gk-timeline-item timestamp="Tomorrow">
      <span slot="dot" aria-hidden="true">📦</span>
      Arrives at your door
    </gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Timestamp placement" :code="codes.placement">
  <template #description>
    <code>timestamp-placement</code> puts the timestamp <code>bottom</code> (default) or <code>top</code> of the content. The <code>timestamp</code> slot overrides the prop, for example to render a semantic <code>&lt;time&gt;</code>.
  </template>
  <gk-timeline>
    <gk-timeline-item timestamp="2026-03-01">Timestamp below (default)</gk-timeline-item>
    <gk-timeline-item timestamp="2026-03-08" timestamp-placement="top">Timestamp above</gk-timeline-item>
    <gk-timeline-item>
      <time slot="timestamp" datetime="2026-03-20">Mar 20 &middot; custom slot</time>
      Timestamp from the slot
    </gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Reverse" :code="codes.reverse">
  <template #description>
    <code>reverse</code> flips the <em>visual</em> order with <code>flex-direction: column-reverse</code>, so the last item in the DOM appears at the top (handy for newest-first feeds). The DOM order, and therefore the screen reader order, does not change, and the line is still hidden under the item that is visually last (the first one in the DOM).
  </template>
  <gk-timeline reverse>
    <gk-timeline-item timestamp="Step 1 (first in the DOM)">Oldest</gk-timeline-item>
    <gk-timeline-item timestamp="Step 2">Middle</gk-timeline-item>
    <gk-timeline-item timestamp="Step 3 (last in the DOM)">Newest</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Small size" :code="codes.size">
  <template #description>
    <code>size="sm"</code> uses a smaller dot, tighter spacing, and smaller text.
  </template>
  <gk-timeline size="sm">
    <gk-timeline-item timestamp="09:00">Small size</gk-timeline-item>
    <gk-timeline-item timestamp="10:00">Tighter spacing and smaller text</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively. The item props are applied to every item.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Type
        <select v-model="pgType" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="default">default</option>
          <option value="brand">brand</option>
          <option value="success">success</option>
          <option value="warning">warning</option>
          <option value="danger">danger</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Timestamp placement
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="bottom">bottom</option>
          <option value="top">top</option>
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
        <input v-model="pgHollow" type="checkbox" /> hollow
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgReverse" type="checkbox" /> reverse
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgTimestamp" type="checkbox" /> timestamp
      </label>
    </div>
    <gk-timeline :size="pgSize" :reverse="pgReverse">
      <gk-timeline-item
        :type="pgType"
        :hollow="pgHollow"
        :timestamp-placement="pgPlacement"
        :timestamp="pgTimestamp ? '2026-03-01' : ''"
      >
        Project created
      </gk-timeline-item>
      <gk-timeline-item
        :type="pgType"
        :hollow="pgHollow"
        :timestamp-placement="pgPlacement"
        :timestamp="pgTimestamp ? '2026-03-08' : ''"
      >
        First prototype shared
      </gk-timeline-item>
      <gk-timeline-item
        :type="pgType"
        :hollow="pgHollow"
        :timestamp-placement="pgPlacement"
        :timestamp="pgTimestamp ? '2026-03-20' : ''"
      >
        Public beta released
      </gk-timeline-item>
    </gk-timeline>
  </div>
</DemoCard>

## API

### Timeline Props

| Prop | Type | Default |
|------|------|---------|
| `reverse` | `boolean` | `false` |
| `size` | `'sm' \| 'md'` | `'md'` |

`reverse` only changes the visual order (`flex-direction: column-reverse`). The DOM order, tab order, and screen reader order stay as written. The parent keeps `last` correct for you: with `reverse` the first item in the DOM is the visually last one and loses its line. `size` is passed down to every item, so do not set it on `gk-timeline-item` yourself. Both props are reflected as attributes.

### Timeline Slots

| Name | Description |
|------|-------------|
| default | `gk-timeline-item` elements. Items added, removed, or reordered later are picked up automatically |

### Timeline Events

None.

### Item Props

| Prop | Type | Default |
|------|------|---------|
| `timestamp` | `string` | `''` |
| `timestampPlacement` (attr `timestamp-placement`) | `'top' \| 'bottom'` | `'bottom'` |
| `type` | `'default' \| 'brand' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `hollow` | `boolean` | `false` |
| `last` | `boolean` | `false` |

`timestamp-placement` is relative to the content. `last` and `size` are set by the parent `gk-timeline` and reflected as attributes; any value you set on `last` is overwritten. The timestamp area is hidden when there is neither a `timestamp` nor a `timestamp` slot, and the body area is hidden when the default slot is empty.

### Item Slots

| Name | Description |
|------|-------------|
| default | The item content |
| `dot` | Replaces the dot (for example an icon or emoji) |
| `timestamp` | Rich timestamp; overrides the `timestamp` prop |

### Item CSS Parts

| Part | Description |
|------|-------------|
| `base` | Row wrapper holding the rail and the content |
| `rail` | Column holding the dot and the line (decorative) |
| `dot` | The dot, or the wrapper of the `dot` slot |
| `line` | Line to the next item (not rendered on the last item) |
| `content` | Column holding the body and timestamp |
| `timestamp` | Timestamp container |
| `body` | Default-slot wrapper |

`gk-timeline` renders only a `<slot>` and has no CSS parts.

### Accessibility

- `gk-timeline` has `role="list"` and each `gk-timeline-item` has `role="listitem"`, set on the host elements unless you provide your own role.
- The dot, the custom `dot` slot, and the line are wrapped in an `aria-hidden="true"` rail, so they are not announced. Put anything important, including the meaning of a type color or icon, in the text content.
- Type is conveyed by color only. For success or failure states, say so in the text.
- For a machine-readable date, use a `<time datetime="...">` element in the `timestamp` slot.
- There are no focusable elements and no animations.
