<script setup lang="ts">
import { withBase } from "vitepress";

const owl = withBase("/owl.png");

const codes = {
  basic: `<gk-image src="/owl.png" alt="Owl" width="160" height="160"></gk-image>`,
  fit: `<gk-image src="/owl.png" alt="Cover" fit="cover" width="160" height="100"></gk-image>
<gk-image src="/owl.png" alt="Contain" fit="contain" width="160" height="100"></gk-image>`,
  preview: `<gk-image preview src="/owl.png" alt="Owl" width="160" height="160"></gk-image>`,
  fallback: `<gk-image src="/missing.png" alt="Missing" width="160" height="100">
  <span slot="fallback">圖片損壞</span>
</gk-image>`,
};
</script>

# Image 圖片

顯示圖片，可開啟預覽、設定 object-fit，以及載入失敗時的替代內容。數字型 `width` 與 `height` 單位為像素。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <gk-image :src="owl" alt="Owl" width="160" height="160"></gk-image>
</DemoCard>

<DemoCard title="填滿方式" :code="codes.fit">
  <div style="display:flex;gap:0.75rem;flex-wrap:wrap">
    <gk-image :src="owl" alt="Cover" fit="cover" width="160" height="100"></gk-image>
    <gk-image :src="owl" alt="Contain" fit="contain" width="160" height="100"></gk-image>
  </div>
</DemoCard>

<DemoCard title="預覽" :code="codes.preview">
  <template #description>
    設定 <code>preview</code> 可開啟全螢幕預覽。在 Vue 中若要關閉，請用 <code>.preview="false"</code>。
  </template>
  <gk-image preview :src="owl" alt="Owl" width="160" height="160"></gk-image>
</DemoCard>

<DemoCard title="替代內容" :code="codes.fallback">
  <gk-image src="/missing.png" alt="Missing" width="160" height="100">
    <span slot="fallback">圖片損壞</span>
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

數字尺寸會以 `Number()` 轉換。在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.preview="false"`。

### Slots

| Name | Description |
|------|-------------|
| `fallback` | 圖片載入失敗時顯示 |

### Events

| Name | Description |
|------|-------------|
| `error` | 圖片載入失敗 |
| `gk-preview-open` | 預覽層開啟 |
| `gk-preview-close` | 預覽層關閉 |
