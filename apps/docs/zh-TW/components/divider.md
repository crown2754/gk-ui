<script setup lang="ts">
import { ref } from "vue";

const pgDirection = ref<"horizontal" | "vertical">("horizontal");
const pgPlacement = ref<"left" | "center" | "right">("center");
const pgSize = ref<"sm" | "md" | "lg">("md");
const pgDashed = ref(false);
const pgText = ref("章節");

const codes = {
  basic: `<p>上方內容</p>
<gk-divider></gk-divider>
<p>下方內容</p>`,
  text: `<gk-divider>置中</gk-divider>
<gk-divider title-placement="left">靠左</gk-divider>
<gk-divider title-placement="right">靠右</gk-divider>`,
  dashed: `<gk-divider dashed></gk-divider>
<gk-divider dashed>虛線與文字</gk-divider>`,
  vertical: `<div>
  <a href="#">首頁</a>
  <gk-divider direction="vertical"></gk-divider>
  <a href="#">文件</a>
  <gk-divider direction="vertical"></gk-divider>
  <a href="#">GitHub</a>
</div>`,
  size: `<gk-divider size="sm">小</gk-divider>
<gk-divider size="md">中</gk-divider>
<gk-divider size="lg">大</gk-divider>

<a href="#">連結</a>
<gk-divider direction="vertical" size="lg"></gk-divider>
<a href="#">連結</a>`,
};
</script>

# Divider 分隔線

分隔線以 1px 線條區隔內容。可為水平並附帶可選標籤，也可為垂直，用於行內項目之間。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    水平分隔線會填滿可用寬度，預設沒有標籤。
  </template>
  <div style="width:100%">
    <p style="margin:0">上方內容</p>
    <gk-divider></gk-divider>
    <p style="margin:0">下方內容</p>
  </div>
</DemoCard>

<DemoCard title="附文字" :code="codes.text">
  <template #description>
    預設插槽文字會成為標籤。以 <code>title-placement</code> 設定位置：<code>left</code>、<code>center</code>（預設）或 <code>right</code>；靠左或靠右時，標籤該側會保留約 5% 的短線。
  </template>
  <div style="width:100%">
    <gk-divider>置中</gk-divider>
    <gk-divider title-placement="left">靠左</gk-divider>
    <gk-divider title-placement="right">靠右</gk-divider>
  </div>
</DemoCard>

<DemoCard title="虛線" :code="codes.dashed">
  <template #description>
    <code>dashed</code> 會把線條由實線改為虛線。
  </template>
  <div style="width:100%">
    <gk-divider dashed></gk-divider>
    <gk-divider dashed>虛線與文字</gk-divider>
  </div>
</DemoCard>

<DemoCard title="垂直" :code="codes.vertical">
  <template #description>
    <code>direction="vertical"</code> 會渲染高度為 1em 的行內線條，插槽內容會被忽略。
  </template>
  <div>
    <a href="#" @click.prevent>首頁</a>
    <gk-divider direction="vertical"></gk-divider>
    <a href="#" @click.prevent>文件</a>
    <gk-divider direction="vertical"></gk-divider>
    <a href="#" @click.prevent>GitHub</a>
  </div>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    <code>size</code> 控制間距：<code>sm</code> / <code>md</code> / <code>lg</code> 的水平邊距為 8 / 16 / 24px，垂直（行內）邊距為 6 / 8 / 12px。
  </template>
  <div style="width:100%">
    <gk-divider size="sm">小</gk-divider>
    <gk-divider size="md">中</gk-divider>
    <gk-divider size="lg">大</gk-divider>
    <div>
      <a href="#" @click.prevent>連結</a>
      <gk-divider direction="vertical" size="lg"></gk-divider>
      <a href="#" @click.prevent>連結</a>
    </div>
  </div>
</DemoCard>

<DemoCard title="互動場">
  <template #description>
    自由組合屬性並即時預覽。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        方向
        <select v-model="pgDirection" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="horizontal">horizontal</option>
          <option value="vertical">vertical</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        標題位置
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="left">left</option>
          <option value="center">center</option>
          <option value="right">right</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        尺寸
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        文字
        <input v-model="pgText" type="text" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDashed" type="checkbox" /> dashed
      </label>
    </div>
    <div v-if="pgDirection === 'horizontal'" style="width:100%">
      <p style="margin:0">上方內容</p>
      <gk-divider :title-placement="pgPlacement" :size="pgSize" :dashed="pgDashed">{{ pgText }}</gk-divider>
      <p style="margin:0">下方內容</p>
    </div>
    <div v-else>
      <span>左</span>
      <gk-divider direction="vertical" :size="pgSize" :dashed="pgDashed"></gk-divider>
      <span>右</span>
    </div>
  </div>
</DemoCard>

## API

### Divider Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `titlePlacement`（屬性 `title-placement`） | `'left' \| 'center' \| 'right'` | `'center'` |
| `dashed` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |

`titlePlacement` 僅適用於有標籤文字的水平分隔線。`size` 只控制間距：水平邊距 8 / 16 / 24px，垂直（行內）邊距 6 / 8 / 12px。

### Divider Slots

| 名稱 | 說明 |
|------|------|
| default | 可選的標籤文字（僅水平；垂直時忽略） |

### CSS Parts

| Part | 說明 |
|------|------|
| `line` | 1px 線條（標籤兩側各一條） |
| `label` | 標籤插槽，僅在有內容時顯示 |

### 無障礙

- 宿主元素具有 `role="separator"`。
- 僅垂直分隔線會設定 `aria-orientation="vertical"`；水平為預設方向。
- 標籤為純文字，會作為頁面內容被朗讀。
