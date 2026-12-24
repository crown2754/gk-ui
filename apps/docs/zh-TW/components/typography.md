<script setup lang="ts">
const codes = {
  title: `<gk-title>標題 1</gk-title>
<gk-title level="2">標題 2</gk-title>
<gk-title level="3">標題 3</gk-title>`,
  text: `<gk-text>預設文字</gk-text>
<gk-text type="secondary">次要</gk-text>
<gk-text type="success">成功</gk-text>
<gk-text type="warning">警告</gk-text>
<gk-text type="error">錯誤</gk-text>`,
  decorate: `<gk-text strong>粗體</gk-text>
<gk-text italic>斜體</gk-text>
<gk-text underline>底線</gk-text>
<gk-text delete>刪除線</gk-text>
<gk-text code>code</gk-text>`,
  ellipsis: `<gk-text ellipsis style="max-width:12rem">這段文字夠長，會超出可用寬度。</gk-text>`,
  paragraph: `<gk-p>段落使用內文級距，並維持舒適行高。</gk-p>
<gk-p>第二段維持相同節奏。</gk-p>`,
};
</script>

# Typography 文字

Typography 涵蓋標題、內文與段落。需要套件字級時，用 `gk-title`、`gk-text`、`gk-p`。

## 範例

<DemoCard title="標題" :code="codes.title">
  <div style="display:grid;gap:0.5rem">
    <gk-title>標題 1</gk-title>
    <gk-title level="2">標題 2</gk-title>
    <gk-title level="3">標題 3</gk-title>
  </div>
</DemoCard>

<DemoCard title="文字類型" :code="codes.text">
  <div style="display:grid;gap:0.35rem">
    <gk-text>預設文字</gk-text>
    <gk-text type="secondary">次要</gk-text>
    <gk-text type="success">成功</gk-text>
    <gk-text type="warning">警告</gk-text>
    <gk-text type="error">錯誤</gk-text>
  </div>
</DemoCard>

<DemoCard title="裝飾" :code="codes.decorate">
  <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
    <gk-text strong>粗體</gk-text>
    <gk-text italic>斜體</gk-text>
    <gk-text underline>底線</gk-text>
    <gk-text delete>刪除線</gk-text>
    <gk-text code>code</gk-text>
  </div>
</DemoCard>

<DemoCard title="省略" :code="codes.ellipsis">
  <gk-text ellipsis style="max-width:12rem">這段文字夠長，會超出可用寬度。</gk-text>
</DemoCard>

<DemoCard title="段落" :code="codes.paragraph">
  <gk-p>段落使用內文級距，並維持舒適行高。</gk-p>
  <gk-p>第二段維持相同節奏。</gk-p>
</DemoCard>

## API

### Title Props

| Prop | Type | Default |
|------|------|---------|
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` |

`level` 會以 `Number()` 轉換，並限制在 1–6。

### Text Props

| Prop | Type | Default |
|------|------|---------|
| `type` | `'default' \| 'secondary' \| 'success' \| 'warning' \| 'error'` | `'default'` |
| `strong` | `boolean` | `false` |
| `italic` | `boolean` | `false` |
| `underline` | `boolean` | `false` |
| `delete` | `boolean` | `false` |
| `code` | `boolean` | `false` |
| `ellipsis` | `boolean` | `false` |

在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.ellipsis="false"`。
