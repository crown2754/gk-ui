<script setup lang="ts">
import { ref } from "vue";

const manualOpen = ref(false);
const lastEvent = ref("—");
const pgHeading = ref("彈出框標題");
const pgContent = ref("錨定在觸發元素旁的豐富浮動內容。");
const pgPlacement = ref<"top" | "bottom" | "left" | "right">("bottom");
const pgTrigger = ref<"click" | "hover" | "focus" | "manual">("click");
const pgWidth = ref("");
const pgArrow = ref(true);
const pgDisabled = ref(false);
const pgOpen = ref(false);

function onOpenChange(e: CustomEvent<{ open: boolean }>) {
  lastEvent.value = `open-change → open: ${e.detail.open}`;
}

const codes = {
  basic: `<gk-popover content="Popover 可以放比 Tooltip 更長的文字。">
  <gk-button>開啟彈出框</gk-button>
</gk-popover>`,
  heading: `<gk-popover heading="刪除專案？" width="18rem">
  <gk-button variant="danger">刪除</gk-button>
  <div slot="content">這會永久移除專案及其資料。</div>
  <div slot="footer">
    <gk-button size="sm" variant="secondary">取消</gk-button>
    <gk-button size="sm" variant="danger">刪除</gk-button>
  </div>
</gk-popover>`,
  placement: `<gk-popover heading="上" content="在上方開啟。" placement="top"><gk-button>上</gk-button></gk-popover>
<gk-popover heading="下" content="在下方開啟。" placement="bottom"><gk-button>下</gk-button></gk-popover>
<gk-popover heading="左" content="在左側開啟。" placement="left"><gk-button>左</gk-button></gk-popover>
<gk-popover heading="右" content="在右側開啟。" placement="right"><gk-button>右</gk-button></gk-popover>`,
  trigger: `<!-- host: const lastEvent = ref("—"); function onOpenChange(e: CustomEvent<{ open: boolean }>) { lastEvent.value = "open: " + e.detail.open } -->
<gk-popover heading="點擊" content="再次點擊或點擊外部即可關閉。" trigger="click" @open-change="onOpenChange">
  <gk-button>click</gk-button>
</gk-popover>
<gk-popover heading="滑過" content="短暫延遲後開啟；將滑鼠移到面板上可保持開啟。" trigger="hover" @open-change="onOpenChange">
  <gk-button>hover</gk-button>
</gk-popover>
<gk-popover heading="聚焦" content="觸發元素取得焦點時開啟。" trigger="focus" @open-change="onOpenChange">
  <gk-button>focus</gk-button>
</gk-popover>
<span>{{ lastEvent }}</span>`,
  rich: `<gk-popover width="20rem">
  <gk-button>豐富內容</gk-button>
  <strong slot="heading">鍵盤快捷鍵</strong>
  <div slot="content">
    <p style="margin: 0 0 8px">按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 儲存。</p>
    <label>名稱 <input type="text" placeholder="可放入互動內容" /></label>
  </div>
</gk-popover>`,
  noArrow: `<gk-popover heading="無箭頭" content="箭頭已隱藏。" :arrow="false">
  <gk-button>無箭頭</gk-button>
</gk-popover>`,
  controlled: `<!-- host: const manualOpen = ref(false) -->
<gk-button @click="manualOpen = !manualOpen">
  {{ manualOpen ? "隱藏" : "顯示" }}彈出框
</gk-button>
<gk-popover
  heading="受控"
  content="顯示狀態由 open 屬性控制；按 Escape 會請求關閉。"
  trigger="manual"
  placement="right"
  :open="manualOpen"
  @open-change="manualOpen = $event.detail.open"
>
  <gk-button variant="secondary">目標</gk-button>
</gk-popover>`,
};
</script>
# Popover 彈出框

Popover 是錨定在觸發元素旁的豐富浮動面板。與 [Tooltip](/zh-TW/components/tooltip) 不同，它可以有標題、任意且可互動的內容，以及一列操作按鈕。面板會被移到 `document.body`，因此不會被 `overflow: hidden` 的容器裁切；當指定方向在視窗中放不下時，會翻轉到相反側。

面板固定使用淺色的表面顏色（`--gk-color-surface` / `--gk-color-on-surface`），與 Dialog、Select 的面板相同，因此在深色文件主題下依然清晰可讀。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    將觸發元素包在 <code>&lt;gk-popover&gt;</code> 內並設定 <code>content</code>。預設觸發方式為 <code>click</code>；點擊外部或按 <kbd>Esc</kbd> 即可關閉。
  </template>
  <gk-popover content="Popover 可以放比 Tooltip 更長的文字。">
    <gk-button>開啟彈出框</gk-button>
  </gk-popover>
</DemoCard>

<DemoCard title="標題與底部操作" :code="codes.heading">
  <template #description>
    加入 <code>heading</code> 屬性（或 <code>slot="heading"</code>）、本文內容，以及 <code>slot="footer"</code> 操作列。底部靠右對齊，沒有內容時會隱藏。
  </template>
  <gk-popover heading="刪除專案？" width="18rem">
    <gk-button variant="danger">刪除</gk-button>
    <div slot="content">這會永久移除專案及其資料。</div>
    <div slot="footer">
      <gk-button size="sm" variant="secondary">取消</gk-button>
      <gk-button size="sm" variant="danger">刪除</gk-button>
    </div>
  </gk-popover>
</DemoCard>

<DemoCard title="位置" :code="codes.placement">
  <template #description>
    <code>placement</code> 可為 <code>bottom</code>（預設）、<code>top</code>、<code>left</code> 或 <code>right</code>。若指定方向在視窗中放不下，會翻轉到相反側。
  </template>
  <gk-popover heading="上" content="在上方開啟。" placement="top"><gk-button>上</gk-button></gk-popover>
  <gk-popover heading="下" content="在下方開啟。" placement="bottom"><gk-button>下</gk-button></gk-popover>
  <gk-popover heading="左" content="在左側開啟。" placement="left"><gk-button>左</gk-button></gk-popover>
  <gk-popover heading="右" content="在右側開啟。" placement="right"><gk-button>右</gk-button></gk-popover>
</DemoCard>

<DemoCard title="觸發方式" :code="codes.trigger">
  <template #description>
    <code>click</code>（預設）、<code>hover</code>（可搭配 <code>delay</code> / <code>hideDelay</code>）、<code>focus</code> 與 <code>manual</code>。因使用者互動而改變顯示狀態時會觸發 <code>open-change</code>。
  </template>
  <gk-popover heading="點擊" content="再次點擊或點擊外部即可關閉。" trigger="click" @open-change="onOpenChange">
    <gk-button>click</gk-button>
  </gk-popover>
  <gk-popover heading="滑過" content="短暫延遲後開啟；將滑鼠移到面板上可保持開啟。" trigger="hover" @open-change="onOpenChange">
    <gk-button>hover</gk-button>
  </gk-popover>
  <gk-popover heading="聚焦" content="觸發元素取得焦點時開啟。" trigger="focus" @open-change="onOpenChange">
    <gk-button>focus</gk-button>
  </gk-popover>
  <span style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">{{ lastEvent }}</span>
</DemoCard>

<DemoCard title="豐富內容（插槽）" :code="codes.rich">
  <template #description>
    使用 <code>slot="heading"</code> 與 <code>slot="content"</code> 放入任意標記，包含可互動的控制項。開啟期間，插槽節點會被<em>移動</em>（而非複製）到浮動面板中，因此事件監聽與 Vue 綁定仍然有效；關閉時會回到原本的位置。
  </template>
  <gk-popover width="20rem">
    <gk-button>豐富內容</gk-button>
    <strong slot="heading">鍵盤快捷鍵</strong>
    <div slot="content">
      <p style="margin: 0 0 8px">按 <kbd>Ctrl</kbd> + <kbd>S</kbd> 儲存。</p>
      <label>名稱 <input type="text" placeholder="可放入互動內容" /></label>
    </div>
  </gk-popover>
</DemoCard>

<DemoCard title="無箭頭" :code="codes.noArrow">
  <template #description>
    箭頭預設顯示。使用 <code>:arrow="false"</code> 隱藏（布林屬性無法表達 <code>false</code>，請在 Vue 中設定屬性）。
  </template>
  <gk-popover heading="無箭頭" content="箭頭已隱藏。" :arrow="false">
    <gk-button>無箭頭</gk-button>
  </gk-popover>
</DemoCard>

<DemoCard title="受控（manual）" :code="codes.controlled">
  <template #description>
    使用 <code>trigger="manual"</code> 時，彈出框會忽略滑鼠、聚焦與點擊外部的互動；請綁定 <code>:open</code> 並監聽 <code>@open-change</code> 以保持同步（Escape 仍會請求關閉）。
  </template>
  <gk-button @click="manualOpen = !manualOpen">
    {{ manualOpen ? "隱藏" : "顯示" }}彈出框
  </gk-button>
  <gk-popover
    heading="受控"
    content="顯示狀態由 open 屬性控制；按 Escape 會請求關閉。"
    trigger="manual"
    placement="right"
    :open="manualOpen"
    @open-change="manualOpen = $event.detail.open"
  >
    <gk-button variant="secondary">目標</gk-button>
  </gk-popover>
</DemoCard>

<DemoCard title="互動場">
  <template #description>
    互動式試玩各種屬性組合。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        標題
        <input v-model="pgHeading" type="text" style="min-width:10rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        內容
        <input v-model="pgContent" type="text" style="min-width:14rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        位置
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="top">top</option>
          <option value="bottom">bottom</option>
          <option value="left">left</option>
          <option value="right">right</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        觸發方式
        <select v-model="pgTrigger" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="click">click</option>
          <option value="hover">hover</option>
          <option value="focus">focus</option>
          <option value="manual">manual</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        寬度
        <input v-model="pgWidth" type="text" placeholder="auto，例如 20rem" style="width:9rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgArrow" type="checkbox" /> arrow
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
      <label v-if="pgTrigger === 'manual'" style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgOpen" type="checkbox" /> open
      </label>
    </div>
    <div style="padding:2rem 0">
      <gk-popover
        :heading="pgHeading"
        :content="pgContent"
        :placement="pgPlacement"
        :trigger="pgTrigger"
        :width="pgWidth"
        :arrow="pgArrow"
        :disabled="pgDisabled"
        :open="pgTrigger === 'manual' ? pgOpen : undefined"
      >
        <gk-button>目標</gk-button>
      </gk-popover>
    </div>
  </div>
</DemoCard>

## API

### Popover Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `heading` | `string` | `''` |
| `content` | `string` | `''` |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` |
| `trigger` | `'click' \| 'hover' \| 'focus' \| 'manual'` | `'click'` |
| `open` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `arrow` | `boolean` | `true` |
| `width` | `string`（CSS 寬度） | `''`（自動） |
| `offset` | `number`（px） | `8` |
| `delay` | `number`（ms） | `100` |
| `hideDelay`（屬性 `hide-delay`） | `number`（ms） | `100` |
| `closeOnOutside`（屬性 `close-on-outside`） | `boolean` | `true` |

- `placement` 會反映到屬性。若指定方向在視窗中放不下，且相反側放得下，會翻轉到相反側。
- `click` 點擊觸發元素會切換；點擊外部（除非 `closeOnOutside` 為 `false`）或按 Escape 會關閉。
- `hover` 於滑鼠進入後等待 `delay` 才開啟，滑鼠離開後等待 `hideDelay` 才關閉；將滑鼠移到面板上會保持開啟。`delay` / `hideDelay` 適用於 `hover` 與 `focus` 觸發；點擊與 Escape 皆立即生效。
- `focus` 在觸發元素（或面板）取得焦點時開啟，焦點同時離開兩者時關閉。
- `manual` 忽略滑鼠、聚焦與點擊外部的互動，僅由 `open` 控制顯示。Escape 仍會將 `open` 設為 `false` 並觸發 `open-change`，請綁定 `@open-change` 以保持同步。
- `arrow` 與 `closeOnOutside` 預設為 `true`。在原生 HTML 中布林屬性無法表達 `false`，請使用屬性（property），或在 Vue 中寫 `:arrow="false"` / `:closeOnOutside="false"`（請使用駝峰命名，Vue 才會設定 property 而非 attribute）。
- `width` 為任意 CSS 寬度（例如 `20rem`）。預設依內容決定大小，並具有 `min-width: 12rem` 與 `max-width: 24rem`。
- 數值型屬性會以 `Number()` 轉換，因此框架傳入的字串值（如 `offset="12"`）也能正常運作。
- `disabled` 會阻止開啟，並移除已開啟的面板。

### Popover Slots

| 名稱 | 說明 |
|------|------|
| default | 觸發元素；host 為 `display: inline-block` |
| `content` | 豐富本文內容；會覆蓋 `content` 屬性 |
| `heading` | 豐富標題；會覆蓋 `heading` 屬性 |
| `footer` | 操作列，靠右對齊；沒有內容時隱藏 |

由於面板被移到 `document.body`，插槽節點無法在 shadow DOM 內渲染。彈出框開啟期間，`heading`、`content` 與 `footer` 節點會被**移動**（而非複製）到面板中，並在關閉或元素被移出文件時還原到 host 內的原始位置；這些節點上的事件監聽與框架綁定都會保留。請注意，開啟期間這些節點不是 host 的子節點（其樣式來自文件，而非 host 的 shadow root）。

### Popover Events

| 名稱 | 說明 |
|------|------|
| `open-change` | 因使用者互動（點擊、滑過、聚焦、Escape、點擊外部）而改變顯示狀態；bubbles；`composed: true`；`detail: { open: boolean }`。以程式設定 `open` 時不會觸發。 |

### CSS Parts

| Part | 說明 |
|------|------|
| `trigger` | 預設插槽外層的行內容器 |

浮動面板會被移到 `document.body`，位於 shadow root 之外，因此不提供 part。它是 `div.gk-popover-panel`，樣式取自設計 token（`--gk-color-surface`、`--gk-color-on-surface`、`--gk-color-border`、`--gk-radius-md`、`--gk-shadow-md`），`z-index: 2100`。各區塊為 `.gk-popover-panel__heading`、`.gk-popover-panel__body` 與 `.gk-popover-panel__footer`；箭頭為 `.gk-popover-panel__arrow`，目前方向記錄在 `data-placement`。樣式只會以 `<style id="gk-popover-styles">` 注入 `document.head` 一次。

### 無障礙

- 面板具有 `role="dialog"`（非互斥對話框，不會鎖定焦點）與唯一的 `id`；有標題時會以 `aria-labelledby` 指向標題。
- 預設插槽的第一個元素會取得 `aria-haspopup="dialog"` 與 `aria-expanded`；開啟期間還會有指向面板的 `aria-controls`。
- 使用 `trigger="click"` 時，開啟後只有在面板內含可聚焦元素時才會將焦點移入；按 Escape 關閉並將焦點還給觸發元素。
- 所有觸發模式下，Escape 皆可關閉已開啟的彈出框。
- 面板在關閉及元素被移出文件時，會從 DOM 移除。
