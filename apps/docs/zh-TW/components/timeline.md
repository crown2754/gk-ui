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
  <gk-timeline-item timestamp="2026-03-01">專案建立</gk-timeline-item>
  <gk-timeline-item timestamp="2026-03-08">分享第一版原型</gk-timeline-item>
  <gk-timeline-item timestamp="2026-03-20">公開測試版上線</gk-timeline-item>
</gk-timeline>`,
  types: `<gk-timeline>
  <gk-timeline-item type="default">預設</gk-timeline-item>
  <gk-timeline-item type="brand">品牌</gk-timeline-item>
  <gk-timeline-item type="success">部署成功</gk-timeline-item>
  <gk-timeline-item type="warning">建置速度比平常慢</gk-timeline-item>
  <gk-timeline-item type="danger">健康檢查失敗</gk-timeline-item>
</gk-timeline>`,
  hollow: `<gk-timeline>
  <gk-timeline-item type="success">已完成的步驟</gk-timeline-item>
  <gk-timeline-item type="brand" hollow>目前的步驟</gk-timeline-item>
  <gk-timeline-item hollow>即將進行的步驟</gk-timeline-item>
</gk-timeline>`,
  dot: `<gk-timeline>
  <gk-timeline-item type="success" timestamp="09:00">
    <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
    訂單已確認
  </gk-timeline-item>
  <gk-timeline-item type="brand" timestamp="11:30">
    <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="1" y="6" width="14" height="10" rx="1" /><path d="M15 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
    </svg>
    配送中
  </gk-timeline-item>
  <gk-timeline-item timestamp="明天">
    <span slot="dot" aria-hidden="true">📦</span>
    送達府上
  </gk-timeline-item>
</gk-timeline>`,
  placement: `<gk-timeline>
  <gk-timeline-item timestamp="2026-03-01">時間戳在下方（預設）</gk-timeline-item>
  <gk-timeline-item timestamp="2026-03-08" timestamp-placement="top">時間戳在上方</gk-timeline-item>
  <gk-timeline-item>
    <time slot="timestamp" datetime="2026-03-20">3 月 20 日 &middot; 自訂插槽</time>
    時間戳來自插槽
  </gk-timeline-item>
</gk-timeline>`,
  reverse: `<gk-timeline reverse>
  <gk-timeline-item timestamp="步驟 1（DOM 中的第一個）">最早</gk-timeline-item>
  <gk-timeline-item timestamp="步驟 2">中間</gk-timeline-item>
  <gk-timeline-item timestamp="步驟 3（DOM 中的最後一個）">最新</gk-timeline-item>
</gk-timeline>`,
  size: `<gk-timeline size="sm">
  <gk-timeline-item timestamp="09:00">小尺寸</gk-timeline-item>
  <gk-timeline-item timestamp="10:00">更緊湊的間距與較小的文字</gk-timeline-item>
</gk-timeline>`,
};
</script>

# Timeline 時間軸

時間軸沿著一條垂直線依序列出事件，例如活動紀錄、更新日誌或訂單追蹤。把 `gk-timeline-item` 放進 `gk-timeline`；每個項目在線上有一個圓點，內容顯示在右側。

## 範例

<DemoCard title="基本用法" :code="codes.basic">
  <template #description>
    預設插槽的內容就是項目本文。<code>timestamp</code> 會在下方加上一行灰色文字。最後一個項目底下的連接線由父層自動隱藏。
  </template>
  <gk-timeline>
    <gk-timeline-item timestamp="2026-03-01">專案建立</gk-timeline-item>
    <gk-timeline-item timestamp="2026-03-08">分享第一版原型</gk-timeline-item>
    <gk-timeline-item timestamp="2026-03-20">公開測試版上線</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="類型" :code="codes.types">
  <template #description>
    <code>type</code> 會替圓點上色：<code>default</code>、<code>brand</code>、<code>success</code>、<code>warning</code> 或 <code>danger</code>。
  </template>
  <gk-timeline>
    <gk-timeline-item type="default">預設</gk-timeline-item>
    <gk-timeline-item type="brand">品牌</gk-timeline-item>
    <gk-timeline-item type="success">部署成功</gk-timeline-item>
    <gk-timeline-item type="warning">建置速度比平常慢</gk-timeline-item>
    <gk-timeline-item type="danger">健康檢查失敗</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="空心圓點" :code="codes.hollow">
  <template #description>
    <code>hollow</code> 會把圓點變成圓環，很適合用來表示目前或尚未進行的步驟。
  </template>
  <gk-timeline>
    <gk-timeline-item type="success">已完成的步驟</gk-timeline-item>
    <gk-timeline-item type="brand" hollow>目前的步驟</gk-timeline-item>
    <gk-timeline-item hollow>即將進行的步驟</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="自訂圓點" :code="codes.dot">
  <template #description>
    <code>dot</code> 插槽會用圖示或 emoji 取代圓點，建議大小約 16px。它會透過 <code>currentColor</code> 繼承 <code>type</code> 的顏色，且不會被輔助科技讀取，因此請把意義寫在文字裡。
  </template>
  <gk-timeline>
    <gk-timeline-item type="success" timestamp="09:00">
      <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      訂單已確認
    </gk-timeline-item>
    <gk-timeline-item type="brand" timestamp="11:30">
      <svg slot="dot" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="1" y="6" width="14" height="10" rx="1" /><path d="M15 9h4l3 3v4h-7" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" />
      </svg>
      配送中
    </gk-timeline-item>
    <gk-timeline-item timestamp="明天">
      <span slot="dot" aria-hidden="true">📦</span>
      送達府上
    </gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="時間戳位置" :code="codes.placement">
  <template #description>
    <code>timestamp-placement</code> 可將時間戳放在內容的 <code>bottom</code>（預設）或 <code>top</code>。<code>timestamp</code> 插槽會覆蓋 prop，例如可用來渲染語意化的 <code>&lt;time&gt;</code>。
  </template>
  <gk-timeline>
    <gk-timeline-item timestamp="2026-03-01">時間戳在下方（預設）</gk-timeline-item>
    <gk-timeline-item timestamp="2026-03-08" timestamp-placement="top">時間戳在上方</gk-timeline-item>
    <gk-timeline-item>
      <time slot="timestamp" datetime="2026-03-20">3 月 20 日 &middot; 自訂插槽</time>
      時間戳來自插槽
    </gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="反向排列" :code="codes.reverse">
  <template #description>
    <code>reverse</code> 以 <code>flex-direction: column-reverse</code> 翻轉<em>視覺</em>順序，讓 DOM 中最後一個項目顯示在最上方（適合最新在前的動態列表）。DOM 順序不變，因此螢幕閱讀器的朗讀順序也不變；連接線仍會隱藏在視覺上最後一個（也就是 DOM 中第一個）項目底下。
  </template>
  <gk-timeline reverse>
    <gk-timeline-item timestamp="步驟 1（DOM 中的第一個）">最早</gk-timeline-item>
    <gk-timeline-item timestamp="步驟 2">中間</gk-timeline-item>
    <gk-timeline-item timestamp="步驟 3（DOM 中的最後一個）">最新</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="小尺寸" :code="codes.size">
  <template #description>
    <code>size="sm"</code> 會使用較小的圓點、更緊湊的間距與較小的文字。
  </template>
  <gk-timeline size="sm">
    <gk-timeline-item timestamp="09:00">小尺寸</gk-timeline-item>
    <gk-timeline-item timestamp="10:00">更緊湊的間距與較小的文字</gk-timeline-item>
  </gk-timeline>
</DemoCard>

<DemoCard title="互動場">
  <template #description>
    互動調整各種 prop 組合。項目的 prop 會套用到每一個項目。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        類型
        <select v-model="pgType" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="default">default</option>
          <option value="brand">brand</option>
          <option value="success">success</option>
          <option value="warning">warning</option>
          <option value="danger">danger</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        時間戳位置
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="bottom">bottom</option>
          <option value="top">top</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        尺寸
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
        專案建立
      </gk-timeline-item>
      <gk-timeline-item
        :type="pgType"
        :hollow="pgHollow"
        :timestamp-placement="pgPlacement"
        :timestamp="pgTimestamp ? '2026-03-08' : ''"
      >
        分享第一版原型
      </gk-timeline-item>
      <gk-timeline-item
        :type="pgType"
        :hollow="pgHollow"
        :timestamp-placement="pgPlacement"
        :timestamp="pgTimestamp ? '2026-03-20' : ''"
      >
        公開測試版上線
      </gk-timeline-item>
    </gk-timeline>
  </div>
</DemoCard>

## API

### Timeline Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `reverse` | `boolean` | `false` |
| `size` | `'sm' \| 'md'` | `'md'` |

`reverse` 只會改變視覺順序（`flex-direction: column-reverse`）。DOM 順序、Tab 順序與螢幕閱讀器的朗讀順序都維持你撰寫的樣子。父層會自動維護正確的 `last`：啟用 `reverse` 時，DOM 中的第一個項目才是視覺上的最後一個，並會失去它的連接線。`size` 會傳給每個項目，因此請勿自行在 `gk-timeline-item` 上設定。兩個 prop 都會反映為屬性。

### Timeline Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-timeline-item` 元素。之後新增、移除或重新排序的項目會自動被偵測 |

### Timeline Events

無。

### Item Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `timestamp` | `string` | `''` |
| `timestampPlacement`（attr `timestamp-placement`） | `'top' \| 'bottom'` | `'bottom'` |
| `type` | `'default' \| 'brand' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `hollow` | `boolean` | `false` |
| `last` | `boolean` | `false` |

`timestamp-placement` 是相對於內容而言。`last` 與 `size` 由父層 `gk-timeline` 設定並反映為屬性；你對 `last` 設定的值會被覆寫。當既沒有 `timestamp` 也沒有 `timestamp` 插槽時，時間戳區域會隱藏；預設插槽為空時，本文區域會隱藏。

### Item Slots

| 名稱 | 說明 |
|------|------|
| default | 項目內容 |
| `dot` | 取代圓點（例如圖示或 emoji） |
| `timestamp` | 富內容時間戳；會覆蓋 `timestamp` prop |

### Item CSS Parts

| Part | 說明 |
|------|------|
| `base` | 包含軌道與內容的橫列容器 |
| `rail` | 放置圓點與連接線的直欄（裝飾用） |
| `dot` | 圓點，或 `dot` 插槽的外層容器 |
| `line` | 連到下一個項目的連接線（最後一個項目不會渲染） |
| `content` | 放置本文與時間戳的直欄 |
| `timestamp` | 時間戳容器 |
| `body` | 預設插槽外層容器 |

`gk-timeline` 只渲染一個 `<slot>`，沒有 CSS parts。

### 無障礙

- `gk-timeline` 具有 `role="list"`，每個 `gk-timeline-item` 具有 `role="listitem"`，角色設定在宿主元素上，除非你自行提供角色。
- 圓點、自訂的 `dot` 插槽與連接線都包在 `aria-hidden="true"` 的軌道內，因此不會被朗讀。任何重要資訊（包括類型顏色或圖示的意義）都請寫在文字內容中。
- 類型僅以顏色傳達。若是成功或失敗等狀態，請在文字中明確說明。
- 若需要機器可讀的日期，請在 `timestamp` 插槽中使用 `<time datetime="...">` 元素。
- 沒有可聚焦元素，也沒有動畫。
