<script setup lang="ts">
const codes = {
  basic: `<gk-back-top></gk-back-top>`,
  custom: `<gk-back-top visibility-height="200" right="24" bottom="32"></gk-back-top>`,
};
</script>

# Back Top 回到頂部

頁面捲動超過 `visibility-height`（預設 `400`）後顯示。點擊會平滑捲回頂部。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <template #description>
    向下捲動此頁。超過 400px 後，右下角會出現按鈕。
  </template>
  <p>向下捲動以顯示回到頂部。</p>
  <div style="height:120vh"></div>
  <gk-back-top></gk-back-top>
</DemoCard>

<DemoCard title="自訂位置" :code="codes.custom">
  <p>實際控制項見上方基本範例。這裡只示範自訂位置。</p>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `visibility-height` | `number` | `400` |
| `right` | `number` | `40` |
| `bottom` | `number` | `40` |
| `visible` | `boolean` | `false` |

數字屬性會以 `Number()` 轉換。

### Events

| Name | Description |
|------|-------------|
| `click` | 捲回頂部後觸發；bubbles；`composed: true` |
