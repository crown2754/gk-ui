<script setup lang="ts">
const codes = {
  basic: `<gk-affix>
  <gk-button variant="primary">固釘按鈕</gk-button>
</gk-affix>`,
  offset: `<gk-affix offset-top="64">
  <gk-button>距離頂部 64</gk-button>
</gk-affix>`,
};
</script>

# Affix 固釘

頁面捲動超過元件時，Affix 會把內容固定住。若頂部有固定列，可用 `offset-top` 留出空間。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <template #description>
    捲動頁面。按鈕碰到視窗頂部時會固定。
  </template>
  <div style="height:8rem"></div>
  <gk-affix>
    <gk-button variant="primary">固釘按鈕</gk-button>
  </gk-affix>
  <div style="height:120vh"></div>
</DemoCard>

<DemoCard title="偏移" :code="codes.offset">
  <gk-affix offset-top="64">
    <gk-button>距離頂部 64</gk-button>
  </gk-affix>
  <div style="height:80vh"></div>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `offset-top` | `number` | `0` |
| `affixed` | `boolean` | `false` |

`offset-top` 會以 `Number()` 轉換。內容固定時會反映 `affixed`。

### Events

| Name | Description |
|------|-------------|
| `change` | 固定狀態變更；bubbles；`composed: true`；`detail: { affixed: boolean }` |
