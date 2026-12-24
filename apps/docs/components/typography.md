<script setup lang="ts">
const codes = {
  title: `<gk-title>Heading 1</gk-title>
<gk-title level="2">Heading 2</gk-title>
<gk-title level="3">Heading 3</gk-title>`,
  text: `<gk-text>Default text</gk-text>
<gk-text type="secondary">Secondary</gk-text>
<gk-text type="success">Success</gk-text>
<gk-text type="warning">Warning</gk-text>
<gk-text type="error">Error</gk-text>`,
  decorate: `<gk-text strong>Strong</gk-text>
<gk-text italic>Italic</gk-text>
<gk-text underline>Underline</gk-text>
<gk-text delete>Deleted</gk-text>
<gk-text code>code</gk-text>`,
  ellipsis: `<gk-text ellipsis style="max-width:12rem">This sentence is long enough to overflow the available width.</gk-text>`,
  paragraph: `<gk-p>Paragraphs use the body type scale and keep a comfortable line height.</gk-p>
<gk-p>A second paragraph keeps the same rhythm.</gk-p>`,
};
</script>

# Typography

Typography covers headings, body text, and paragraphs. Use `gk-title`, `gk-text`, and `gk-p` instead of unstyled native tags when you want the library type scale.

## Demos

<DemoCard title="Titles" :code="codes.title">
  <div style="display:grid;gap:0.5rem">
    <gk-title>Heading 1</gk-title>
    <gk-title level="2">Heading 2</gk-title>
    <gk-title level="3">Heading 3</gk-title>
  </div>
</DemoCard>

<DemoCard title="Text types" :code="codes.text">
  <div style="display:grid;gap:0.35rem">
    <gk-text>Default text</gk-text>
    <gk-text type="secondary">Secondary</gk-text>
    <gk-text type="success">Success</gk-text>
    <gk-text type="warning">Warning</gk-text>
    <gk-text type="error">Error</gk-text>
  </div>
</DemoCard>

<DemoCard title="Decorations" :code="codes.decorate">
  <div style="display:flex;flex-wrap:wrap;gap:0.75rem">
    <gk-text strong>Strong</gk-text>
    <gk-text italic>Italic</gk-text>
    <gk-text underline>Underline</gk-text>
    <gk-text delete>Deleted</gk-text>
    <gk-text code>code</gk-text>
  </div>
</DemoCard>

<DemoCard title="Ellipsis" :code="codes.ellipsis">
  <gk-text ellipsis style="max-width:12rem">This sentence is long enough to overflow the available width.</gk-text>
</DemoCard>

<DemoCard title="Paragraph" :code="codes.paragraph">
  <gk-p>Paragraphs use the body type scale and keep a comfortable line height.</gk-p>
  <gk-p>A second paragraph keeps the same rhythm.</gk-p>
</DemoCard>

## API

### Title Props

| Prop | Type | Default |
|------|------|---------|
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` |

`level` is coerced with `Number()` and clamped to 1–6.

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

In Vue, set boolean false with camelCase property bindings such as `.ellipsis="false"`.
