<script setup lang="ts">
import { ref } from "vue";

const collapsed = ref(false);

const codes = {
  basic: `<gk-layout>
  <gk-layout-header>頁首</gk-layout-header>
  <gk-layout-content>內容</gk-layout-content>
  <gk-layout-footer>頁尾</gk-layout-footer>
</gk-layout>`,
  sider: `<gk-layout>
  <gk-layout-header>頁首</gk-layout-header>
  <gk-layout>
    <gk-layout-sider>側欄</gk-layout-sider>
    <gk-layout-content>內容</gk-layout-content>
  </gk-layout>
  <gk-layout-footer>頁尾</gk-layout-footer>
</gk-layout>`,
  collapse: `<!-- host: const collapsed = ref(false) -->
<gk-button @click="collapsed = !collapsed">切換側欄</gk-button>
<gk-layout>
  <gk-layout-sider .collapsed="collapsed">側欄</gk-layout-sider>
  <gk-layout-content>內容</gk-layout-content>
</gk-layout>`,
};
</script>

# Layout 佈局

Layout 用來組頁面骨架：頁首、側欄、內容與頁尾。若直接包含 `gk-layout-sider`，會改為橫向排列。

## 範例

<DemoCard title="基本" :code="codes.basic">
  <gk-layout style="width:100%;min-height:12rem;border:1px solid var(--gk-color-border, #e0e0e6);border-radius:8px;overflow:hidden">
    <gk-layout-header>頁首</gk-layout-header>
    <gk-layout-content>內容</gk-layout-content>
    <gk-layout-footer>頁尾</gk-layout-footer>
  </gk-layout>
</DemoCard>

<DemoCard title="側欄" :code="codes.sider">
  <gk-layout style="width:100%;min-height:14rem;border:1px solid var(--gk-color-border, #e0e0e6);border-radius:8px;overflow:hidden">
    <gk-layout-header>頁首</gk-layout-header>
    <gk-layout>
      <gk-layout-sider>側欄</gk-layout-sider>
      <gk-layout-content>內容</gk-layout-content>
    </gk-layout>
    <gk-layout-footer>頁尾</gk-layout-footer>
  </gk-layout>
</DemoCard>

<DemoCard title="可收合側欄" :code="codes.collapse">
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-button @click="collapsed = !collapsed">切換側欄</gk-button>
    <gk-layout style="width:100%;min-height:10rem;border:1px solid var(--gk-color-border, #e0e0e6);border-radius:8px;overflow:hidden">
      <gk-layout-sider .collapsed="collapsed">{{ collapsed ? "·" : "側欄" }}</gk-layout-sider>
      <gk-layout-content>內容</gk-layout-content>
    </gk-layout>
  </div>
</DemoCard>

## API

### Layout

`gk-layout` 是 flex 容器。直接子節點若有 `gk-layout-sider`，會設定 `has-sider`。

### Sider Props

| Prop | Type | Default |
|------|------|---------|
| `width` | `number` | `272` |
| `collapsed-width` | `number` | `48` |
| `collapsed` | `boolean` | `false` |

數字尺寸會以 `Number()` 轉換。在 Vue 中，布林 false 請用 camelCase 屬性綁定，例如 `.collapsed="false"`。
