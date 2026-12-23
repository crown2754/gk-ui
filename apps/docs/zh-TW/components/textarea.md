<script setup lang="ts">
import { ref } from "vue";

const basicText = ref("");
const clearValue = ref("清除我");
const countValue = ref("你好");
const autoValue = ref("輸入更多行，欄位會自動增高。");
const pgValue = ref("互動場文字");
const pgSize = ref<"sm" | "md" | "lg">("md");
const pgStatus = ref<"" | "success" | "warning" | "error">("");
const pgResize = ref<"none" | "vertical" | "horizontal" | "both">("vertical");
const pgDisabled = ref(false);
const pgReadonly = ref(false);
const pgClearable = ref(true);
const pgShowCount = ref(true);
const pgAutosize = ref(false);

function onBasicInput(e: CustomEvent<{ value: string }>) {
  basicText.value = e.detail.value;
}

function onClearInput(e: CustomEvent<{ value: string }>) {
  clearValue.value = e.detail.value;
}

function onCountInput(e: CustomEvent<{ value: string }>) {
  countValue.value = e.detail.value;
}

function onAutoInput(e: CustomEvent<{ value: string }>) {
  autoValue.value = e.detail.value;
}

function onPlaygroundInput(e: CustomEvent<{ value: string }>) {
  pgValue.value = e.detail.value;
}

const codes = {
  basic: `<!-- host: const basicText = ref(""); function onBasicInput(e: CustomEvent<{ value: string }>) { basicText.value = e.detail.value } -->
<gk-textarea placeholder="寫點筆記" :value="basicText" @input="onBasicInput"></gk-textarea>
<p>值：{{ basicText }}</p>`,
  size: `<gk-textarea size="sm" rows="2" placeholder="小"></gk-textarea>
<gk-textarea size="md" rows="2" placeholder="中"></gk-textarea>
<gk-textarea size="lg" rows="2" placeholder="大"></gk-textarea>`,
  status: `<gk-textarea status="success" rows="2" value="看起來不錯"></gk-textarea>
<gk-textarea status="warning" rows="2" value="請再確認"></gk-textarea>
<gk-textarea status="error" rows="2" value="無效"></gk-textarea>`,
  clearable: `<!-- host: const clearValue = ref("清除我"); function onClearInput(e: CustomEvent<{ value: string }>) { clearValue.value = e.detail.value } -->
<gk-textarea
  clearable
  placeholder="可清除"
  :value="clearValue"
  @input="onClearInput"
></gk-textarea>`,
  showCount: `<!-- host: const countValue = ref("你好"); function onCountInput(e: CustomEvent<{ value: string }>) { countValue.value = e.detail.value } -->
<gk-textarea
  show-count
  maxlength="50"
  placeholder="最多 50 字"
  :value="countValue"
  @input="onCountInput"
></gk-textarea>
<gk-textarea show-count placeholder="無上限的字數統計"></gk-textarea>`,
  autosize: `<!-- host: const autoValue = ref("…"); function onAutoInput(e: CustomEvent<{ value: string }>) { autoValue.value = e.detail.value } -->
<gk-textarea
  autosize
  min-rows="2"
  max-rows="6"
  placeholder="隨內容增高"
  :value="autoValue"
  @input="onAutoInput"
></gk-textarea>`,
  disabledReadonly: `<gk-textarea disabled rows="2" value="無法編輯"></gk-textarea>
<gk-textarea readonly rows="2" value="唯讀"></gk-textarea>`,
};
</script>

# Textarea 多行輸入

Textarea 用來輸入多行文字，尺寸與 Input 對齊，並支援狀態、可清除、字數統計、自動增高與縮放控制。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    綁定 <code>value</code>，並以 <code>e.detail.value</code> 監聽 <code>input</code>。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea placeholder="寫點筆記" :value="basicText" @input="onBasicInput"></gk-textarea>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">值：{{ basicText || "（空）" }}</p>
  </div>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    尺寸與 Input 一致：<code>sm</code>、<code>md</code>、<code>lg</code>（字級 14 / 14 / 15px）。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea size="sm" rows="2" placeholder="小"></gk-textarea>
    <gk-textarea size="md" rows="2" placeholder="中"></gk-textarea>
    <gk-textarea size="lg" rows="2" placeholder="大"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="狀態" :code="codes.status">
  <template #description>
    透過 <code>status</code> 提供驗證回饋：<code>success</code>、<code>warning</code> 或 <code>error</code>。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea status="success" rows="2" value="看起來不錯"></gk-textarea>
    <gk-textarea status="warning" rows="2" value="請再確認"></gk-textarea>
    <gk-textarea status="error" rows="2" value="無效"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="可清除" :code="codes.clearable">
  <template #description>
    <code>clearable</code> 會在內容非空且欄位可互動時顯示清除按鈕；清除時會觸發 <code>input</code> 與 <code>change</code>。
  </template>
  <div style="width:100%;max-width:24rem">
    <gk-textarea
      clearable
      placeholder="可清除"
      :value="clearValue"
      @input="onClearInput"
    ></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="字數統計" :code="codes.showCount">
  <template #description>
    <code>show-count</code> 會在底部顯示計數：設定 <code>maxlength</code> 時為 <code>n / max</code>，否則僅顯示 <code>n</code>。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea
      show-count
      maxlength="50"
      placeholder="最多 50 字"
      :value="countValue"
      @input="onCountInput"
    ></gk-textarea>
    <gk-textarea show-count placeholder="無上限的字數統計"></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="自動增高" :code="codes.autosize">
  <template #description>
    <code>autosize</code> 讓高度隨內容增長，並可用 <code>min-rows</code> 與 <code>max-rows</code> 限制範圍；超過上限後會出現捲動。
  </template>
  <div style="width:100%;max-width:24rem">
    <gk-textarea
      autosize
      min-rows="2"
      max-rows="6"
      placeholder="隨內容增高"
      :value="autoValue"
      @input="onAutoInput"
    ></gk-textarea>
  </div>
</DemoCard>

<DemoCard title="停用 / 唯讀" :code="codes.disabledReadonly">
  <template #description>
    <code>disabled</code> 會阻擋互動；<code>readonly</code> 保留焦點但禁止編輯。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-textarea disabled rows="2" value="無法編輯"></gk-textarea>
    <gk-textarea readonly rows="2" value="唯讀"></gk-textarea>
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
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        狀態
        <select v-model="pgStatus" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="">（無）</option>
          <option value="success">success</option>
          <option value="warning">warning</option>
          <option value="error">error</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        縮放
        <select v-model="pgResize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="none">none</option>
          <option value="vertical">vertical</option>
          <option value="horizontal">horizontal</option>
          <option value="both">both</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgReadonly" type="checkbox" /> readonly
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgClearable" type="checkbox" /> clearable
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgShowCount" type="checkbox" /> show-count
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgAutosize" type="checkbox" /> autosize
      </label>
    </div>
    <div style="width:100%;max-width:28rem">
      <gk-textarea
        :size="pgSize"
        :status="pgStatus"
        :resize="pgResize"
        :disabled="pgDisabled"
        :readonly="pgReadonly"
        :clearable="pgClearable"
        :show-count="pgShowCount"
        :autosize="pgAutosize"
        maxlength="120"
        min-rows="2"
        max-rows="6"
        placeholder="輸入一些文字…"
        :value="pgValue"
        @input="onPlaygroundInput"
      ></gk-textarea>
    </div>
  </div>
</DemoCard>

## API

### Textarea Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `value` | `string` | `''` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `readonly` | `boolean` | `false` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `status` | `'success' \| 'warning' \| 'error' \| ''` | `''` |
| `rows` | `number` | `3` |
| `name` | `string` | `''` |
| `maxlength` | `number` | —（無上限） |
| `showCount`（屬性 `show-count`） | `boolean` | `false` |
| `clearable` | `boolean` | `false` |
| `autosize` | `boolean` | `false` |
| `minRows`（屬性 `min-rows`） | `number` | `2` |
| `maxRows`（屬性 `max-rows`） | `number` | —（無上限） |
| `resize` | `'none' \| 'vertical' \| 'horizontal' \| 'both'` | `'vertical'` |

`minRows` / `maxRows` 僅在 `autosize` 時生效；啟用 autosize 後無法手動縮放。

### Textarea Events

| 名稱 | 說明 |
|------|------|
| `input` | 值改變（輸入或清除）；bubbles；`composed: true`；`detail: { value: string }` |
| `change` | 原生風格的 change（失焦／提交或清除）；bubbles；`composed: true`；`detail: { value: string }` |

元件內部會攔截原生 `input` / `change` 事件。Vue / Alpine 請綁定這些 CustomEvent，並讀取 `e.detail.value`。

### CSS Parts

| Part | 說明 |
|------|------|
| `base` | 外層表面（邊框、背景、焦點環） |
| `textarea` | 原生 `<textarea>` |
| `count` | 字數統計列 |
| `clear` | 清除按鈕 |

### 無障礙

- 內部使用原生 `<textarea>`，鍵盤、選取與輸入法行為皆內建。
- 請以外層 `<label>` 或 `aria-label` 提供可存取名稱；`placeholder` 僅作提示。
- 清除按鈕具有 `aria-label="Clear"`，僅在欄位可編輯且非空時出現。
- `disabled` 時不在 Tab 順序中；`readonly` 保留焦點但禁止編輯。
- 字數統計僅為視覺輔助（`aria-hidden`）；請使用 `maxlength` 以原生方式限制長度。
