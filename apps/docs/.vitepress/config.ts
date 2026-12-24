import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";

const root = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "../../..");

const sharedVite = {
  resolve: {
    alias: {
      "@gk-ui/core": path.join(root, "packages/core/src/index.ts"),
      "@gk-ui/tokens/tokens.css": path.join(root, "packages/tokens/tokens.css"),
    },
  },
  optimizeDeps: {
    exclude: ["@gk-ui/core"],
  },
  server: {
    port: 5193,
    strictPort: true,
    fs: { allow: ["../.."] },
  },
};

export default defineConfig({
  title: "gk-ui",
  description: "Brand-forward Web Components for Vue and Alpine",
  base: "/gk-ui/",
  lastUpdated: true,
  locales: {
    root: {
      label: "English",
      lang: "en",
      description: "Brand-forward Web Components for Vue and Alpine",
      themeConfig: {
        nav: [
          { text: "Guide", link: "/guide/getting-started" },
          { text: "Components", link: "/components/alert" },
        ],
        sidebar: [
          {
            text: "Guide",
            items: [
              { text: "Alpine", link: "/guide/alpine" },
              { text: "Getting started", link: "/guide/getting-started" },
              { text: "Tokens", link: "/guide/tokens" },
              { text: "Vue", link: "/guide/vue" },
            ],
          },
          {
            text: "General",
            items: [
              { text: "Button", link: "/components/button" },
              { text: "Typography", link: "/components/typography" },
              { text: "Divider", link: "/components/divider" },
            ],
          },
          {
            text: "Layout",
            items: [
              { text: "Space", link: "/components/space" },
              { text: "Grid", link: "/components/grid" },
              { text: "Layout", link: "/components/layout" },
              { text: "Affix", link: "/components/affix" },
            ],
          },
          {
            text: "Data Entry",
            items: [
              { text: "Date Picker", link: "/components/date-picker" },
              { text: "Time Picker", link: "/components/time-picker" },
              { text: "Color Picker", link: "/components/color-picker" },
              { text: "AutoComplete", link: "/components/auto-complete" },
              { text: "Input", link: "/components/input" },
              { text: "Switch", link: "/components/switch" },
              { text: "Checkbox", link: "/components/checkbox" },
              { text: "Radio", link: "/components/radio" },
              { text: "Select", link: "/components/select" },
              { text: "Textarea", link: "/components/textarea" },
              { text: "InputNumber", link: "/components/input-number" },
              { text: "Slider", link: "/components/slider" },
              { text: "Rate", link: "/components/rate" },
              { text: "Cascader", link: "/components/cascader" },
              { text: "Upload", link: "/components/upload" },
              { text: "TreeSelect", link: "/components/tree-select" },
              { text: "Transfer", link: "/components/transfer" },
              { text: "Form", link: "/components/form" },
              { text: "Dropdown", link: "/components/dropdown" },
            ],
          },
          {
            text: "Data Display",
            items: [
              { text: "Avatar", link: "/components/avatar" },
              { text: "Calendar", link: "/components/calendar" },
              { text: "Image", link: "/components/image" },
              { text: "Card", link: "/components/card" },
              { text: "Tag", link: "/components/tag" },
              { text: "Badge", link: "/components/badge" },
              { text: "Empty", link: "/components/empty" },
              { text: "Skeleton", link: "/components/skeleton" },
              { text: "Collapse", link: "/components/collapse" },
              { text: "Table", link: "/components/table" },
              { text: "Descriptions", link: "/components/descriptions" },
              { text: "Timeline", link: "/components/timeline" },
              { text: "Tree", link: "/components/tree" },
              { text: "Progress", link: "/components/progress" },
            ],
          },
          {
            text: "Navigation",
            items: [
              { text: "Breadcrumb", link: "/components/breadcrumb" },
              { text: "Steps", link: "/components/steps" },
              { text: "Tabs", link: "/components/tabs" },
              { text: "Pagination", link: "/components/pagination" },
              { text: "Menu", link: "/components/menu" },
              { text: "Back Top", link: "/components/back-top" },
            ],
          },
          {
            text: "Feedback",
            items: [
              { text: "Alert", link: "/components/alert" },
              { text: "Message", link: "/components/message" },
              { text: "Notification", link: "/components/notification" },
              { text: "Spin", link: "/components/spin" },
              { text: "Result", link: "/components/result" },
              { text: "Modal", link: "/components/modal" },
              { text: "Tooltip", link: "/components/tooltip" },
              { text: "Popover", link: "/components/popover" },
              { text: "Popconfirm", link: "/components/popconfirm" },
              { text: "Drawer", link: "/components/drawer" },
            ],
          },
        ],
        outline: { label: "On this page" },
        docFooter: { prev: "Previous page", next: "Next page" },
        returnToTopLabel: "Return to top",
        sidebarMenuLabel: "Menu",
        darkModeSwitchLabel: "Appearance",
        lightModeSwitchTitle: "Switch to light theme",
        darkModeSwitchTitle: "Switch to dark theme",
        langMenuLabel: "Change language",
      },
    },
    "zh-TW": {
      label: "繁體中文",
      lang: "zh-TW",
      link: "/zh-TW/",
      description: "面向品牌的 Web Components，同時支援 Vue 與 Alpine",
      themeConfig: {
        nav: [
          { text: "指南", link: "/zh-TW/guide/getting-started" },
          { text: "元件", link: "/zh-TW/components/alert" },
        ],
        sidebar: [
          {
            text: "指南",
            items: [
              { text: "Alpine", link: "/zh-TW/guide/alpine" },
              { text: "快速開始", link: "/zh-TW/guide/getting-started" },
              { text: "設計權杖", link: "/zh-TW/guide/tokens" },
              { text: "Vue", link: "/zh-TW/guide/vue" },
            ],
          },
          {
            text: "通用",
            items: [
              { text: "Button 按鈕", link: "/zh-TW/components/button" },
              { text: "Typography 文字", link: "/zh-TW/components/typography" },
              { text: "Divider 分隔線", link: "/zh-TW/components/divider" },
            ],
          },
          {
            text: "版面",
            items: [
              { text: "Space 間距", link: "/zh-TW/components/space" },
              { text: "Grid 柵格", link: "/zh-TW/components/grid" },
              { text: "Layout 佈局", link: "/zh-TW/components/layout" },
              { text: "Affix 固釘", link: "/zh-TW/components/affix" },
            ],
          },
          {
            text: "資料輸入",
            items: [
              { text: "Date Picker 日期選擇", link: "/zh-TW/components/date-picker" },
              { text: "Time Picker 時間選擇", link: "/zh-TW/components/time-picker" },
              { text: "Color Picker 顏色選擇", link: "/zh-TW/components/color-picker" },
              { text: "AutoComplete 自動完成", link: "/zh-TW/components/auto-complete" },
              { text: "Input 輸入", link: "/zh-TW/components/input" },
              { text: "Switch 開關", link: "/zh-TW/components/switch" },
              { text: "Checkbox 核取方塊", link: "/zh-TW/components/checkbox" },
              { text: "Radio 單選", link: "/zh-TW/components/radio" },
              { text: "Select 選擇器", link: "/zh-TW/components/select" },
              { text: "Textarea 多行輸入", link: "/zh-TW/components/textarea" },
              { text: "InputNumber 數字輸入", link: "/zh-TW/components/input-number" },
              { text: "Slider 滑桿", link: "/zh-TW/components/slider" },
              { text: "Rate 評分", link: "/zh-TW/components/rate" },
              { text: "Cascader 級聯選擇", link: "/zh-TW/components/cascader" },
              { text: "Upload 上傳", link: "/zh-TW/components/upload" },
              { text: "TreeSelect 樹選擇", link: "/zh-TW/components/tree-select" },
              { text: "Transfer 穿梭框", link: "/zh-TW/components/transfer" },
              { text: "Form 表單", link: "/zh-TW/components/form" },
              { text: "Dropdown 下拉選單", link: "/zh-TW/components/dropdown" },
            ],
          },
          {
            text: "資料展示",
            items: [
              { text: "Avatar 頭像", link: "/zh-TW/components/avatar" },
              { text: "Calendar 日曆", link: "/zh-TW/components/calendar" },
              { text: "Image 圖片", link: "/zh-TW/components/image" },
              { text: "Card 卡片", link: "/zh-TW/components/card" },
              { text: "Tag 標籤", link: "/zh-TW/components/tag" },
              { text: "Badge 徽章", link: "/zh-TW/components/badge" },
              { text: "Empty 空狀態", link: "/zh-TW/components/empty" },
              { text: "Skeleton 骨架屏", link: "/zh-TW/components/skeleton" },
              { text: "Collapse 摺疊面板", link: "/zh-TW/components/collapse" },
              { text: "Table 表格", link: "/zh-TW/components/table" },
              { text: "Descriptions 描述列表", link: "/zh-TW/components/descriptions" },
              { text: "Timeline 時間軸", link: "/zh-TW/components/timeline" },
              { text: "Tree 樹狀", link: "/zh-TW/components/tree" },
              { text: "Progress 進度條", link: "/zh-TW/components/progress" },
            ],
          },
          {
            text: "導覽",
            items: [
              { text: "Breadcrumb 麵包屑", link: "/zh-TW/components/breadcrumb" },
              { text: "Steps 步驟條", link: "/zh-TW/components/steps" },
              { text: "Tabs 分頁", link: "/zh-TW/components/tabs" },
              { text: "Pagination 分頁器", link: "/zh-TW/components/pagination" },
              { text: "Menu 選單", link: "/zh-TW/components/menu" },
              { text: "Back Top 回到頂部", link: "/zh-TW/components/back-top" },
            ],
          },
          {
            text: "回饋",
            items: [
              { text: "Alert 警示", link: "/zh-TW/components/alert" },
              { text: "Message 訊息", link: "/zh-TW/components/message" },
              { text: "Notification 通知", link: "/zh-TW/components/notification" },
              { text: "Spin 載入", link: "/zh-TW/components/spin" },
              { text: "Result 結果", link: "/zh-TW/components/result" },
              { text: "Modal 對話框", link: "/zh-TW/components/modal" },
              { text: "Tooltip 提示", link: "/zh-TW/components/tooltip" },
              { text: "Popover 彈出框", link: "/zh-TW/components/popover" },
              { text: "Popconfirm 確認浮層", link: "/zh-TW/components/popconfirm" },
              { text: "Drawer 抽屜", link: "/zh-TW/components/drawer" },
            ],
          },
        ],
        outline: { label: "本頁目錄" },
        docFooter: { prev: "上一頁", next: "下一頁" },
        returnToTopLabel: "回到頂部",
        sidebarMenuLabel: "選單",
        darkModeSwitchLabel: "外觀",
        lightModeSwitchTitle: "切換為淺色模式",
        darkModeSwitchTitle: "切換為深色模式",
        langMenuLabel: "切換語言",
      },
    },
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith("gk-"),
      },
    },
  },
  vite: sharedVite,
});
