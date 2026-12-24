<script setup lang="ts">
const codes = {
  basic: `<gk-affix>
  <gk-button variant="primary">Affixed button</gk-button>
</gk-affix>`,
  offset: `<gk-affix offset-top="64">
  <gk-button>Offset 64</gk-button>
</gk-affix>`,
};
</script>

# Affix

Affix pins its content when the page scrolls past it. Use `offset-top` to leave room for a fixed header.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Scroll the page. The button sticks when it reaches the top of the viewport.
  </template>
  <div style="height:8rem"></div>
  <gk-affix>
    <gk-button variant="primary">Affixed button</gk-button>
  </gk-affix>
  <div style="height:120vh"></div>
</DemoCard>

<DemoCard title="Offset" :code="codes.offset">
  <gk-affix offset-top="64">
    <gk-button>Offset 64</gk-button>
  </gk-affix>
  <div style="height:80vh"></div>
</DemoCard>

## API

### Props

| Prop | Type | Default |
|------|------|---------|
| `offset-top` | `number` | `0` |
| `affixed` | `boolean` | `false` |

`offset-top` is coerced with `Number()`. `affixed` is reflected while the content is pinned.

### Events

| Name | Description |
|------|-------------|
| `change` | Affixed state changed; bubbles; `composed: true`; `detail: { affixed: boolean }` |
