<script setup lang="ts">
import { withBase } from "vitepress";

const owl = withBase("/owl.png");

const codes = {
  basic: `<gk-image src="/owl.png" alt="Owl" width="160" height="160"></gk-image>`,
  fit: `<gk-image src="/owl.png" alt="Cover" fit="cover" width="160" height="100"></gk-image>
<gk-image src="/owl.png" alt="Contain" fit="contain" width="160" height="100"></gk-image>`,
  preview: `<gk-image preview src="/owl.png" alt="Owl" width="160" height="160"></gk-image>`,
  fallback: `<gk-image src="/missing.png" alt="Missing" width="160" height="100">
  <span slot="fallback">Broken image</span>
</gk-image>`,
};
</script>

# Image

Image displays a picture with optional preview, object-fit, and fallback content. Numeric `width` and `height` are pixels.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <gk-image :src="owl" alt="Owl" width="160" height="160"></gk-image>
</DemoCard>

<DemoCard title="Fit" :code="codes.fit">
  <div style="display:flex;gap:0.75rem;flex-wrap:wrap">
    <gk-image :src="owl" alt="Cover" fit="cover" width="160" height="100"></gk-image>
    <gk-image :src="owl" alt="Contain" fit="contain" width="160" height="100"></gk-image>
  </div>
</DemoCard>

<DemoCard title="Preview" :code="codes.preview">
  <template #description>
    Set <code>preview</code> to open a full-screen overlay. In Vue, turn preview off with <code>.preview="false"</code>.
  </template>
  <gk-image preview :src="owl" alt="Owl" width="160" height="160"></gk-image>
</DemoCard>

<DemoCard title="Fallback" :code="codes.fallback">
  <gk-image src="/missing.png" alt="Missing" width="160" height="100">
    <span slot="fallback">Broken image</span>
  </gk-image>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `src` | `string` | `''` |
| `alt` | `string` | `''` |
| `width` | `number \| string` | — |
| `height` | `number \| string` | — |
| `fit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `preview` | `boolean` | `false` |

Numeric sizes are coerced with `Number()`. In Vue, set boolean false with camelCase property bindings such as `.preview="false"`.

### Slots

| Name | Description |
|------|-------------|
| `fallback` | Shown after the image fails to load |

### Events

| Name | Description |
|------|-------------|
| `error` | Native image failed |
| `gk-preview-open` | Preview overlay opened |
| `gk-preview-close` | Preview overlay closed |
