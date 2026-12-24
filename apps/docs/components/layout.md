<script setup lang="ts">
import { ref } from "vue";

const collapsed = ref(false);

const codes = {
  basic: `<gk-layout>
  <gk-layout-header>Header</gk-layout-header>
  <gk-layout-content>Content</gk-layout-content>
  <gk-layout-footer>Footer</gk-layout-footer>
</gk-layout>`,
  sider: `<gk-layout>
  <gk-layout-header>Header</gk-layout-header>
  <gk-layout>
    <gk-layout-sider>Sider</gk-layout-sider>
    <gk-layout-content>Content</gk-layout-content>
  </gk-layout>
  <gk-layout-footer>Footer</gk-layout-footer>
</gk-layout>`,
  collapse: `<!-- host: const collapsed = ref(false) -->
<gk-button @click="collapsed = !collapsed">Toggle sider</gk-button>
<gk-layout>
  <gk-layout-sider .collapsed="collapsed">Sider</gk-layout-sider>
  <gk-layout-content>Content</gk-layout-content>
</gk-layout>`,
};
</script>

# Layout

Layout builds a page shell with header, sider, content, and footer. A layout that contains a direct `gk-layout-sider` switches to a horizontal row.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <gk-layout style="width:100%;min-height:12rem;border:1px solid var(--gk-color-border, #e0e0e6);border-radius:8px;overflow:hidden">
    <gk-layout-header>Header</gk-layout-header>
    <gk-layout-content>Content</gk-layout-content>
    <gk-layout-footer>Footer</gk-layout-footer>
  </gk-layout>
</DemoCard>

<DemoCard title="Sider" :code="codes.sider">
  <gk-layout style="width:100%;min-height:14rem;border:1px solid var(--gk-color-border, #e0e0e6);border-radius:8px;overflow:hidden">
    <gk-layout-header>Header</gk-layout-header>
    <gk-layout>
      <gk-layout-sider>Sider</gk-layout-sider>
      <gk-layout-content>Content</gk-layout-content>
    </gk-layout>
    <gk-layout-footer>Footer</gk-layout-footer>
  </gk-layout>
</DemoCard>

<DemoCard title="Collapsible sider" :code="codes.collapse">
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-button @click="collapsed = !collapsed">Toggle sider</gk-button>
    <gk-layout style="width:100%;min-height:10rem;border:1px solid var(--gk-color-border, #e0e0e6);border-radius:8px;overflow:hidden">
      <gk-layout-sider .collapsed="collapsed">{{ collapsed ? "·" : "Sider" }}</gk-layout-sider>
      <gk-layout-content>Content</gk-layout-content>
    </gk-layout>
  </div>
</DemoCard>

## API

### Layout

`gk-layout` is a flex container. Direct `gk-layout-sider` children set `has-sider`.

### Sider Props

| Prop | Type | Default |
|------|------|---------|
| `width` | `number` | `272` |
| `collapsed-width` | `number` | `48` |
| `collapsed` | `boolean` | `false` |

Numeric sizes are coerced with `Number()`. In Vue, set boolean false with camelCase property bindings such as `.collapsed="false"`.
