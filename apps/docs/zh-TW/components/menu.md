<script setup lang="ts">
import { ref } from "vue";

const current = ref("home");
const iconCurrent = ref("inbox");
const subCurrent = ref("p1");
const accCurrent = ref("");
const grpCurrent = ref("profile");
const hzCurrent = ref("home");
const pgValue = ref("home");
const pgMode = ref<"vertical" | "horizontal">("vertical");
const pgSize = ref<"sm" | "md">("md");
const pgAccordion = ref(false);

function onSelect(e: CustomEvent<{ value: string }>) {
  current.value = e.detail.value;
}
function onIconSelect(e: CustomEvent<{ value: string }>) {
  iconCurrent.value = e.detail.value;
}
function onSubSelect(e: CustomEvent<{ value: string }>) {
  subCurrent.value = e.detail.value;
}
function onAccSelect(e: CustomEvent<{ value: string }>) {
  accCurrent.value = e.detail.value;
}
function onGrpSelect(e: CustomEvent<{ value: string }>) {
  grpCurrent.value = e.detail.value;
}
function onHzSelect(e: CustomEvent<{ value: string }>) {
  hzCurrent.value = e.detail.value;
}
function onPgSelect(e: CustomEvent<{ value: string }>) {
  pgValue.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const current = ref('home'); function onSelect(e: CustomEvent<{ value: string }>) { current.value = e.detail.value } -->
<gk-menu :value="current" @select="onSelect">
  <gk-menu-item value="home">首頁</gk-menu-item>
  <gk-menu-item value="docs">文件</gk-menu-item>
  <gk-menu-item value="pricing">價格</gk-menu-item>
  <gk-menu-item value="about">關於</gk-menu-item>
</gk-menu>
<p>已選取：{{ current }}</p>`,
  icons: `<gk-menu :value="iconCurrent" @select="onIconSelect">
  <gk-menu-item value="inbox">
    <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>
    收件匣
  </gk-menu-item>
  <gk-menu-item value="starred">
    <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>
    已加星號
  </gk-menu-item>
  <gk-menu-item value="sent">
    <span slot="icon">📤</span>
    寄件備份（表情符號圖示）
  </gk-menu-item>
</gk-menu>`,
  submenus: `<gk-menu :value="subCurrent" @select="onSubSelect">
  <gk-menu-item value="home">首頁</gk-menu-item>
  <gk-submenu label="產品" open>
    <gk-menu-item value="p1">產品 1</gk-menu-item>
    <gk-menu-item value="p2">產品 2</gk-menu-item>
    <gk-submenu label="更多">
      <gk-menu-item value="m1">附加元件</gk-menu-item>
      <gk-menu-item value="m2">整合</gk-menu-item>
    </gk-submenu>
  </gk-submenu>
  <gk-submenu label="支援">
    <gk-menu-item value="faq">常見問題</gk-menu-item>
    <gk-menu-item value="contact">聯絡我們</gk-menu-item>
  </gk-submenu>
</gk-menu>
<p>已選取：{{ subCurrent }}</p>`,
  accordion: `<gk-menu accordion :value="accCurrent" @select="onAccSelect">
  <gk-submenu label="開始使用" open>
    <gk-menu-item value="install">安裝</gk-menu-item>
    <gk-menu-item value="usage">使用方式</gk-menu-item>
  </gk-submenu>
  <gk-submenu label="元件">
    <gk-menu-item value="button">Button</gk-menu-item>
    <gk-menu-item value="menu">Menu</gk-menu-item>
  </gk-submenu>
  <gk-submenu label="主題">
    <gk-menu-item value="tokens">Tokens</gk-menu-item>
    <gk-menu-item value="dark">深色模式</gk-menu-item>
  </gk-submenu>
</gk-menu>`,
  groups: `<gk-menu :value="grpCurrent" @select="onGrpSelect">
  <gk-menu-group label="帳號">
    <gk-menu-item value="profile">個人資料</gk-menu-item>
    <gk-menu-item value="security">安全性</gk-menu-item>
  </gk-menu-group>
  <gk-menu-group label="工作區">
    <gk-menu-item value="members">成員</gk-menu-item>
    <gk-menu-item value="billing">帳單</gk-menu-item>
  </gk-menu-group>
</gk-menu>`,
  horizontal: `<gk-menu mode="horizontal" :value="hzCurrent" @select="onHzSelect">
  <gk-menu-item value="home">首頁</gk-menu-item>
  <gk-submenu label="產品">
    <gk-menu-item value="p1">產品 1</gk-menu-item>
    <gk-menu-item value="p2">產品 2</gk-menu-item>
    <gk-submenu label="更多">
      <gk-menu-item value="m1">附加元件</gk-menu-item>
      <gk-menu-item value="m2">整合</gk-menu-item>
    </gk-submenu>
  </gk-submenu>
  <gk-submenu label="支援">
    <gk-menu-item value="faq">常見問題</gk-menu-item>
    <gk-menu-item value="contact">聯絡我們</gk-menu-item>
  </gk-submenu>
  <gk-menu-item value="about" href="#about">關於（連結）</gk-menu-item>
</gk-menu>`,
  disabled: `<gk-menu value="a">
  <gk-menu-item value="a">可用</gk-menu-item>
  <gk-menu-item value="b" disabled>已停用項目</gk-menu-item>
  <gk-submenu label="已停用子選單" disabled>
    <gk-menu-item value="c">無法到達</gk-menu-item>
  </gk-submenu>
  <gk-menu-item value="d">同樣可用</gk-menu-item>
</gk-menu>`,
};
</script>

# Menu 選單

選單是由四個元素組成的導覽清單：`gk-menu`（容器）、`gk-menu-item`（連結或動作）、`gk-submenu`（巢狀清單）與 `gk-menu-group`（附標題的區段）。可垂直排列並以內嵌方式展開子選單，也可水平排列並以彈出面板顯示子選單，並遵循 WAI-ARIA 選單的鍵盤操作模式。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    將 <code>value</code> 設為目前項目並監聽 <code>select</code>；<code>e.detail.value</code> 為所選項目的 <code>value</code>。選取時選單會自行更新 <code>value</code>，因此回寫綁定是選用的。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:18rem">
    <gk-menu :value="current" @select="onSelect">
      <gk-menu-item value="home">首頁</gk-menu-item>
      <gk-menu-item value="docs">文件</gk-menu-item>
      <gk-menu-item value="pricing">價格</gk-menu-item>
      <gk-menu-item value="about">關於</gk-menu-item>
    </gk-menu>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">已選取：{{ current }}</span>
  </div>
</DemoCard>

<DemoCard title="圖示" :code="codes.icons">
  <template #description>
    將內嵌 SVG 或表情符號放入 <code>icon</code> 插槽。SVG 會調整為 18px 並使用 <code>currentColor</code>。
  </template>
  <gk-menu :value="iconCurrent" @select="onIconSelect" style="width:100%;max-width:18rem">
    <gk-menu-item value="inbox">
      <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>
      收件匣
    </gk-menu-item>
    <gk-menu-item value="starred">
      <svg slot="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>
      已加星號
    </gk-menu-item>
    <gk-menu-item value="sent">
      <span slot="icon">📤</span>
      寄件備份（表情符號圖示）
    </gk-menu-item>
  </gk-menu>
</DemoCard>

<DemoCard title="子選單" :code="codes.submenus">
  <template #description>
    <code>gk-submenu</code> 以內嵌方式展開並帶有高度動畫，子項目每一層縮排一級。收合的子選單若包含目前項目，也會被標示（<code>active-path</code> 狀態）；收合「產品」即可看到。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:18rem">
    <gk-menu :value="subCurrent" @select="onSubSelect">
      <gk-menu-item value="home">首頁</gk-menu-item>
      <gk-submenu label="產品" open>
        <gk-menu-item value="p1">產品 1</gk-menu-item>
        <gk-menu-item value="p2">產品 2</gk-menu-item>
        <gk-submenu label="更多">
          <gk-menu-item value="m1">附加元件</gk-menu-item>
          <gk-menu-item value="m2">整合</gk-menu-item>
        </gk-submenu>
      </gk-submenu>
      <gk-submenu label="支援">
        <gk-menu-item value="faq">常見問題</gk-menu-item>
        <gk-menu-item value="contact">聯絡我們</gk-menu-item>
      </gk-submenu>
    </gk-menu>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">已選取：{{ subCurrent }}</span>
  </div>
</DemoCard>

<DemoCard title="手風琴" :code="codes.accordion">
  <template #description>
    <code>accordion</code> 在垂直模式下讓每一層同一時間只展開一個子選單：展開一個會收合同層其他子選單。若多個子選單初始皆有 <code>open</code>，只保留第一個。
  </template>
  <gk-menu accordion :value="accCurrent" @select="onAccSelect" style="width:100%;max-width:18rem">
    <gk-submenu label="開始使用" open>
      <gk-menu-item value="install">安裝</gk-menu-item>
      <gk-menu-item value="usage">使用方式</gk-menu-item>
    </gk-submenu>
    <gk-submenu label="元件">
      <gk-menu-item value="button">Button</gk-menu-item>
      <gk-menu-item value="menu">Menu</gk-menu-item>
    </gk-submenu>
    <gk-submenu label="主題">
      <gk-menu-item value="tokens">Tokens</gk-menu-item>
      <gk-menu-item value="dark">深色模式</gk-menu-item>
    </gk-submenu>
  </gk-menu>
</DemoCard>

<DemoCard title="群組" :code="codes.groups">
  <template #description>
    <code>gk-menu-group</code> 會在其項目上方顯示較小的淺色標題。標題不可聚焦，並為輔助科技標示該群組。
  </template>
  <gk-menu :value="grpCurrent" @select="onGrpSelect" style="width:100%;max-width:18rem">
    <gk-menu-group label="帳號">
      <gk-menu-item value="profile">個人資料</gk-menu-item>
      <gk-menu-item value="security">安全性</gk-menu-item>
    </gk-menu-group>
    <gk-menu-group label="工作區">
      <gk-menu-item value="members">成員</gk-menu-item>
      <gk-menu-item value="billing">帳單</gk-menu-item>
    </gk-menu-group>
  </gk-menu>
</DemoCard>

<DemoCard title="水平" :code="codes.horizontal">
  <template #description>
    設定 <code>mode="horizontal"</code> 後，頂層成為選單列（menubar），每個 <code>gk-submenu</code> 會在觸發按鈕下方開啟彈出面板。面板會在點擊外部、按下 <code>Escape</code> 以及選取項目時關閉。設有 <code>href</code> 的項目會渲染為連結。
  </template>
  <div style="width:100%;min-height:13rem">
    <gk-menu mode="horizontal" :value="hzCurrent" @select="onHzSelect">
      <gk-menu-item value="home">首頁</gk-menu-item>
      <gk-submenu label="產品">
        <gk-menu-item value="p1">產品 1</gk-menu-item>
        <gk-menu-item value="p2">產品 2</gk-menu-item>
        <gk-submenu label="更多">
          <gk-menu-item value="m1">附加元件</gk-menu-item>
          <gk-menu-item value="m2">整合</gk-menu-item>
        </gk-submenu>
      </gk-submenu>
      <gk-submenu label="支援">
        <gk-menu-item value="faq">常見問題</gk-menu-item>
        <gk-menu-item value="contact">聯絡我們</gk-menu-item>
      </gk-submenu>
      <gk-menu-item value="about" href="#about">關於（連結）</gk-menu-item>
    </gk-menu>
  </div>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <template #description>
    已停用的項目與子選單透明度為 0.5、無法啟用，且方向鍵導覽會略過（不會成為 roving tab stop）。
  </template>
  <gk-menu value="a" style="width:100%;max-width:18rem">
    <gk-menu-item value="a">可用</gk-menu-item>
    <gk-menu-item value="b" disabled>已停用項目</gk-menu-item>
    <gk-submenu label="已停用子選單" disabled>
      <gk-menu-item value="c">無法到達</gk-menu-item>
    </gk-submenu>
    <gk-menu-item value="d">同樣可用</gk-menu-item>
  </gk-menu>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    互動式調整各項屬性的組合。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Mode
        <select v-model="pgMode" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="vertical">vertical</option>
          <option value="horizontal">horizontal</option>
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
        <input v-model="pgAccordion" type="checkbox" /> accordion
      </label>
    </div>
    <div style="min-height:13rem">
      <gk-menu
        :mode="pgMode"
        :size="pgSize"
        :accordion="pgAccordion"
        :value="pgValue"
        :style="pgMode === 'vertical' ? 'max-width:18rem' : ''"
        @select="onPgSelect"
      >
        <gk-menu-item value="home">首頁</gk-menu-item>
        <gk-submenu label="產品">
          <gk-menu-item value="p1">產品 1</gk-menu-item>
          <gk-menu-item value="p2">產品 2</gk-menu-item>
          <gk-menu-item value="p3" disabled>產品 3（已停用）</gk-menu-item>
        </gk-submenu>
        <gk-submenu label="支援">
          <gk-menu-item value="faq">常見問題</gk-menu-item>
          <gk-menu-item value="contact">聯絡我們</gk-menu-item>
        </gk-submenu>
        <gk-menu-item value="about">關於</gk-menu-item>
      </gk-menu>
    </div>
    <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">已選取：{{ pgValue }}</span>
  </div>
</DemoCard>

## API

### Menu Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `mode` | `'vertical' \| 'horizontal'` | `'vertical'` |
| `value` | `string` | `''` |
| `accordion` | `boolean` | `false` |
| `size` | `'sm' \| 'md'` | `'md'` |

`value` 為目前項目的 `value`。選取項目時選單會自行設定它，並把 `active` 寫入每個相符的 `gk-menu-item`。在垂直模式下，包含目前項目且已收合的子選單會獲得 `active-path` 狀態；水平模式則由頂層觸發按鈕取得。

`accordion` 僅適用於垂直模式。

### Menu Item Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `value` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `href` | `string` | `undefined` |
| `active` | `boolean` | `false` |

`active` 由父層 `gk-menu` 依其 `value` 管理。設定 `href` 時項目會渲染為 `<a>` 而非 `<button>`，仍會觸發 `select`。

### Submenu Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `label` | `string` | `''` |
| `open` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

在垂直選單中，子選單以內嵌方式展開；在水平選單中則開啟彈出面板（巢狀子選單會向側邊展開）。以程式碼設定 `open` 不會觸發 `open-change`。

### Menu Group Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `label` | `string` | `''` |

### Menu Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-menu-item`、`gk-submenu` 與 `gk-menu-group` 元素 |

### Menu Item Slots

| 名稱 | 說明 |
|------|------|
| default | 項目文字 |
| `icon` | 前置圖示（內嵌 SVG 或表情符號） |

### Submenu Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-menu-item`、`gk-submenu` 與 `gk-menu-group` 子元素 |
| `label` | 自訂觸發按鈕內容（取代 `label` 屬性） |
| `icon` | 觸發按鈕的前置圖示 |

### Menu Group Slots

| 名稱 | 說明 |
|------|------|
| default | `gk-menu-item` 元素 |

### Menu Events

| 名稱 | 說明 |
|------|------|
| `select` | 啟用了可用的項目；bubbles；`composed: true`；`detail: { value: string, item: HTMLElement }` |

### Submenu Events

| 名稱 | 說明 |
|------|------|
| `open-change` | 使用者展開或收合子選單；bubbles；`composed: true`；`detail: { open: boolean }` |

### CSS Parts

| Part | 元素 | 說明 |
|------|------|------|
| `base` | `gk-menu` | 容納各項目的容器（垂直為 flex column，水平為 row） |
| `control` | `gk-menu-item` | `<button>` / `<a>` 列 |
| `icon` | `gk-menu-item`、`gk-submenu` | `icon` 插槽容器 |
| `label` | `gk-menu-item`、`gk-submenu` | 文字容器 |
| `trigger` | `gk-submenu` | 觸發用 `<button>` |
| `chevron` | `gk-submenu` | 箭頭圖示（展開時旋轉） |
| `panel` | `gk-submenu` | 容納子項目的內嵌清單或彈出面板 |
| `group` | `gk-menu-group` | `role="group"` 容器 |
| `heading` | `gk-menu-group` | 群組標題 |

### 鍵盤操作

選單只有單一 tab 停靠點（roving tabindex）：目前項目，或第一個可用項目。已停用的項目會被略過。

| 按鍵 | 垂直 | 水平 |
|------|------|------|
| `Enter` / `Space` | 啟用項目 / 切換子選單 | 啟用項目 / 切換子選單 |
| `ArrowDown` / `ArrowUp` | 下一個 / 上一個可見項目（循環） | 頂層：`ArrowDown` 開啟子選單並聚焦其第一個項目。彈出面板內：下一個 / 上一個項目（循環） |
| `ArrowRight` | 開啟已收合的子選單；若已展開則移入其中 | 頂層：下一個項目。彈出面板內：開啟巢狀子選單，否則移至下一個頂層項目 |
| `ArrowLeft` | 收合已展開的子選單並聚焦其觸發按鈕 | 頂層：上一個項目。彈出面板內：回到父層觸發按鈕，或移至上一個頂層項目 |
| `Home` / `End` | 第一個 / 最後一個可見項目 | 目前層級的第一個 / 最後一個項目 |
| `Escape` | - | 關閉彈出面板並將焦點還給其觸發按鈕 |

### 無障礙

- `gk-menu` 具備 `role="menu"`（垂直）或 `role="menubar"`（水平），並設定對應的 `aria-orientation`。
- 項目為原生 `<button>`（或 `<a>`），具備 `role="menuitem"`。目前項目帶有 `aria-current="page"`。
- 子選單的觸發按鈕具備 `role="menuitem"`、`aria-haspopup="true"`、`aria-expanded` 與 `aria-controls`。收合的子選單面板為 `inert` 且隱藏。
- `gk-menu-group` 為 `role="group"`，並以 `aria-labelledby` 指向其標題。
- 已停用的按鈕為原生 disabled；已停用的連結會移除 `href` 並設定 `aria-disabled="true"`。
- 在 `prefers-reduced-motion: reduce` 下，展開 / 收合與彈出動畫會停用。
