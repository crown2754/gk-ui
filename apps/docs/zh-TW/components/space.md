<script setup lang="ts">
import { ref } from "vue";

const box = "padding:8px 12px;border-radius:4px;background:color-mix(in srgb, var(--gk-color-brand, rgb(242,206,94)) 25%, transparent);color:var(--gk-color-text);text-align:center";

const pgDirection = ref<"horizontal" | "vertical">("horizontal");
const pgSize = ref<"sm" | "md" | "lg" | "custom">("md");
const pgCustomSize = ref(24);
const pgAlign = ref<"" | "start" | "center" | "end" | "baseline" | "stretch">("");
const pgWrap = ref(false);
const pgFill = ref(false);
const pgDivider = ref(false);
const pgCount = ref(5);

const codes = {
  basic: `<\style>
  .box { padding: 8px 12px; border-radius: 4px; background: #f2ce5e40; text-align: center; }
<\/style>

<gk-space>
  <div class="box">項目 1</div>
  <div class="box">項目 2</div>
  <div class="box">項目 3</div>
</gk-space>`,
  vertical: `<gk-space direction="vertical">
  <div class="box">項目 1</div>
  <div class="box">項目 2</div>
  <div class="box">項目 3</div>
</gk-space>`,
  size: `<gk-space size="sm">...</gk-space>
<gk-space size="md">...</gk-space>
<gk-space size="lg">...</gk-space>
<gk-space size="32">...</gk-space>`,
  align: `<gk-space align="start">...</gk-space>
<gk-space align="center">...</gk-space>
<gk-space align="end">...</gk-space>
<gk-space align="baseline">...</gk-space>
<gk-space align="stretch">...</gk-space>`,
  wrap: `<gk-space wrap style="width: 260px">
  <div class="box">項目 1</div>
  <!-- ... -->
  <div class="box">項目 8</div>
</gk-space>`,
  divider: `<gk-space divider>
  <a href="#">首頁</a>
  <a href="#">文件</a>
  <a href="#">GitHub</a>
</gk-space>

<gk-space divider direction="vertical">
  <span>第 1 行</span>
  <span>第 2 行</span>
  <span>第 3 行</span>
</gk-space>`,
  fill: `<gk-space fill>
  <div class="box" style="flex: 1">延伸</div>
  <div class="box">固定</div>
</gk-space>`,
};
</script>

# Space 間距

Space 會在子元素之間加上一致的間距，是帶有預設間隙的 flex 容器，可橫向或縱向排列。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    子元素橫向排列，間隙為 12px（<code>size="md"</code>）。以下示範使用簡單的 <code>.box</code> 作為彩色項目。
  </template>
  <gk-space>
    <div :style="box">項目 1</div>
    <div :style="box">項目 2</div>
    <div :style="box">項目 3</div>
  </gk-space>
</DemoCard>

<DemoCard title="垂直" :code="codes.vertical">
  <template #description>
    <code>direction="vertical"</code> 會讓子元素縱向堆疊，預設會延伸至最寬項目的寬度。
  </template>
  <gk-space direction="vertical">
    <div :style="box">項目 1</div>
    <div :style="box">較長的項目 2</div>
    <div :style="box">項目 3</div>
  </gk-space>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    <code>size</code> 可使用 <code>sm</code> / <code>md</code> / <code>lg</code>（8 / 12 / 16px），或任意像素數字，例如 <code>size="32"</code>。
  </template>
  <div style="display:grid;gap:1rem">
    <gk-space size="sm"><div :style="box">sm</div><div :style="box">8px</div><div :style="box">間隙</div></gk-space>
    <gk-space size="md"><div :style="box">md</div><div :style="box">12px</div><div :style="box">間隙</div></gk-space>
    <gk-space size="lg"><div :style="box">lg</div><div :style="box">16px</div><div :style="box">間隙</div></gk-space>
    <gk-space size="32"><div :style="box">32</div><div :style="box">32px</div><div :style="box">間隙</div></gk-space>
  </div>
</DemoCard>

<DemoCard title="對齊" :code="codes.align">
  <template #description>
    <code>align</code> 設定交叉軸對齊。未設定時，水平排列使用 <code>center</code>，垂直排列使用 <code>stretch</code>。
  </template>
  <div style="display:grid;gap:1rem">
    <gk-space align="start"><div :style="box + ';height:20px'">start</div><div :style="box + ';height:56px'">56</div><div :style="box">文字</div></gk-space>
    <gk-space align="center"><div :style="box + ';height:20px'">center</div><div :style="box + ';height:56px'">56</div><div :style="box">文字</div></gk-space>
    <gk-space align="end"><div :style="box + ';height:20px'">end</div><div :style="box + ';height:56px'">56</div><div :style="box">文字</div></gk-space>
    <gk-space align="baseline"><div :style="box + ';font-size:12px'">baseline</div><div :style="box + ';font-size:24px'">24px</div><div :style="box">文字</div></gk-space>
    <gk-space align="stretch"><div :style="box + ';height:20px'">stretch</div><div :style="box + ';height:56px'">56</div><div :style="box">文字</div></gk-space>
  </div>
</DemoCard>

<DemoCard title="換行" :code="codes.wrap">
  <template #description>
    加上 <code>wrap</code> 後，放不下的項目會換到下一行；未設定時項目維持同一行。
  </template>
  <gk-space wrap style="width:260px">
    <div :style="box">項目 1</div>
    <div :style="box">項目 2</div>
    <div :style="box">項目 3</div>
    <div :style="box">項目 4</div>
    <div :style="box">項目 5</div>
    <div :style="box">項目 6</div>
    <div :style="box">項目 7</div>
    <div :style="box">項目 8</div>
  </gk-space>
</DemoCard>

<DemoCard title="分隔線" :code="codes.divider">
  <template #description>
    <code>divider</code> 會在子元素之間畫出細線。僅以 CSS 實作：間隙會平分到 1px 邊框兩側，邊框加在除最後一個以外的每個子元素上，因此會覆蓋直接子元素的結尾內距與邊框。
  </template>
  <div style="display:grid;gap:1rem">
    <gk-space divider>
      <a href="#" @click.prevent>首頁</a>
      <a href="#" @click.prevent>文件</a>
      <a href="#" @click.prevent>GitHub</a>
    </gk-space>
    <gk-space divider direction="vertical">
      <span>第 1 行</span>
      <span>第 2 行</span>
      <span>第 3 行</span>
    </gk-space>
  </div>
</DemoCard>

<DemoCard title="填滿" :code="codes.fill">
  <template #description>
    Space 預設寬度與內容相同。<code>fill</code> 會佔滿整個寬度（<code>width: 100%</code>），讓子元素可用 <code>flex: 1</code> 延伸。
  </template>
  <gk-space fill>
    <div :style="box + ';flex:1'">延伸</div>
    <div :style="box">固定</div>
  </gk-space>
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
        尺寸
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
          <option value="custom">custom（px）</option>
        </select>
      </label>
      <label v-if="pgSize === 'custom'" style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        自訂尺寸
        <input v-model.number="pgCustomSize" type="number" min="0" max="80" style="width:6rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        對齊
        <select v-model="pgAlign" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="">（預設）</option>
          <option value="start">start</option>
          <option value="center">center</option>
          <option value="end">end</option>
          <option value="baseline">baseline</option>
          <option value="stretch">stretch</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        項目數
        <input v-model.number="pgCount" type="number" min="1" max="12" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgWrap" type="checkbox" /> wrap
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgFill" type="checkbox" /> fill
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDivider" type="checkbox" /> divider
      </label>
    </div>
    <div style="width:100%;max-width:420px;padding:8px;border:1px dashed var(--gk-color-border, rgb(224, 224, 230));border-radius:4px">
      <gk-space
        :direction="pgDirection"
        :size="pgSize === 'custom' ? Number(pgCustomSize) : pgSize"
        :align="pgAlign || undefined"
        :wrap="pgWrap"
        :fill="pgFill"
        :divider="pgDivider"
      >
        <div v-for="n in Math.max(1, Number(pgCount) || 1)" :key="n" :style="box + ';height:' + (n % 2 ? 32 : 52) + 'px'">項目 {{ n }}</div>
      </gk-space>
    </div>
  </div>
</DemoCard>

## API

### Space Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | `'sm' \| 'md' \| 'lg' \| number \| string` | `'md'` |
| `align` | `'start' \| 'center' \| 'end' \| 'baseline' \| 'stretch'` | `undefined` |
| `wrap` | `boolean` | `false` |
| `fill` | `boolean` | `false` |
| `divider` | `boolean` | `false` |

`size` 會把 `sm` / `md` / `lg` 對應為 8 / 12 / 16px。數字或數字字串（例如 `size="20"`）會視為像素；負值會變成 0，無法辨識的字串則退回 `md`。間隙在內部以 `--_gap` 表示。

未設定 `align` 時，水平排列使用 `center`，垂直排列使用 `stretch`。

`fill` 會讓宿主成為區塊級 flex 容器並設定 `width: 100%`；否則為 `inline-flex`，寬度僅與內容相同。

`divider` 會在除最後一個以外的每個子元素結尾加上 1px 邊框（`--gk-color-text` 的 14%），並把間隙拆成線兩側的內距與外距。僅以 CSS 實作，因此作用於直接子元素，並會覆蓋其結尾的內距、外距與邊框；搭配 `wrap` 時，每一行的結尾也會出現線條。

### Space Slots

| 名稱 | 說明 |
|------|------|
| default | 要加上間距的項目 |

### CSS Parts

| Part | 說明 |
|------|------|
| `base` | 包住插槽的 flex 容器 |

### 無障礙

- Space 僅用於呈現，沒有 role，也不會設定任何 ARIA 屬性。
- 視覺順序與 DOM 順序一致，因此朗讀與焦點順序不變。
