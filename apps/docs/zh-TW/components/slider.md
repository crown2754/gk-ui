<script setup lang="ts">
import { ref } from "vue";

const basic = ref(30);
const stepValue = ref(50);
const decimalValue = ref(0.5);
const rangeLow = ref(20);
const rangeHigh = ref(70);
const marksValue = ref(37);
const marksRangeLow = ref(25);
const marksRangeHigh = ref(75);
const marks = [
  { value: 0, label: "0°C" },
  { value: 25, label: "25°C" },
  { value: 50, label: "50°C" },
  { value: 75, label: "75°C" },
  { value: 100, label: "100°C" },
];
const showValue = ref(40);
const pgValue = ref(30);
const pgLow = ref(20);
const pgHigh = ref(80);
const pgMin = ref(0);
const pgMax = ref(100);
const pgStep = ref(1);
const pgSize = ref<"sm" | "md">("md");
const pgRange = ref(false);
const pgShowValue = ref(true);
const pgDisabled = ref(false);

function onBasic(e: CustomEvent<{ value: number }>) {
  basic.value = e.detail.value;
}

function onStep(e: CustomEvent<{ value: number }>) {
  stepValue.value = e.detail.value;
}

function onDecimal(e: CustomEvent<{ value: number }>) {
  decimalValue.value = e.detail.value;
}

function onRange(e: CustomEvent<{ low: number; high: number }>) {
  rangeLow.value = e.detail.low;
  rangeHigh.value = e.detail.high;
}

function onMarks(e: CustomEvent<{ value: number }>) {
  marksValue.value = e.detail.value;
}

function onMarksRange(e: CustomEvent<{ low: number; high: number }>) {
  marksRangeLow.value = e.detail.low;
  marksRangeHigh.value = e.detail.high;
}

function onShowValue(e: CustomEvent<{ value: number }>) {
  showValue.value = e.detail.value;
}

function onPgValue(e: CustomEvent<{ value: number }>) {
  pgValue.value = e.detail.value;
}

function onPgRange(e: CustomEvent<{ low: number; high: number }>) {
  pgLow.value = e.detail.low;
  pgHigh.value = e.detail.high;
}

const codes = {
  basic: `<!-- host: const basic = ref(30); function onBasic(e: CustomEvent<{ value: number }>) { basic.value = e.detail.value } -->
<gk-slider
  aria-label="音量"
  :value="basic"
  @input="onBasic"
></gk-slider>
<p>值：{{ basic }}</p>`,
  step: `<!-- host: const stepValue = ref(50); const decimalValue = ref(0.5); ... -->
<gk-slider aria-label="步進 10" :step="10" :value="stepValue" @input="onStep"></gk-slider>
<!-- 小數步進：不會出現浮點誤差（0.1 + 0.2 為 0.3） -->
<gk-slider
  aria-label="不透明度"
  :min="0"
  :max="1"
  :step="0.1"
  show-value
  :value="decimalValue"
  @input="onDecimal"
></gk-slider>`,
  range: `<!-- host: const rangeLow = ref(20); const rangeHigh = ref(70); function onRange(e: CustomEvent<{ low: number; high: number }>) { rangeLow.value = e.detail.low; rangeHigh.value = e.detail.high } -->
<gk-slider
  range
  low-label="最低價格"
  high-label="最高價格"
  :low="rangeLow"
  :high="rangeHigh"
  @input="onRange"
></gk-slider>
<p>{{ rangeLow }} – {{ rangeHigh }}</p>`,
  marks: `<!-- host: const marks = [{ value: 0, label: "0°C" }, { value: 25, label: "25°C" }, ...] -->
<!-- Vue 中請以 .prop 綁定陣列 -->
<gk-slider
  aria-label="溫度"
  :step="5"
  :marks.prop="marks"
  :value="marksValue"
  @input="onMarks"
></gk-slider>
<!-- 原生 HTML 可使用 JSON 屬性 -->
<gk-slider
  range
  marks='[{"value":0,"label":"低"},{"value":50,"label":"中"},{"value":100,"label":"高"}]'
></gk-slider>`,
  showValue: `<!-- host: const showValue = ref(40); function onShowValue(e: CustomEvent<{ value: number }>) { showValue.value = e.detail.value } -->
<gk-slider
  aria-label="亮度"
  show-value
  :value="showValue"
  @input="onShowValue"
></gk-slider>`,
  disabled: `<gk-slider aria-label="停用" disabled :value="40"></gk-slider>
<gk-slider range disabled :low="20" :high="60"></gk-slider>`,
  size: `<gk-slider size="sm" aria-label="小" :value="30"></gk-slider>
<gk-slider size="md" aria-label="中" :value="60"></gk-slider>`,
};
</script>

# Slider 滑桿

Slider 讓使用者沿著軌道拖曳滑塊來選取單一數值或一段範圍。支援鍵盤操作、含小數步進的步進吸附、帶標籤的刻度標記，以及可選的浮動數值標籤。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    監聽 <code>input</code>（拖曳時持續觸發）或 <code>change</code>（變更確定時觸發），並讀取 <code>e.detail.value</code>。元件在互動時也會自行更新 <code>value</code>。請以 <code>aria-label</code> 提供無障礙名稱。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-slider aria-label="音量" :value="basic" @input="onBasic"></gk-slider>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">值：{{ basic }}</p>
  </div>
</DemoCard>

<DemoCard title="步進" :code="codes.step">
  <template #description>
    數值會吸附到 <code>min + n × step</code>。小數步進（例如 <code>0.1</code>）會經過四捨五入處理，不會出現 <code>0.30000000000000004</code> 這類浮點誤差。
  </template>
  <div style="display:grid;gap:2rem;width:100%;max-width:24rem;padding-top:1.5rem">
    <gk-slider aria-label="步進 10" :step="10" :value="stepValue" @input="onStep"></gk-slider>
    <gk-slider
      aria-label="不透明度"
      :min="0"
      :max="1"
      :step="0.1"
      show-value
      :value="decimalValue"
      @input="onDecimal"
    ></gk-slider>
  </div>
</DemoCard>

<DemoCard title="範圍" :code="codes.range">
  <template #description>
    加上 <code>range</code> 會顯示兩個滑塊，由 <code>low</code> 與 <code>high</code> 控制。兩個滑塊不會交錯，點擊軌道時會移動較近的滑塊。事件的 <code>detail</code> 帶有 <code>e.detail.low</code> 與 <code>e.detail.high</code>。可用 <code>low-label</code> / <code>high-label</code> 為滑塊命名。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%;max-width:24rem">
    <gk-slider
      range
      low-label="最低價格"
      high-label="最高價格"
      :low="rangeLow"
      :high="rangeHigh"
      @input="onRange"
    ></gk-slider>
    <p style="margin:0;font-size:0.875rem;opacity:0.8">{{ rangeLow }} – {{ rangeHigh }}</p>
  </div>
</DemoCard>

<DemoCard title="刻度標記" :code="codes.marks">
  <template #description>
    <code>marks</code> 會在軌道下方顯示刻度與標籤，每個標記為 <code>{ value, label? }</code>。在 Vue 中請以 <code>:marks.prop</code> 將陣列綁定為屬性；原生 HTML 則可傳入 JSON 屬性。
  </template>
  <div style="display:grid;gap:1.5rem;width:100%;max-width:28rem;padding:0 0.5rem">
    <gk-slider
      aria-label="溫度"
      :step="5"
      :marks.prop="marks"
      :value="marksValue"
      @input="onMarks"
    ></gk-slider>
    <gk-slider
      range
      :marks.prop="marks"
      :low="marksRangeLow"
      :high="marksRangeHigh"
      @input="onMarksRange"
    ></gk-slider>
  </div>
</DemoCard>

<DemoCard title="顯示數值" :code="codes.showValue">
  <template #description>
    <code>show-value</code> 會在滑塊被懸停、聚焦或拖曳時，於其上方浮出數值標籤。
  </template>
  <div style="width:100%;max-width:24rem;padding-top:1.75rem">
    <gk-slider aria-label="亮度" show-value :value="showValue" @input="onShowValue"></gk-slider>
  </div>
</DemoCard>

<DemoCard title="停用" :code="codes.disabled">
  <template #description>
    <code>disabled</code> 會讓滑桿變淡，並阻擋指標與鍵盤輸入。
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:24rem">
    <gk-slider aria-label="停用" disabled :value="40"></gk-slider>
    <gk-slider range disabled :low="20" :high="60"></gk-slider>
  </div>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    提供兩種尺寸：<code>sm</code> 與 <code>md</code>（預設）。
  </template>
  <div style="display:grid;gap:1rem;width:100%;max-width:24rem">
    <gk-slider size="sm" aria-label="小" :value="30"></gk-slider>
    <gk-slider size="md" aria-label="中" :value="60"></gk-slider>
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
        <select v-model="pgSize" style="min-width:6rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
        </select>
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        min
        <input v-model.number="pgMin" type="number" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        max
        <input v-model.number="pgMax" type="number" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        step
        <input v-model.number="pgStep" type="number" min="0.01" step="0.1" style="width:5rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)" />
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgRange" type="checkbox" /> range
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgShowValue" type="checkbox" /> show-value
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgDisabled" type="checkbox" /> disabled
      </label>
    </div>
    <div style="display:grid;gap:0.75rem;max-width:28rem;padding-top:1.75rem">
      <gk-slider
        aria-label="互動場"
        :value="pgValue"
        :low="pgLow"
        :high="pgHigh"
        :min="pgMin"
        :max="pgMax"
        :step="pgStep > 0 ? pgStep : 1"
        :size="pgSize"
        :range="pgRange"
        :show-value="pgShowValue"
        :disabled="pgDisabled"
        @input="pgRange ? onPgRange($event) : onPgValue($event)"
      ></gk-slider>
      <p style="margin:0;font-size:0.875rem;opacity:0.8">
        <template v-if="pgRange">Low：{{ pgLow }}，High：{{ pgHigh }}</template>
        <template v-else>值：{{ pgValue }}</template>
      </p>
    </div>
  </div>
</DemoCard>

## API

### Slider Props

| Prop | 型別 | 預設值 |
|------|------|--------|
| `value` | `number` | `0` |
| `min` | `number` | `0` |
| `max` | `number` | `100` |
| `step` | `number` | `1` |
| `disabled` | `boolean` | `false` |
| `range` | `boolean` | `false` |
| `low` | `number` | `0` |
| `high` | `number` | `100` |
| `show-value`（`showValue`） | `boolean` | `false` |
| `marks` | `{ value: number; label?: string }[]`（屬性，或 JSON 屬性字串） | `[]` |
| `size` | `'sm' \| 'md'`（會反映到屬性） | `'md'` |
| `low-label`（`lowLabel`） | `string` | `'Minimum'` |
| `high-label`（`highLabel`） | `string` | `'Maximum'` |

數值型 props 接受數字字串（Vue 與 HTML 屬性傳入的是字串），並以 `Number()` 轉換。數值會被限制在 `min`…`max` 之間，並吸附到 `min + n × step`。`low` 與 `high` 僅在 `range` 模式使用；渲染時會依 `min` / `max` 解析，因此低於 `min` 的 `low` 或高於 `max` 的 `high` 會被修正，且 `low` 永遠不會大於 `high`。元件在使用者互動時會自行更新 `value` / `low` / `high`，因此可非受控使用；若要與外部狀態同步，請從 `input` / `change` 事件重新綁定。

單一滑塊模式下，主元素上的 `aria-label` 會用來命名滑塊；`range` 模式下則由 `low-label` 與 `high-label` 命名兩個滑塊。`show-value` 是正向開啟的布林屬性，因此在任何框架中都可直接以屬性使用。

純函式 `snapToStep(value, min, max, step)` 也一併匯出，可自行重複使用；它會限制範圍並吸附步進，且不會產生浮點誤差。

### Slider Slots

此元件沒有 slot。

### Slider Events

| 名稱 | 說明 |
|------|------|
| `input` | 數值正在改變：拖曳時持續觸發，每次按鍵步進也會觸發；bubbles；`composed: true`；`detail: { value: number }`，`range` 模式為 `{ low: number; high: number }` |
| `change` | 變更已確定：放開指標（含點擊軌道）或按下按鍵，且僅在數值與先前不同時觸發；bubbles；`composed: true`；`detail` 與 `input` 相同 |

### CSS Parts

| Part | 說明 |
|------|------|
| `base` | 最外層容器 |
| `track` | 可互動的軌道區域（指標事件目標） |
| `rail` | 背景軌道 |
| `fill` | 已填滿的部分（`--gk-color-brand`） |
| `tick` | 刻度標記 |
| `thumb` | 可拖曳的滑塊（`role="slider"`）；單一模式一個，`range` 模式兩個 |
| `value` | 浮動數值標籤（`show-value` 時） |
| `marks` | 放置刻度標籤的列 |
| `mark-label` | 單一刻度標籤 |

### 鍵盤

按鍵作用於目前聚焦的滑塊。

| 按鍵 | 動作 |
|------|------|
| <kbd>→</kbd> / <kbd>↑</kbd> | 增加 `step` |
| <kbd>←</kbd> / <kbd>↓</kbd> | 減少 `step` |
| <kbd>PageUp</kbd> | 增加 10 個步進 |
| <kbd>PageDown</kbd> | 減少 10 個步進 |
| <kbd>Home</kbd> | 跳到 `min`（範圍滑塊會停在另一個滑塊處） |
| <kbd>End</kbd> | 跳到 `max`（範圍滑塊會停在另一個滑塊處） |

### 無障礙

- 每個滑塊都有 `role="slider"`、`tabindex="0"`（停用時為 `-1`）、`aria-orientation="horizontal"`、`aria-valuemin`、`aria-valuemax`、`aria-valuenow`、`aria-valuetext` 與 `aria-disabled`。
- `range` 模式下，低值滑塊的 `aria-valuemax` 為高值，高值滑塊的 `aria-valuemin` 為低值，讓輔助技術得知實際可移動的範圍。
- 當目前數值剛好有對應刻度標記且含標籤時，`aria-valuetext` 會使用該標籤，否則使用數字。
- 沒有可見標籤時，請提供 `aria-label`（單一）或 `low-label` / `high-label`（範圍）。
- 浮動數值標籤為 `aria-hidden`；數值已透過 `aria-valuenow` / `aria-valuetext` 對外提供。
- 對主元素呼叫 `focus()` 會聚焦到第一個滑塊。
