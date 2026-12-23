<script setup lang="ts">
import { ref } from "vue";

const controlled = ref<string[]>(["a"]);
const pgValue = ref<string[]>(["a"]);
const pgAccordion = ref(false);
const pgBordered = ref(true);
const pgDisabled = ref(false);
const pgSize = ref<"sm" | "md" | "lg">("md");

function onControlledChange(e: CustomEvent<{ value: string[] }>) {
  controlled.value = e.detail.value;
}

function onPlaygroundChange(e: CustomEvent<{ value: string[] }>) {
  pgValue.value = e.detail.value;
}

const codes = {
  basic: `<gk-collapse>
  <gk-collapse-item value="a" heading="什麼是 gk-ui？">
    一組可在任何框架使用的 Lit 3 網頁元件。
  </gk-collapse-item>
  <gk-collapse-item value="b" heading="支援深色模式嗎？">
    支援。元件會從宿主主題讀取 chrome token（文字、邊框）。
  </gk-collapse-item>
  <gk-collapse-item value="c" heading="具備無障礙支援嗎？">
    標題為原生按鈕，並提供 aria-expanded 與 aria-controls。
  </gk-collapse-item>
</gk-collapse>`,
  accordion: `<gk-collapse accordion value="a">
  <gk-collapse-item value="a" heading="步驟 1">建立帳號。</gk-collapse-item>
  <gk-collapse-item value="b" heading="步驟 2">安裝套件。</gk-collapse-item>
  <gk-collapse-item value="c" heading="步驟 3">註冊元件。</gk-collapse-item>
</gk-collapse>`,
  disabled: `<gk-collapse>
  <gk-collapse-item value="a" heading="可用">內容 A</gk-collapse-item>
  <gk-collapse-item value="b" heading="停用的項目" disabled>內容 B</gk-collapse-item>
</gk-collapse>

<gk-collapse disabled>
  <gk-collapse-item value="a" heading="整組停用">內容 A</gk-collapse-item>
  <gk-collapse-item value="b" heading="同樣停用">內容 B</gk-collapse-item>
</gk-collapse>`,
  slots: `<gk-collapse value="a">
  <gk-collapse-item value="a">
    <span slot="heading"><strong>發票</strong> #1024</span>
    <span slot="extra">已付款</span>
    自訂標題與靠右的附加內容。
  </gk-collapse-item>
  <gk-collapse-item value="b" heading="一般標題">
    <span slot="extra">3 項</span>
    附加內容位於箭頭之前。
  </gk-collapse-item>
</gk-collapse>`,
  borderless: `<!-- Vue：:bordered="false"（屬性綁定） -->
<gk-collapse :bordered="false">
  <gk-collapse-item value="a" heading="無邊框 A">內容 A</gk-collapse-item>
  <gk-collapse-item value="b" heading="無邊框 B">內容 B</gk-collapse-item>
</gk-collapse>`,
  controlled: `<!-- host: const controlled = ref<string[]>(['a']); function onControlledChange(e: CustomEvent<{ value: string[] }>) { controlled.value = e.detail.value } -->
<gk-collapse :value="controlled" @change="onControlledChange">
  <gk-collapse-item value="a" heading="區塊 A">內容 A</gk-collapse-item>
  <gk-collapse-item value="b" heading="區塊 B">內容 B</gk-collapse-item>
  <gk-collapse-item value="c" heading="區塊 C">內容 C</gk-collapse-item>
</gk-collapse>
<p>展開：{{ controlled.join(', ') || '無' }}</p>`,
  size: `<gk-collapse size="sm">
  <gk-collapse-item value="a" heading="小（36px）">內容</gk-collapse-item>
</gk-collapse>
<gk-collapse size="md">
  <gk-collapse-item value="a" heading="中（44px）">內容</gk-collapse-item>
</gk-collapse>
<gk-collapse size="lg">
  <gk-collapse-item value="a" heading="大（52px）">內容</gk-collapse-item>
</gk-collapse>`,
};
</script>

# Collapse 摺疊面板

摺疊面板由一疊標題組成，可展開與收合各自的內容。以 `gk-collapse` 作為容器，每個區塊使用 `gk-collapse-item`。加上 `accordion` 可讓同一時間只展開一個區塊。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    點擊標題即可切換區塊，可同時展開多個。使用 <code>value</code> 屬性（<code>value="a,b"</code>）可設定初始展開的區塊。
  </template>
  <gk-collapse style="width:100%;max-width:32rem">
    <gk-collapse-item value="a" heading="什麼是 gk-ui？">
      一組可在任何框架使用的 Lit 3 網頁元件。
    </gk-collapse-item>
    <gk-collapse-item value="b" heading="支援深色模式嗎？">
      支援。元件會從宿主主題讀取 chrome token（文字、邊框）。
    </gk-collapse-item>
    <gk-collapse-item value="c" heading="具備無障礙支援嗎？">
      標題為原生按鈕，並提供 aria-expanded 與 aria-controls。
    </gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="手風琴" :code="codes.accordion">
  <template #description>
    <code>accordion</code> 讓同一時間只展開一個區塊：展開一個會收合其他；若 <code>value</code> 含多個項目，只保留第一個。
  </template>
  <gk-collapse accordion value="a" style="width:100%;max-width:32rem">
    <gk-collapse-item value="a" heading="步驟 1">建立帳號。</gk-collapse-item>
    <gk-collapse-item value="b" heading="步驟 2">安裝套件。</gk-collapse-item>
    <gk-collapse-item value="c" heading="步驟 3">註冊元件。</gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <template #description>
    項目上的 <code>disabled</code> 會封鎖該標題；設在 <code>gk-collapse</code> 上則停用全部項目（透明度 0.5）。方向鍵導覽會略過已停用的標題。
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:32rem">
    <gk-collapse>
      <gk-collapse-item value="a" heading="可用">內容 A</gk-collapse-item>
      <gk-collapse-item value="b" heading="停用的項目" disabled>內容 B</gk-collapse-item>
    </gk-collapse>
    <gk-collapse disabled>
      <gk-collapse-item value="a" heading="整組停用">內容 A</gk-collapse-item>
      <gk-collapse-item value="b" heading="同樣停用">內容 B</gk-collapse-item>
    </gk-collapse>
  </div>
</DemoCard>

<DemoCard title="自訂標題 / 附加內容" :code="codes.slots">
  <template #description>
    <code>heading</code> 插槽可用豐富內容取代 <code>heading</code> 屬性；<code>extra</code> 插槽靠右對齊，位於箭頭之前。
  </template>
  <gk-collapse value="a" style="width:100%;max-width:32rem">
    <gk-collapse-item value="a">
      <span slot="heading"><strong>發票</strong> #1024</span>
      <span slot="extra">已付款</span>
      自訂標題與靠右的附加內容。
    </gk-collapse-item>
    <gk-collapse-item value="b" heading="一般標題">
      <span slot="extra">3 項</span>
      附加內容位於箭頭之前。
    </gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="無邊框" :code="codes.borderless">
  <template #description>
    <code>bordered</code> 預設為 <code>true</code>。使用 <code>:bordered="false"</code> 可移除外框，只保留底部分隔線。原始 HTML 屬性無法表達 <code>false</code>，請使用屬性綁定（Vue 的 <code>:bordered="false"</code>）。
  </template>
  <gk-collapse :bordered="false" style="width:100%;max-width:32rem">
    <gk-collapse-item value="a" heading="無邊框 A">內容 A</gk-collapse-item>
    <gk-collapse-item value="b" heading="無邊框 B">內容 B</gk-collapse-item>
  </gk-collapse>
</DemoCard>

<DemoCard title="受控" :code="codes.controlled">
  <template #description>
    綁定 <code>:value</code>（陣列，以屬性方式設定），並在 <code>change</code> 中以 <code>e.detail.value</code> 更新。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:32rem">
    <gk-collapse :value="controlled" @change="onControlledChange">
      <gk-collapse-item value="a" heading="區塊 A">內容 A</gk-collapse-item>
      <gk-collapse-item value="b" heading="區塊 B">內容 B</gk-collapse-item>
      <gk-collapse-item value="c" heading="區塊 C">內容 C</gk-collapse-item>
    </gk-collapse>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">展開：{{ controlled.join(', ') || '無' }}</span>
  </div>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    <code>sm</code> / <code>md</code> / <code>lg</code> 的標題高度分別為 36 / 44 / 52px。
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:32rem">
    <gk-collapse size="sm">
      <gk-collapse-item value="a" heading="小（36px）">內容</gk-collapse-item>
    </gk-collapse>
    <gk-collapse size="md">
      <gk-collapse-item value="a" heading="中（44px）">內容</gk-collapse-item>
    </gk-collapse>
    <gk-collapse size="lg">
      <gk-collapse-item value="a" heading="大（52px）">內容</gk-collapse-item>
    </gk-collapse>
  </div>
</DemoCard>

<DemoCard title="互動場">
  <template #description>
    自由組合屬性並即時預覽。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        尺寸
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgAccordion" type="checkbox" /> accordion
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgBordered" type="checkbox" /> bordered
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
    </div>
    <gk-collapse
      style="max-width:32rem"
      :size="pgSize"
      :accordion="pgAccordion"
      :bordered="pgBordered"
      :disabled="pgDisabled"
      :value="pgValue"
      @change="onPlaygroundChange"
    >
      <gk-collapse-item value="a" heading="區塊 A">內容 A</gk-collapse-item>
      <gk-collapse-item value="b" heading="區塊 B（項目停用）" disabled>內容 B</gk-collapse-item>
      <gk-collapse-item value="c" heading="區塊 C">
        <span slot="extra">附加</span>
        內容 C
      </gk-collapse-item>
    </gk-collapse>
  </div>
</DemoCard>

## API

### Collapse Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `value` | `string[]` | `[]` |
| `accordion` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `bordered` | `boolean` | `true` |
| `disabled` | `boolean` | `false` |

`value` 列出所有展開項目的 `value`。它是僅限屬性（property）的陣列；作為 HTML attribute 時也接受以逗號分隔的字串，例如 `value="a,b"`。啟用 `accordion` 時，`value` 只保留第一個。未設定 `value` 的項目以索引（`"0"`、`"1"`…）識別。

`bordered` 預設為 `true`。原始 HTML 的布林屬性無法表達 `false`；請使用屬性綁定或 Vue 的 `:bordered="false"`。

### Collapse Item Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `value` | `string` | `''` |
| `heading` | `string` | `''` |
| `open` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

在 `gk-collapse` 內，`open` 由父層依其 `value` 管理；單獨使用時，`gk-collapse-item` 可自行切換 `open`。

### Collapse Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-collapse-item` 元素 |

### Collapse Item Slots

| 名稱 | 說明 |
|------|------|
| default | 內容區 |
| `heading` | 自訂標題（取代 `heading` 屬性） |
| `extra` | 靠右的標題附加內容，位於箭頭之前 |

### Collapse Events

| 名稱 | 說明 |
|------|------|
| `change` | 使用者切換項目；bubbles；`composed: true`；`detail: { value: string[] }` |

各項目自身的 `change` 事件會被群組攔截，不會傳出群組之外。

### Collapse Item Events

| 名稱 | 說明 |
|------|------|
| `change` | 僅單獨使用時：使用者切換項目；bubbles；`composed: true`；`detail: { open: boolean }` |

### CSS Parts

| Part | 元素 | 說明 |
|------|------|------|
| `base` | `gk-collapse` | 容納項目的容器（邊框與圓角） |
| `header` | `gk-collapse-item` | 標題 `<button>` |
| `title` | `gk-collapse-item` | 標題容器（`heading` 插槽 / 屬性） |
| `extra` | `gk-collapse-item` | `extra` 插槽容器 |
| `chevron` | `gk-collapse-item` | 箭頭圖示（展開時旋轉 90°） |
| `body` | `gk-collapse-item` | `role="region"` 內容容器 |

### 鍵盤操作

| 按鍵 | 動作 |
|------|------|
| `Enter` / `Space` | 切換目前聚焦的項目 |
| `ArrowDown` | 聚焦下一個可用標題（循環） |
| `ArrowUp` | 聚焦上一個可用標題（循環） |
| `Home` / `End` | 聚焦第一個 / 最後一個可用標題 |

### 無障礙

- 每個標題是原生 `<button>`，具備 `aria-expanded`，並以 `aria-controls` 指向其內容。
- 內容區為 `role="region"`，以 `aria-labelledby` 指向其標題。
- 收合的內容為 `inert` 且隱藏，因此不可聚焦、也不會被朗讀。
- 已停用的標題為原生 disabled，方向鍵導覽會略過。
- 在 `prefers-reduced-motion: reduce` 下，展開 / 收合動畫（高度與箭頭）會停用。
