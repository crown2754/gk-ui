<script setup lang="ts">
import { ref } from "vue";
import { gkNotification } from "@gk-ui/core";

const pgType = ref<"" | "info" | "success" | "warning" | "danger">("info");
const pgTitle = ref("部署完成");
const pgMessage = ref("第 128 次建置已上線至正式環境。");
const pgDuration = ref(4500);
const pgPlacement = ref<"top-right" | "top-left" | "bottom-right" | "bottom-left">("top-right");
const pgClosable = ref(true);

function showBasic() {
  gkNotification.open({
    title: "新訊息",
    message: "你的收件匣有 3 封未讀訊息。",
  });
}

function showString() {
  gkNotification.info("純字串簡寫");
}

function showInfo() {
  gkNotification.info({ title: "資訊", message: "有新版本可供更新。" });
}

function showSuccess() {
  gkNotification.success({ title: "已儲存", message: "你的變更已儲存。" });
}

function showWarning() {
  gkNotification.warning({ title: "儲存空間即將用盡", message: "你已使用 92% 的額度。" });
}

function showDanger() {
  gkNotification.danger({ title: "上傳失敗", message: "伺服器拒絕了這個檔案。" });
}

function showShort() {
  gkNotification.success({ title: "快速", message: "1 秒後消失。", duration: 1000 });
}

function showSticky() {
  gkNotification.warning({
    title: "常駐",
    message: "在你關閉之前不會消失。",
    duration: 0,
  });
}

function showPlacement(placement: "top-right" | "top-left" | "bottom-right" | "bottom-left") {
  gkNotification.info({
    title: placement,
    message: "位置：" + placement,
    placement,
  });
}

function showRich() {
  const body = document.createElement("div");
  const text = document.createElement("p");
  text.style.margin = "0 0 0.5rem";
  text.textContent = "2.4 版已可安裝。";
  const button = document.createElement("gk-button");
  button.setAttribute("variant", "primary");
  button.textContent = "立即重新啟動";
  body.append(text, button);
  const handle = gkNotification.info({
    title: "有可用更新",
    content: body,
    duration: 0,
  });
  button.addEventListener("click", () => handle.close());
}

function showOnClose() {
  gkNotification.info({
    title: "觀察關閉原因",
    message: "請手動關閉，或等待逾時。",
    duration: 3000,
    onClose: (reason) => {
      gkNotification.success({ message: "關閉方式：" + reason, duration: 1500 });
    },
  });
}

function closeAll() {
  gkNotification.closeAll();
}

function showPlayground() {
  gkNotification.open({
    type: pgType.value,
    title: pgTitle.value,
    message: pgMessage.value,
    duration: Number(pgDuration.value),
    placement: pgPlacement.value,
    closable: pgClosable.value,
  });
}

const codes = {
  basic: `<gk-button @click="() => gkNotification.open({
  title: '新訊息',
  message: '你的收件匣有 3 封未讀訊息。',
})">開啟</gk-button>
<gk-button @click="() => gkNotification.info('純字串簡寫')">字串簡寫</gk-button>`,
  types: `<gk-button @click="() => gkNotification.info({ title: '資訊', message: '有新版本可供更新。' })">資訊</gk-button>
<gk-button @click="() => gkNotification.success({ title: '已儲存', message: '你的變更已儲存。' })">成功</gk-button>
<gk-button @click="() => gkNotification.warning({ title: '儲存空間即將用盡', message: '你已使用 92% 的額度。' })">警告</gk-button>
<gk-button @click="() => gkNotification.danger({ title: '上傳失敗', message: '伺服器拒絕了這個檔案。' })">危險</gk-button>`,
  duration: `<gk-button @click="() => gkNotification.success({ title: '快速', message: '1 秒後消失。', duration: 1000 })">
  1 秒
</gk-button>
<gk-button @click="() => gkNotification.warning({ title: '常駐', message: '在你關閉之前不會消失。', duration: 0 })">
  持續時間 0（常駐）
</gk-button>
<gk-button @click="() => gkNotification.closeAll()">全部關閉</gk-button>`,
  placement: `<gk-button @click="() => gkNotification.info({ title: 'top-right', placement: 'top-right' })">右上</gk-button>
<gk-button @click="() => gkNotification.info({ title: 'top-left', placement: 'top-left' })">左上</gk-button>
<gk-button @click="() => gkNotification.info({ title: 'bottom-right', placement: 'bottom-right' })">右下</gk-button>
<gk-button @click="() => gkNotification.info({ title: 'bottom-left', placement: 'bottom-left' })">左下</gk-button>`,
  rich: `function showRich() {
  const body = document.createElement('div');
  const text = document.createElement('p');
  text.textContent = '2.4 版已可安裝。';
  const button = document.createElement('gk-button');
  button.setAttribute('variant', 'primary');
  button.textContent = '立即重新啟動';
  body.append(text, button);

  const handle = gkNotification.info({
    title: '有可用更新',
    content: body,
    duration: 0,
  });
  button.addEventListener('click', () => handle.close());
}`,
  onClose: `gkNotification.info({
  title: '觀察關閉原因',
  message: '請手動關閉，或等待逾時。',
  duration: 3000,
  onClose: (reason) => {
    // 'timeout' | 'close-button' | 'api'
    gkNotification.success({ message: '關閉方式：' + reason, duration: 1500 });
  },
});`,
};
</script>

# Notification 通知

Notification 會在畫面角落顯示內容較豐富的浮動通知卡片：標題、訊息、可選的類型強調色與關閉按鈕。它以命令式的 `gkNotification` 開啟；卡片依位置堆疊、逾時後自動關閉，並在滑鼠停留或焦點位於卡片內時暫停計時。若只需要單行的簡短提示，請使用 [Message](./message.md)。

第一次呼叫 API 時，會自動在 `document.body` 建立一個 `gk-notification-provider`。只有在想設定預設 `placement` 或 `limit` 時，才需要自行加入 provider。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    以 <code>title</code> 與 <code>message</code> 呼叫 <code>gkNotification.open</code>。卡片會在 4500 ms 後自行關閉，並預設顯示關閉按鈕。簡寫方法也接受純字串作為訊息。
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button variant="primary" @click="showBasic">開啟</gk-button>
    <gk-button @click="showString">字串簡寫</gk-button>
  </div>
</DemoCard>

<DemoCard title="類型" :code="codes.types">
  <template #description>
    <code>info</code>、<code>success</code>、<code>warning</code>、<code>danger</code> 會加上彩色圖示與強調色條。警告與危險會以較高優先級播報（<code>role="alert"</code>），其餘則以禮貌方式播報（<code>role="status"</code>）。
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button variant="info" @click="showInfo">資訊</gk-button>
    <gk-button variant="success" @click="showSuccess">成功</gk-button>
    <gk-button variant="warning" @click="showWarning">警告</gk-button>
    <gk-button variant="danger" @click="showDanger">危險</gk-button>
  </div>
</DemoCard>

<DemoCard title="持續時間" :code="codes.duration">
  <template #description>
    <code>duration</code> 單位為毫秒（預設 <code>4500</code>）。<code>0</code> 表示在手動關閉之前一直保留。滑鼠移到卡片上或焦點進入卡片時會暫停計時。
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button variant="success" @click="showShort">1 秒</gk-button>
    <gk-button variant="warning" @click="showSticky">持續時間 0（常駐）</gk-button>
    <gk-button @click="closeAll">全部關閉</gk-button>
  </div>
</DemoCard>

<DemoCard title="位置" :code="codes.placement">
  <template #description>
    單次呼叫傳入 <code>placement</code>：<code>top-right</code>（預設）、<code>top-left</code>、<code>bottom-right</code>、<code>bottom-left</code>。卡片依位置各自堆疊；下方位置會向上延伸。
  </template>
  <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
    <gk-button @click="showPlacement('top-right')">右上</gk-button>
    <gk-button @click="showPlacement('top-left')">左上</gk-button>
    <gk-button @click="showPlacement('bottom-right')">右下</gk-button>
    <gk-button @click="showPlacement('bottom-left')">左下</gk-button>
  </div>
</DemoCard>

<DemoCard title="豐富內容" :code="codes.rich">
  <template #description>
    以 <code>content</code> 傳入 DOM 節點，即可在卡片本文放入連結或按鈕（會取代 <code>message</code>）。此卡片為常駐，並透過回傳的 handle 由卡片內的按鈕關閉。
  </template>
  <gk-button variant="primary" @click="showRich">顯示更新通知</gk-button>
</DemoCard>

<DemoCard title="onClose" :code="codes.onClose">
  <template #description>
    <code>onClose</code> 會收到關閉原因：<code>'timeout'</code>、<code>'close-button'</code> 或 <code>'api'</code>（handle、<code>closeAll</code> 或 <code>limit</code>）。
  </template>
  <gk-button @click="showOnClose">開啟並監聽 onClose</gk-button>
</DemoCard>

<DemoCard title="Playground">
  <template #description>
    互動調整各項選項，再按「開啟」查看結果。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        類型
        <select v-model="pgType" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="">plain</option>
          <option value="info">info</option>
          <option value="success">success</option>
          <option value="warning">warning</option>
          <option value="danger">danger</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        位置
        <select v-model="pgPlacement" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="top-right">top-right</option>
          <option value="top-left">top-left</option>
          <option value="bottom-right">bottom-right</option>
          <option value="bottom-left">bottom-left</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        標題
        <input v-model="pgTitle" type="text" style="min-width:10rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        訊息
        <input v-model="pgMessage" type="text" style="min-width:14rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        持續時間（ms）
        <input v-model.number="pgDuration" type="number" min="0" step="500" style="width:7rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgClosable" type="checkbox" /> closable
      </label>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
      <gk-button variant="primary" @click="showPlayground">開啟</gk-button>
      <gk-button @click="closeAll">全部關閉</gk-button>
    </div>
  </div>
</DemoCard>

## Provider

可自行加入 provider，以設定預設的 `placement`，或用 `limit` 限制每個位置同時顯示的卡片數量。`gkNotification` 會使用最近一次互動過的 provider。

```html
<gk-notification-provider placement="bottom-right" limit="3">
  <!-- 你的應用 -->
</gk-notification-provider>
```

## API

### `gkNotification`

從 `@gk-ui/core` 匯入。若沒有已連線的 `<gk-notification-provider>`，會在 `document.body` 自動建立一個。

| 方法 | 簽名 | 說明 |
|------|------|------|
| `open` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | 一般通知；傳入字串時作為 `message` |
| `info` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'info'` |
| `success` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'success'` |
| `warning` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'warning'` |
| `danger` | `(options?: GkNotificationOptions \| string) => GkNotificationHandle` | `type: 'danger'` |
| `closeAll` | `() => void` | 關閉作用中 provider 的所有通知（原因 `'api'`）；不會建立 provider |

**`GkNotificationOptions`**

| 選項 | 型別 | 預設值 | 說明 |
|------|------|--------|------|
| `title` | `string` | — | 標題 |
| `message` | `string` | — | 純文字內容 |
| `content` | `Node` | — | 豐富內容；會取代 `message` |
| `type` | `'info' \| 'success' \| 'warning' \| 'danger' \| ''` | `''` | 簡寫方法會自動設定 |
| `duration` | `number` | `4500` | 毫秒；`0` 為常駐 |
| `closable` | `boolean` | `true` | 關閉按鈕（API 預設開啟；元素本身預設關閉） |
| `placement` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | provider 的 `placement` | |
| `onClose` | `(reason: 'timeout' \| 'close-button' \| 'api') => void` | — | 卡片關閉時呼叫一次 |
| `key` | `string` | 自動 | 以仍開啟中的 key 再次開啟時，會就地更新該卡片並重新計時 |

**`GkNotificationHandle`：** `{ key: string; close(): void; update(patch): void }`。`close()` 的原因為 `'api'`；`update` 接受 `title`、`message`、`content`、`type`、`duration`、`closable`、`onClose`。卡片關閉後兩者皆為無操作。

### `gk-notification-provider` Props

| Prop | 型別 | 預設值 |
|------|------|--------|
| `placement` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` |
| `limit` | `number` | `0` |

`placement` 是未指定位置時的預設值。`limit` 限制**每個位置**同時顯示的卡片數；超過時會關閉最舊的一張（原因 `'api'`）。`0` 表示不限制。

### `gk-notification-provider` Slots

| 名稱 | 說明 |
|------|------|
| default | 應用／頁面內容 |

### `gk-notification-provider` Methods

| 方法 | 說明 |
|------|------|
| `open(options)` | 與 `gkNotification.open` 相同，作用於此 provider |
| `close(key)` | 依 key 關閉單一通知 |
| `closeAll()` | 關閉此 provider 的所有通知 |

### `gk-notification` Props

此元素即 provider 所渲染的卡片，也可直接使用。

| Prop | 型別 | 預設值 |
|------|------|--------|
| `title` | `string` | `''` |
| `message` | `string` | `''` |
| `type` | `'info' \| 'success' \| 'warning' \| 'danger' \| ''` | `''` |
| `duration` | `number` | `4500` |
| `closable` | `boolean` | `false` |

`duration` 會以 `Number()` 轉換，因此屬性與 Vue 傳入的字串值皆可使用。`0` 會停用自動關閉。

### `gk-notification` Slots

| 名稱 | 說明 |
|------|------|
| default | 豐富內容；會取代 `message` |

### `gk-notification` Methods

| 方法 | 說明 |
|------|------|
| `close(reason?)` | 觸發 `close`（預設原因 `'api'`）、播放離場動畫並移除元素 |
| `restartTimer()` | 重新開始自動關閉倒數 |

### `gk-notification` Events

| 名稱 | Detail | 說明 |
|------|--------|------|
| `close` | `{ reason: 'timeout' \| 'close-button' \| 'api' }` | 開始關閉時觸發一次；會冒泡、`composed: true`、不可取消。之後元素會自行移除 |

### CSS Parts（`gk-notification`）

| Part | 說明 |
|------|------|
| `base` | 卡片表面 |
| `icon` | 類型圖示 |
| `body` | 標題與內容的容器 |
| `title` | 標題 |
| `content` | 訊息／slot 容器 |
| `close` | 關閉按鈕 |

### CSS 自訂屬性

| 屬性 | 說明 |
|------|------|
| `--gk-notification-width` | 卡片寬度（預設 `360px`） |
| `--gk-notification-accent` | 色條與圖示的強調色 |

### 無障礙

- `info`、`success` 與一般通知使用 `role="status"` 與 `aria-live="polite"`；`warning` 與 `danger` 使用 `role="alert"` 與 `aria-live="assertive"`。
- 滑鼠位於卡片上或焦點在卡片內時會暫停計時，離開後繼續。使用者必須處理的訊息請使用 `duration: 0`。
- 關閉按鈕為原生 `<button>`，標籤為「Close」。
- 在 `prefers-reduced-motion: reduce` 下，進場與離場動畫會停用。
