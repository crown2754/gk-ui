<script setup lang="ts">
const codes = {
  basic: `<gk-back-top></gk-back-top>`,
  custom: `<gk-back-top visibility-height="200" right="24" bottom="32"></gk-back-top>`,
};
</script>

# Back Top

Back Top appears after the page scrolls past `visibility-height` (default `400`). Clicking it smooth-scrolls to the top.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Scroll down this page. The button appears at the bottom-right after 400px.
  </template>
  <p>Scroll down to reveal Back Top.</p>
  <div style="height:120vh"></div>
  <gk-back-top></gk-back-top>
</DemoCard>

<DemoCard title="Custom offsets" :code="codes.custom">
  <p>The live control is the Basic demo above. This example only shows custom offsets.</p>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `visibility-height` | `number` | `400` |
| `right` | `number` | `40` |
| `bottom` | `number` | `40` |
| `visible` | `boolean` | `false` |

Numeric props are coerced with `Number()`.

### Events

| Name | Description |
|------|-------------|
| `click` | Fired after the control scrolls to the top; bubbles; `composed: true` |
