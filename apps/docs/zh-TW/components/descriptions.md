<script setup lang="ts">
import { ref } from "vue";

const pgColumn = ref(3);
const pgBordered = ref(true);
const pgSize = ref<"sm" | "md" | "lg">("md");
const pgLayout = ref<"horizontal" | "vertical">("horizontal");

const codes = {
  basic: `<gk-descriptions>
  <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
  <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
  <gk-descriptions-item label="團隊">分析機</gk-descriptions-item>
  <gk-descriptions-item label="加入日期">1843-07-10</gk-descriptions-item>
  <gk-descriptions-item label="狀態">啟用中</gk-descriptions-item>
</gk-descriptions>`,
  extra: `<gk-descriptions title="使用者資訊" column="2">
  <gk-button slot="extra" size="sm">編輯</gk-button>
  <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
  <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
  <gk-descriptions-item label="團隊">分析機</gk-descriptions-item>
</gk-descriptions>`,
  bordered: `<gk-descriptions bordered title="訂單" label-width="120px">
  <gk-descriptions-item label="訂單編號">A-10024</gk-descriptions-item>
  <gk-descriptions-item label="客戶">葛麗絲·霍普</gk-descriptions-item>
  <gk-descriptions-item label="狀態">已出貨</gk-descriptions-item>
  <gk-descriptions-item label="建立日期">2026-12-01</gk-descriptions-item>
  <gk-descriptions-item label="總額">USD 128.00</gk-descriptions-item>
  <gk-descriptions-item label="備註" span="3">請放置於櫃檯。</gk-descriptions-item>
</gk-descriptions>`,
  span: `<gk-descriptions bordered column="3">
  <gk-descriptions-item label="產品">雲端儲存</gk-descriptions-item>
  <gk-descriptions-item label="計費" span="2">按月</gk-descriptions-item>
  <gk-descriptions-item label="價格">$12</gk-descriptions-item>
  <gk-descriptions-item label="地址" span="3">倫敦貝克街 221B</gk-descriptions-item>
  <gk-descriptions-item label="寬欄" span="9">span 會被限制在 column（4）以內</gk-descriptions-item>
</gk-descriptions>`,
  vertical: `<gk-descriptions layout="vertical" column="3">
  <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
  <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
</gk-descriptions>
<gk-descriptions layout="vertical" bordered column="3">
  <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
  <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
</gk-descriptions>`,
  size: `<gk-descriptions size="sm" bordered column="2" title="小">
  <gk-descriptions-item label="姓名">愛達</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
</gk-descriptions>
<gk-descriptions size="md" bordered column="2" title="中">
  <gk-descriptions-item label="姓名">愛達</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
</gk-descriptions>
<gk-descriptions size="lg" bordered column="2" title="大">
  <gk-descriptions-item label="姓名">愛達</gk-descriptions-item>
  <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
</gk-descriptions>`,
  slot: `<gk-descriptions colon column="2">
  <span slot="title">自訂<em>標題</em></span>
  <gk-descriptions-item>
    <span slot="label">網站</span>
    <a href="https://example.com">example.com</a>
  </gk-descriptions-item>
  <gk-descriptions-item>
    <strong slot="label">標籤</strong>
    <gk-tag>Lit</gk-tag> <gk-tag>Web Components</gk-tag>
  </gk-descriptions-item>
  <gk-descriptions-item label="空值"></gk-descriptions-item>
  <gk-descriptions-item label="冒號">顯示在標籤之後</gk-descriptions-item>
</gk-descriptions>`,
};
</script>

# Descriptions 描述列表

Descriptions 用於顯示唯讀的鍵值對清單，例如使用者、訂單或紀錄的詳細資料。項目會依設定的欄數排列，也可以呈現為帶邊框、類似表格的網格。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    每個 <code>gk-descriptions-item</code> 以 <code>label</code> 設定標籤，預設插槽為內容值。預設以 3 欄排列。
  </template>
  <gk-descriptions style="width:100%">
    <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
    <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
    <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
    <gk-descriptions-item label="團隊">分析機</gk-descriptions-item>
    <gk-descriptions-item label="加入日期">1843-07-10</gk-descriptions-item>
    <gk-descriptions-item label="狀態">啟用中</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="標題與額外操作" :code="codes.extra">
  <template #description>
    以 <code>title</code>（或 <code>title</code> 插槽）設定標題，並用 <code>extra</code> 插槽在標題列右側放置操作。
  </template>
  <gk-descriptions title="使用者資訊" column="2" style="width:100%">
    <gk-button slot="extra" size="sm">編輯</gk-button>
    <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
    <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
    <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
    <gk-descriptions-item label="團隊">分析機</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="帶邊框" :code="codes.bordered">
  <template #description>
    <code>bordered</code> 會繪製類似表格的網格，並為標籤儲存格加上淡色底。水平排版時可用 <code>label-width</code> 固定標籤欄寬度。
  </template>
  <gk-descriptions bordered title="訂單" label-width="120px" style="width:100%">
    <gk-descriptions-item label="訂單編號">A-10024</gk-descriptions-item>
    <gk-descriptions-item label="客戶">葛麗絲·霍普</gk-descriptions-item>
    <gk-descriptions-item label="狀態">已出貨</gk-descriptions-item>
    <gk-descriptions-item label="建立日期">2026-12-01</gk-descriptions-item>
    <gk-descriptions-item label="總額">USD 128.00</gk-descriptions-item>
    <gk-descriptions-item label="備註" span="3">請放置於櫃檯。</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="欄數與跨欄" :code="codes.span">
  <template #description>
    <code>column</code> 設定欄數；項目的 <code>span</code> 可讓它佔用多欄，且會被限制在 <code>column</code> 以內。放不進目前這一列的項目會換到下一列。
  </template>
  <gk-descriptions bordered column="3" style="width:100%">
    <gk-descriptions-item label="產品">雲端儲存</gk-descriptions-item>
    <gk-descriptions-item label="計費" span="2">按月</gk-descriptions-item>
    <gk-descriptions-item label="價格">$12</gk-descriptions-item>
    <gk-descriptions-item label="地址" span="3">倫敦貝克街 221B</gk-descriptions-item>
    <gk-descriptions-item label="寬欄" span="9">span 會被限制在 column（4）以內</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="垂直排版" :code="codes.vertical">
  <template #description>
    <code>layout="vertical"</code> 會將標籤放在內容值上方，無論是否帶邊框皆適用。
  </template>
  <div style="display:grid;gap:1.5rem;width:100%">
    <gk-descriptions layout="vertical" column="3">
      <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
      <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
      <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
    </gk-descriptions>
    <gk-descriptions layout="vertical" bordered column="3">
      <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
      <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
      <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
    </gk-descriptions>
  </div>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    <code>size</code> 控制字級（13 / 14 / 15px）以及儲存格內距或列間距。
  </template>
  <div style="display:grid;gap:1.5rem;width:100%">
    <gk-descriptions size="sm" bordered column="2" title="小">
      <gk-descriptions-item label="姓名">愛達</gk-descriptions-item>
      <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
    </gk-descriptions>
    <gk-descriptions size="md" bordered column="2" title="中">
      <gk-descriptions-item label="姓名">愛達</gk-descriptions-item>
      <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
    </gk-descriptions>
    <gk-descriptions size="lg" bordered column="2" title="大">
      <gk-descriptions-item label="姓名">愛達</gk-descriptions-item>
      <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
    </gk-descriptions>
  </div>
</DemoCard>

<DemoCard title="自訂標籤插槽" :code="codes.slot">
  <template #description>
    <code>label</code> 插槽可用富內容取代 <code>label</code> 屬性，預設插槽可放入任意內容。<code>colon</code> 會在非邊框的水平排版中於標籤後加上「:」。內容為空的項目不會顯示任何東西。
  </template>
  <gk-descriptions colon column="2" style="width:100%">
    <span slot="title">自訂<em>標題</em></span>
    <gk-descriptions-item>
      <span slot="label">網站</span>
      <a href="https://example.com">example.com</a>
    </gk-descriptions-item>
    <gk-descriptions-item>
      <strong slot="label">標籤</strong>
      <gk-tag>Lit</gk-tag> <gk-tag>Web Components</gk-tag>
    </gk-descriptions-item>
    <gk-descriptions-item label="空值"></gk-descriptions-item>
    <gk-descriptions-item label="冒號">顯示在標籤之後</gk-descriptions-item>
  </gk-descriptions>
</DemoCard>

<DemoCard title="互動場">
  <template #description>
    自由組合屬性並即時預覽。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        欄數
        <input v-model.number="pgColumn" type="number" min="1" max="6" style="width:6rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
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
        排版
        <select v-model="pgLayout" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="horizontal">horizontal</option>
          <option value="vertical">vertical</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgBordered" type="checkbox" /> 帶邊框
      </label>
    </div>
    <gk-descriptions
      title="互動場"
      :column="Number(pgColumn) || 1"
      :size="pgSize"
      :layout="pgLayout"
      :bordered="pgBordered"
    >
      <gk-descriptions-item label="姓名">愛達·勒芙蕾絲</gk-descriptions-item>
      <gk-descriptions-item label="職位">工程師</gk-descriptions-item>
      <gk-descriptions-item label="城市">倫敦</gk-descriptions-item>
      <gk-descriptions-item label="團隊">分析機</gk-descriptions-item>
      <gk-descriptions-item label="加入日期">1843-07-10</gk-descriptions-item>
      <gk-descriptions-item label="狀態">啟用中</gk-descriptions-item>
      <gk-descriptions-item label="地址" span="2">倫敦貝克街 221B</gk-descriptions-item>
    </gk-descriptions>
  </div>
</DemoCard>

## API

### Descriptions Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `title` | `string` | `''` |
| `column` | `number` | `3` |
| `bordered` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `layout` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `colon` | `boolean` | `false` |
| `labelWidth`（attr `label-width`） | `string` | — |

`column` 以 `Number()` 轉型並至少為 1，因此屬性或 Vue 綁定傳入字串也可正常運作。`colon` 僅作用於非邊框的水平排版。`labelWidth` 接受任何 CSS 長度（例如 `120px` 或 `8rem`），僅作用於水平排版；未設定時標籤欄依內容決定寬度（帶邊框時為 `9em`）。`size`、`layout`、`bordered` 與 `colon` 會反映為屬性。

### Descriptions Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-descriptions-item` 子元素 |
| `title` | 富內容標題；優先於 `title` 屬性 |
| `extra` | 標題列右側，例如按鈕 |

### Descriptions CSS Parts

| Part | 說明 |
|------|------|
| `base` | 最外層容器 |
| `header` | 標題列（沒有標題與額外內容時隱藏） |
| `title` | 標題容器 |
| `extra` | extra 插槽容器 |
| `grid` | 容納項目的 CSS grid |

### Descriptions CSS 自訂屬性

| 屬性 | 說明 |
|------|------|
| `--gk-descriptions-bg` | 帶邊框儲存格的背景（預設為 `--gk-color-surface-elevated`） |
| `--gk-color-border` | 邊框與分隔線顏色 |
| `--gk-color-text-muted` | 標籤顏色 |

### Descriptions Item Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `label` | `string` | `''` |
| `span` | `number` | `1` |

`span` 以 `Number()` 轉型、至少為 1，並受父層 `column` 限制。帶邊框時，每一列的最後一個項目會被拉伸以填滿該列，因此網格不會出現空白格。

### Descriptions Item Slots

| 名稱 | 說明 |
|------|------|
| default | 內容值；為空時不會顯示任何東西（沒有佔位符） |
| `label` | 富內容標籤；優先於 `label` 屬性 |

### Descriptions Item CSS Parts

| Part | 說明 |
|------|------|
| `label` | 標籤儲存格（沒有標籤時隱藏） |
| `value` | 內容值儲存格 |

### 無障礙

- `gk-descriptions` 具有 `role="list"`，每個 `gk-descriptions-item` 具有 `role="listitem"`。標籤與內容值會依序一併朗讀為該項目的文字。
- 設定 `title` 且你沒有自行提供 `aria-label` 時，會以 `title` 作為清單的 `aria-label`。若使用 `title` 插槽，請自行設定 `aria-label`。
- 元件為唯讀，沒有鍵盤互動；`extra` 插槽或內容值中的互動元素保有各自的語意與焦點行為。
- `colon` 加上的冒號由 CSS 產生，不會被朗讀。
