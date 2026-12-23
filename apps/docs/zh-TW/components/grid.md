<script setup lang="ts">
import { ref } from "vue";

const box = "padding:8px 12px;border-radius:4px;background:color-mix(in srgb, var(--gk-color-brand, rgb(242,206,94)) 25%, transparent);color:var(--gk-color-text);text-align:center";

const pgSpan = ref(6);
const pgOffset = ref(0);
const pgGutter = ref(16);
const pgJustify = ref<"start" | "center" | "end" | "space-between" | "space-around" | "space-evenly">("start");
const pgAlign = ref<"top" | "middle" | "bottom" | "stretch">("top");
const pgNowrap = ref(false);

const codes = {
  basic: `<\style>
  .box { padding: 8px 12px; border-radius: 4px; background: #f2ce5e40; text-align: center; }
<\/style>

<gk-row>
  <gk-col span="24"><div class="box">24</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="12"><div class="box">12</div></gk-col>
  <gk-col span="12"><div class="box">12</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="8"><div class="box">8</div></gk-col>
  <gk-col span="8"><div class="box">8</div></gk-col>
  <gk-col span="8"><div class="box">8</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
</gk-row>`,
  gutter: `<gk-row gutter="20">
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
  <gk-col span="6"><div class="box">6</div></gk-col>
</gk-row>`,
  offset: `<gk-row>
  <gk-col span="8"><div class="box">span 8</div></gk-col>
  <gk-col span="8" offset="8"><div class="box">span 8, offset 8</div></gk-col>
</gk-row>
<gk-row>
  <gk-col span="6" offset="6"><div class="box">span 6, offset 6</div></gk-col>
  <gk-col span="6" offset="6"><div class="box">span 6, offset 6</div></gk-col>
</gk-row>`,
  order: `<gk-row>
  <gk-col span="8" order="3"><div class="box">A (order 3)</div></gk-col>
  <gk-col span="8" order="1"><div class="box">B (order 1)</div></gk-col>
  <gk-col span="8" order="2"><div class="box">C (order 2)</div></gk-col>
</gk-row>`,
  align: `<gk-row justify="start">...</gk-row>
<gk-row justify="center">...</gk-row>
<gk-row justify="end">...</gk-row>
<gk-row justify="space-between">...</gk-row>
<gk-row justify="space-around">...</gk-row>
<gk-row justify="space-evenly">...</gk-row>

<gk-row align="top">...</gk-row>
<gk-row align="middle">...</gk-row>
<gk-row align="bottom">...</gk-row>
<gk-row align="stretch">...</gk-row>`,
  responsive: `<gk-row gutter="12">
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">1</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">2</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">3</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">4</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">5</div></gk-col>
  <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div class="box">6</div></gk-col>
</gk-row>`,
};
</script>

# Grid 柵格

Grid 是由 <code>gk-row</code> 與 <code>gk-col</code> 組成的 24 欄版面。Row 以 flex 排列欄位，每個 Col 依 24 等分佔用 Row 的寬度。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    為每個 <code>gk-col</code> 設定 0 到 24 的 <code>span</code>（預設 24）。同一個 Row 中的 span 合計為 24；超出的欄位會換到下一行。以下示範使用簡單的 <code>.box</code> 作為彩色項目。
  </template>
  <div style="display:grid;gap:8px;width:100%;overflow:hidden">
    <gk-row>
      <gk-col span="24"><div :style="box">24</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="12"><div :style="box">12</div></gk-col>
      <gk-col span="12"><div :style="box">12</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="8"><div :style="box">8</div></gk-col>
      <gk-col span="8"><div :style="box">8</div></gk-col>
      <gk-col span="8"><div :style="box">8</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="間距（Gutter）" :code="codes.gutter">
  <template #description>
    <code>gutter</code>（px）設定欄位之間的水平間距。Row 會把它輸出為 <code>--gk-row-gutter</code>；每個 Col 左右各取一半作為內距，Row 再以負外距抵銷最外側的兩個一半，內容因此仍與容器齊平。
  </template>
  <div style="width:100%;overflow:hidden">
    <gk-row gutter="20">
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
      <gk-col span="6"><div :style="box">6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="偏移" :code="codes.offset">
  <template #description>
    <code>offset</code> 會在欄位前留出空欄，實際為 Row 寬度 <code>offset / 24</code> 的左外距。
  </template>
  <div style="display:grid;gap:8px;width:100%;overflow:hidden">
    <gk-row>
      <gk-col span="8"><div :style="box">span 8</div></gk-col>
      <gk-col span="8" offset="8"><div :style="box">span 8, offset 8</div></gk-col>
    </gk-row>
    <gk-row>
      <gk-col span="6" offset="6"><div :style="box">span 6, offset 6</div></gk-col>
      <gk-col span="6" offset="6"><div :style="box">span 6, offset 6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="排序" :code="codes.order">
  <template #description>
    <code>order</code> 只改變視覺順序（CSS <code>order</code>），不會更動 DOM。DOM 順序為 A、B、C，但顯示順序依數字而定。
  </template>
  <div style="width:100%;overflow:hidden">
    <gk-row>
      <gk-col span="8" order="3"><div :style="box">A (order 3)</div></gk-col>
      <gk-col span="8" order="1"><div :style="box">B (order 1)</div></gk-col>
      <gk-col span="8" order="2"><div :style="box">C (order 2)</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="對齊" :code="codes.align">
  <template #description>
    <code>justify</code> 控制欄位沿 Row 的分佈（<code>start</code>、<code>center</code>、<code>end</code>、<code>space-between</code>、<code>space-around</code>、<code>space-evenly</code>）。<code>align</code> 控制垂直對齊（<code>top</code>、<code>middle</code>、<code>bottom</code>、<code>stretch</code>）。
  </template>
  <div style="display:grid;gap:8px;width:100%;overflow:hidden">
    <gk-row justify="start"><gk-col span="6"><div :style="box">start</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="center"><gk-col span="6"><div :style="box">center</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="end"><gk-col span="6"><div :style="box">end</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="space-between"><gk-col span="6"><div :style="box">between</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="space-around"><gk-col span="6"><div :style="box">around</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row justify="space-evenly"><gk-col span="6"><div :style="box">evenly</div></gk-col><gk-col span="6"><div :style="box">6</div></gk-col></gk-row>
    <gk-row align="top"><gk-col span="6"><div :style="box + ';height:24px'">top</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
    <gk-row align="middle"><gk-col span="6"><div :style="box + ';height:24px'">middle</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
    <gk-row align="bottom"><gk-col span="6"><div :style="box + ';height:24px'">bottom</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
    <gk-row align="stretch"><gk-col span="6"><div :style="box + ';height:100%'">stretch</div></gk-col><gk-col span="6"><div :style="box + ';height:64px'">64</div></gk-col></gk-row>
  </div>
</DemoCard>

<DemoCard title="響應式" :code="codes.responsive">
  <template #description>
    <code>xs</code>、<code>sm</code>、<code>md</code>、<code>lg</code>、<code>xl</code> 會依視窗寬度覆蓋 <code>span</code>：<code>xs</code> 從 0 起、<code>sm</code> 從 576px、<code>md</code> 從 768px、<code>lg</code> 從 992px、<code>xl</code> 從 1200px。最大且有設定值的符合斷點優先。此示範會隨視窗變寬，由每行 1 欄增加到每行 6 欄。
  </template>
  <div style="width:100%;overflow:hidden">
    <gk-row gutter="12">
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">1</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">2</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">3</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">4</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">5</div></gk-col>
      <gk-col xs="24" sm="12" md="8" lg="6" xl="4"><div :style="box">6</div></gk-col>
    </gk-row>
  </div>
</DemoCard>

<DemoCard title="互動場">
  <template #description>
    自由組合屬性並即時預覽。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Span
        <input v-model.number="pgSpan" type="number" min="0" max="24" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        偏移（第一欄）
        <input v-model.number="pgOffset" type="number" min="0" max="24" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        間距
        <input v-model.number="pgGutter" type="number" min="0" max="64" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        水平分佈
        <select v-model="pgJustify" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="start">start</option>
          <option value="center">center</option>
          <option value="end">end</option>
          <option value="space-between">space-between</option>
          <option value="space-around">space-around</option>
          <option value="space-evenly">space-evenly</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        垂直對齊
        <select v-model="pgAlign" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="top">top</option>
          <option value="middle">middle</option>
          <option value="bottom">bottom</option>
          <option value="stretch">stretch</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgNowrap" type="checkbox" /> nowrap
      </label>
    </div>
    <div style="width:100%;overflow:hidden">
      <gk-row
        :gutter="Number(pgGutter) || 0"
        :justify="pgJustify"
        :align="pgAlign"
        :nowrap="pgNowrap"
      >
        <gk-col :span="Number(pgSpan)" :offset="Number(pgOffset)"><div :style="box + ';height:32px'">A</div></gk-col>
        <gk-col :span="Number(pgSpan)"><div :style="box + ';height:56px'">B</div></gk-col>
        <gk-col :span="Number(pgSpan)"><div :style="box + ';height:44px'">C</div></gk-col>
        <gk-col :span="Number(pgSpan)"><div :style="box + ';height:32px'">D</div></gk-col>
      </gk-row>
    </div>
  </div>
</DemoCard>

## API

### Row Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `gutter` | `number` | `0` |
| `justify` | `'start' \| 'center' \| 'end' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'start'` |
| `align` | `'top' \| 'middle' \| 'bottom' \| 'stretch'` | `'top'` |
| `nowrap` | `boolean` | `false` |

`gutter` 單位為像素（負值或無效值會變成 0）。它會以 CSS 變數 `--gk-row-gutter` 寫入 Row，Col 以 `padding-inline: calc(var(--gk-row-gutter) / 2)` 讀取；Row 則有對應的 `margin-inline: calc(var(--gk-row-gutter) / -2)`。由於這個負外距，Row 在左右兩側各會超出容器半個 gutter；若因此出現橫向捲軸，請把它放在有內距或設定 `overflow: hidden` 的容器中。

欄位預設會換行；使用 `nowrap` 可讓它們維持在同一行。

### Row Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-col` 元素 |

### Col Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `span` | `number`（0-24） | `24` |
| `offset` | `number`（0-24） | `0` |
| `order` | `number` | `0` |
| `xs` | `number`（0-24） | `undefined` |
| `sm` | `number`（0-24） | `undefined` |
| `md` | `number`（0-24） | `undefined` |
| `lg` | `number`（0-24） | `undefined` |
| `xl` | `number`（0-24） | `undefined` |

數值會以 `Number()` 轉換並限制在 0-24，因此字串屬性與 Vue 綁定都可使用。`span="0"` 會隱藏該欄（`display: none`）。欄位寬度為 `flex: 0 0 calc(span / 24 * 100%)`，因此 span 合計為 24 時剛好填滿一行。

響應式屬性使用 `window.matchMedia`，以下列 `min-width` 斷點判斷：`xs` 0、`sm` 576px、`md` 768px、`lg` 992px、`xl` 1200px（也就是 `xs` 為 576px 以下，`sm` 為 576px 以上，依此類推）。最大且有設定值的符合斷點優先；較小的斷點會往上延伸，直到更大的斷點覆蓋為止（行動優先）；都不適用時退回 `span`。斷點依視窗寬度判斷，而非 Row 寬度。只有設定了響應式屬性的欄位才會監聽媒體查詢，並在移除時停止監聽。沒有 `matchMedia` 時則使用 `span`。

### Col Slots

| 名稱 | 說明 |
|------|------|
| default | 欄位內容 |

### CSS Parts

兩個元素都沒有公開的 CSS part；它們只渲染單純的預設插槽，並透過宿主元素設定樣式。

### 無障礙

- Grid 僅用於呈現，沒有 role，也不會設定任何 ARIA 屬性。
- `order` 只改變視覺順序。朗讀與焦點順序仍依 DOM 順序，因此對需要依序閱讀的內容，請避免大幅重排。
- `span="0"` 的欄位為 `display: none`，會從無障礙樹中移除。
