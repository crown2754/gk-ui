<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from "vue";

type SortOrder = "ascend" | "descend" | "";

const sortColumns = [
  { key: "name", title: "Name", sortable: true },
  { key: "role", title: "Role" },
  { key: "age", title: "Age", align: "right", sortable: true },
];
const sortKey = ref("age");
const sortOrder = ref<SortOrder>("ascend");
const sortedRows = computed(() => {
  const list = [
    { id: 1, name: "Ada Lovelace", role: "Mathematician", age: 36 },
    { id: 2, name: "Linus Torvalds", role: "Engineer", age: 54 },
    { id: 3, name: "Grace Hopper", role: "Rear Admiral", age: 85 },
    { id: 4, name: "Margaret Hamilton", role: "Software lead", age: 88 },
  ];
  const key = sortKey.value as "name" | "age";
  if (!key || !sortOrder.value) return list;
  const dir = sortOrder.value === "ascend" ? 1 : -1;
  return [...list].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * dir);
});
function onSort(e: Event) {
  const { key, order } = (e as CustomEvent<{ key: string | null; order: SortOrder | null }>).detail;
  sortKey.value = key ?? "";
  sortOrder.value = order ?? "";
}

const selectedKeys = ref<number[]>([2]);
function onSelection(e: Event) {
  selectedKeys.value = (e as CustomEvent<{ selectedKeys: number[] }>).detail.selectedKeys;
}

const clickedName = ref("");
function onRowClick(e: Event) {
  clickedName.value = (e as CustomEvent<{ row: { name: string } }>).detail.row.name;
}

const columns = [
  { key: "name", title: "Name" },
  { key: "role", title: "Role" },
  { key: "city", title: "City" },
  { key: "age", title: "Age", align: "right", width: 90 },
];

const rows = [
  { id: 1, name: "Ada Lovelace", role: "Mathematician", city: "London", age: 36 },
  { id: 2, name: "Linus Torvalds", role: "Engineer", city: "Portland", age: 54 },
  { id: 3, name: "Grace Hopper", role: "Rear Admiral", city: "New York", age: 85 },
  { id: 4, name: "Margaret Hamilton", role: "Software lead", city: "Boston", age: 88 },
];

const longRows = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  role: i % 3 === 0 ? "Admin" : "Member",
  city: ["London", "Tokyo", "Taipei", "Berlin"][i % 4],
  age: 20 + i,
}));

const statusColumns = [
  { key: "name", title: "Name" },
  { key: "status", title: "Status" },
  { key: "actions", title: "Actions", align: "right" },
];

const statusRows = [
  { id: 1, name: "Deploy API", status: "success" },
  { id: 2, name: "Build docs", status: "warning" },
  { id: 3, name: "Run e2e", status: "danger" },
];

const nestedColumns = [
  { key: "name", title: "Project" },
  { key: "owner.name", title: "Owner" },
  { key: "owner.team", title: "Team" },
];

const nestedRows = [
  { id: 1, name: "gk-ui", owner: { name: "Ada", team: "Core" } },
  { id: 2, name: "tokens", owner: { name: "Linus", team: "Design" } },
];

const renderColumns = [
  { key: "name", title: "Name", render: (row: Record<string, unknown>) => String(row.name).toUpperCase() },
  {
    key: "status",
    title: "Status",
    render: (row: Record<string, unknown>) => {
      const tag = document.createElement("gk-tag");
      tag.setAttribute("type", String(row.status));
      tag.textContent = String(row.status);
      return tag;
    },
  },
];

const lockedRows = rows.map((r) => ({ ...r, locked: r.id === 3 }));
const canSelect = (row: Record<string, unknown>) => !row.locked;
const selectedKeys2 = ref<number[]>([3]);
function onSelection2(e: Event) {
  selectedKeys2.value = (e as CustomEvent<{ selectedKeys: number[] }>).detail.selectedKeys;
}

const resizeColumns = [
  { key: "name", title: "Name", width: 180, minWidth: 100, resizable: true },
  { key: "role", title: "Role", width: 160, minWidth: 100, resizable: true },
  { key: "city", title: "City", width: 140, minWidth: 80, resizable: true },
  { key: "age", title: "Age", align: "right", width: 90 },
];
const lastResize = ref("");
function onResize(e: Event) {
  const { key, width } = (e as CustomEvent<{ key: string; width: number }>).detail;
  lastResize.value = `${key}: ${width}px`;
}

const wideColumns = [
  { key: "name", title: "Name", width: 160, fixed: "left" },
  { key: "role", title: "Role", width: 160 },
  { key: "city", title: "City", width: 140 },
  { key: "email", title: "Email", width: 240 },
  { key: "team", title: "Team", width: 140 },
  { key: "joined", title: "Joined", width: 140 },
  { key: "age", title: "Age", width: 80, align: "right" },
  { key: "status", title: "Status", width: 110, fixed: "right" },
];
const wideRows = rows.map((r, i) => ({
  ...r,
  email: `${r.name.split(" ")[0].toLowerCase()}@example.com`,
  team: ["Core", "Design", "Docs", "Infra"][i % 4],
  joined: `20${15 + i}-0${i + 1}-1${i}`,
  status: i % 2 ? "Away" : "Active",
}));

const expandedKeys = ref<number[]>([1]);
function onExpand(e: Event) {
  expandedKeys.value = (e as CustomEvent<{ expandedKeys: number[] }>).detail.expandedKeys;
}

const loadingDemo = ref(true);
let timer: ReturnType<typeof setTimeout> | undefined;
function reload() {
  loadingDemo.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => (loadingDemo.value = false), 1200);
}
reload();
onBeforeUnmount(() => clearTimeout(timer));

const filterColumns = [
  { key: "name", title: "Name" },
  {
    key: "role",
    title: "Role",
    filters: [
      { text: "Engineer", value: "Engineer" },
      { text: "Mathematician", value: "Mathematician" },
      { text: "Rear Admiral", value: "Rear Admiral" },
      { text: "Software lead", value: "Software lead" },
    ],
  },
  { key: "city", title: "City" },
  { key: "age", title: "Age", align: "right", width: 90, summary: "sum" },
];
const tableFilters = ref<Record<string, unknown[]>>({});
const filteredRows = computed(() => {
  const roles = tableFilters.value.role ?? [];
  if (!roles.length) return rows;
  return rows.filter((row) => roles.map(String).includes(String(row.role)));
});
function onFilter(e: Event) {
  tableFilters.value = (e as CustomEvent<{ filters: Record<string, unknown[]> }>).detail.filters;
}

const summaryColumns = [
  { key: "name", title: "Name" },
  { key: "role", title: "Role" },
  { key: "age", title: "Age", align: "right", summary: "sum" },
];

const page = ref(1);
const pageSize = 2;
const pagedRows = computed(() => rows.slice((page.value - 1) * pageSize, page.value * pageSize));
function onPage(e: Event) {
  page.value = (e as CustomEvent<{ page: number }>).detail.page;
}

const pgSize = ref<"sm" | "md" | "lg">("md");
const pgStripe = ref(true);
const pgBordered = ref(false);
const pgLoading = ref(false);
const pgEmpty = ref(false);

const codes = {
  basic: `<gk-table id="t"></gk-table>

<script>
  const t = document.getElementById("t");
  t.columns = [
    { key: "name", title: "Name" },
    { key: "role", title: "Role" },
    { key: "city", title: "City" },
    { key: "age", title: "Age", align: "right", width: 90 },
  ];
  t.data = [
    { id: 1, name: "Ada Lovelace", role: "Mathematician", city: "London", age: 36 },
    { id: 2, name: "Linus Torvalds", role: "Engineer", city: "Portland", age: 54 },
  ];
<\/script>`,
  vue: `<gk-table :columns.prop="columns" :data.prop="rows"></gk-table>`,
  json: `<gk-table
  columns='[{"key":"name","title":"Name"},{"key":"role","title":"Role"}]'
  data='[{"id":1,"name":"Ada","role":"Engineer"}]'
></gk-table>`,
  look: `<gk-table stripe bordered :columns.prop="columns" :data.prop="rows"></gk-table>`,
  size: `<gk-table size="sm" :columns.prop="columns" :data.prop="rows"></gk-table>
<gk-table size="md" :columns.prop="columns" :data.prop="rows"></gk-table>
<gk-table size="lg" :columns.prop="columns" :data.prop="rows"></gk-table>`,
  height: `<gk-table
  max-height="240"
  stripe
  :columns.prop="columns"
  :data.prop="longRows"
></gk-table>`,
  sort: `<gk-table
  :sortKey="sortKey"
  :sortOrder="sortOrder"
  :columns.prop="columns"
  :data.prop="sortedRows"
  @sort-change="onSort"
></gk-table>

<script setup>
const columns = [
  { key: "name", title: "Name", sortable: true },
  { key: "role", title: "Role" },
  { key: "age", title: "Age", align: "right", sortable: true },
];
const sortKey = ref("age");
const sortOrder = ref("ascend");
const sortedRows = computed(() => sortBy(rows, sortKey.value, sortOrder.value));

function onSort(e) {
  sortKey.value = e.detail.key ?? "";
  sortOrder.value = e.detail.order ?? "";
}
<\/script>`,
  select: `<gk-table
  selectable
  :selectedKeys.prop="selectedKeys"
  :columns.prop="columns"
  :data.prop="rows"
  @selection-change="onSelection"
></gk-table>

<script setup>
const selectedKeys = ref([2]);
function onSelection(e) {
  selectedKeys.value = e.detail.selectedKeys; // 也可取得 e.detail.selectedRows
}
<\/script>`,
  rowClick: `<gk-table
  highlight-current
  :columns.prop="columns"
  :data.prop="rows"
  @row-click="onRowClick"
></gk-table>

<script setup>
function onRowClick(e) {
  const { row, index, key } = e.detail;
}
<\/script>`,
  disabledRows: `<gk-table
  selectable
  :selectedKeys.prop="selectedKeys"
  :isRowSelectable.prop="(row) => !row.locked"
  :columns.prop="columns"
  :data.prop="rows"
  @selection-change="onSelection"
></gk-table>`,
  resize: `<gk-table
  :columns.prop="columns"
  :data.prop="rows"
  @column-resize="onResize"
></gk-table>

<script setup>
const columns = [
  { key: "name", title: "Name", width: 180, minWidth: 100, resizable: true },
  { key: "role", title: "Role", width: 160, minWidth: 100, resizable: true },
  // ...
];
function onResize(e) {
  const { key, width } = e.detail;
}
<\/script>`,
  fixed: `<gk-table
  scroll-x="1100"
  :columns.prop="columns"
  :data.prop="rows"
></gk-table>

<script setup>
const columns = [
  { key: "name", title: "Name", width: 160, fixed: "left" },
  { key: "role", title: "Role", width: 160 },
  // ...
  { key: "status", title: "Status", width: 110, fixed: "right" },
];
<\/script>`,
  expand: `<gk-table
  expandable
  :expandedKeys.prop="expandedKeys"
  :columns.prop="columns"
  :data.prop="rows"
  @expand-change="onExpand"
>
  <div v-for="row in rows" :key="row.id" :slot="'expand-' + row.id">
    {{ row.name }} works as {{ row.role }} in {{ row.city }}.
  </div>
</gk-table>`,
  loading: `<gk-table :loading="loading" loading-rows="4" :columns.prop="columns" :data.prop="rows"></gk-table>`,
  empty: `<gk-table :columns.prop="columns" :data.prop="[]"></gk-table>

<gk-table empty-text="No matching users" :columns.prop="columns" :data.prop="[]"></gk-table>

<gk-table :columns.prop="columns" :data.prop="[]">
  <gk-empty slot="empty" description="Nothing here yet">
    <gk-button variant="primary">Add user</gk-button>
  </gk-empty>
</gk-table>`,
  nested: `<gk-table :columns.prop="[
  { key: 'name', title: 'Project' },
  { key: 'owner.name', title: 'Owner' },
  { key: 'owner.team', title: 'Team' },
]" :data.prop="rows"></gk-table>`,
  slots: `<gk-table :columns.prop="columns" :data.prop="rows">
  <template v-for="row in rows" :key="row.id">
    <gk-tag :slot="'cell-status-' + row.id" :type="row.status">{{ row.status }}</gk-tag>
    <gk-button :slot="'cell-actions-' + row.id" size="sm">Edit</gk-button>
  </template>
  <strong slot="header-name">Task</strong>
</gk-table>`,
  filter: `<gk-table
  :columns.prop="columns"
  :data.prop="filteredRows"
  :filters.prop="filters"
  @filter-change="onFilter"
></gk-table>

<script setup>
const filters = ref({});
const filteredRows = computed(() => {
  const roles = filters.value.role ?? [];
  if (!roles.length) return rows;
  return rows.filter((row) => roles.map(String).includes(row.role));
});
function onFilter(e) {
  filters.value = e.detail.filters;
}
<\/script>`,
  summary: `<gk-table
  show-summary
  summary-label="合計"
  :columns.prop="columns"
  :data.prop="rows"
></gk-table>

<script setup>
const columns = [
  { key: "name", title: "Name" },
  { key: "role", title: "Role" },
  { key: "age", title: "Age", align: "right", summary: "sum" },
];
<\/script>`,
  footer: `<gk-table :columns.prop="columns" :data.prop="pagedRows">
  <gk-pagination
    slot="footer"
    :total="rows.length"
    :page-size="2"
    :page="page"
    @change="onPage"
  ></gk-pagination>
</gk-table>`,
  render: `table.columns = [
  { key: "name", title: "Name" },
  {
    key: "status",
    title: "Status",
    render: (row) => html\`<gk-tag type=\${row.status}>\${row.status}</gk-tag>\`,
  },
];`,
};
</script>

# Table 表格

Table 用於呈現結構化的資料列。你只需描述欄位並傳入資料，Table 會渲染原生 `<table>`，並提供表頭、可選的固定表頭捲動，以及內建的載入與空狀態。

## 示範

<DemoCard title="基礎" :code="codes.basic">
  <template #description>
    以<strong>屬性（property）</strong>設定 <code>columns</code> 與 <code>data</code>（它們是陣列與物件，不是字串）。每個欄位的 <code>key</code> 指向資料列上的欄位，<code>title</code> 為表頭文字；<code>align</code> 與 <code>width</code> 為選填。
  </template>
  <gk-table :columns.prop="columns" :data.prop="rows"></gk-table>
</DemoCard>

<DemoCard title="框架與 HTML" :code="codes.vue">
  <template #description>
    在 Vue 中請用 <code>.prop</code> 綁定陣列與物件。在純 HTML 中，也可以透過 <code>columns</code> 與 <code>data</code> 屬性（attribute）傳入 JSON，無效的 JSON 會被忽略。像 <code>render</code> 這類函式無法用 JSON 表示。
  </template>
  <gk-table :columns.prop="columns.slice(0, 2)" :data.prop="rows.slice(0, 2)"></gk-table>
</DemoCard>

<DemoCard title="斑馬紋與邊框" :code="codes.look">
  <template #description>
    <code>stripe</code> 會為相間的列加上底色。<code>bordered</code> 會加上圓角外框與欄位之間的垂直分隔線。
  </template>
  <gk-table stripe bordered :columns.prop="columns" :data.prop="rows"></gk-table>
</DemoCard>

<DemoCard title="尺寸" :code="codes.size">
  <template #description>
    <code>size</code> 控制儲存格內距與字級：<code>sm</code>（13px）、<code>md</code>（14px）、<code>lg</code>（15px）。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <gk-table size="sm" :columns.prop="columns" :data.prop="rows.slice(0, 2)"></gk-table>
    <gk-table size="md" :columns.prop="columns" :data.prop="rows.slice(0, 2)"></gk-table>
    <gk-table size="lg" :columns.prop="columns" :data.prop="rows.slice(0, 2)"></gk-table>
  </div>
</DemoCard>

<DemoCard title="固定表頭" :code="codes.height">
  <template #description>
    設定 <code>max-height</code>（數字視為像素，也可使用任何 CSS 長度）。表身會捲動，表頭保持固定。
  </template>
  <gk-table max-height="240" stripe :columns.prop="columns" :data.prop="longRows"></gk-table>
</DemoCard>

<DemoCard title="載入中" :code="codes.loading">
  <template #description>
    設定 <code>loading</code> 時，表身會顯示骨架列（數量由 <code>loading-rows</code> 決定），且表格會帶有 <code>aria-busy="true"</code>。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <div><gk-button size="sm" @click="reload">重新載入</gk-button></div>
    <gk-table :loading="loadingDemo" loading-rows="4" :columns.prop="columns" :data.prop="rows"></gk-table>
  </div>
</DemoCard>

<DemoCard title="空狀態" :code="codes.empty">
  <template #description>
    沒有資料列時，Table 會顯示 <code>gk-empty</code>，文字由 <code>empty-text</code> 決定。需要自訂內容時請使用 <code>empty</code> 插槽。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <gk-table :columns.prop="columns" :data.prop="[]"></gk-table>
    <gk-table empty-text="沒有符合的使用者" bordered :columns.prop="columns" :data.prop="[]"></gk-table>
    <gk-table :columns.prop="columns" :data.prop="[]">
      <gk-empty slot="empty" description="目前還沒有內容">
        <gk-button variant="primary">新增使用者</gk-button>
      </gk-empty>
    </gk-table>
  </div>
</DemoCard>

<DemoCard title="巢狀 key" :code="codes.nested">
  <template #description>
    欄位的 <code>key</code> 可以是點號路徑，例如 <code>owner.name</code>。
  </template>
  <gk-table :columns.prop="nestedColumns" :data.prop="nestedRows"></gk-table>
</DemoCard>

<DemoCard title="排序" :code="codes.sort">
  <template #description>
    在欄位設定 <code>sortable: true</code>。點擊表頭會依序循環<strong>升冪 → 降冪 → 取消</strong>，並發出 <code>sort-change</code>，內容為 <code>{ key, order }</code>。Table 只負責顯示排序指示，<strong>資料由你自己排序</strong>（因此也適用於伺服器端排序）。設定 <code>sort-key</code> 與 <code>sort-order</code> 可從外部控制指示狀態。
  </template>
  <gk-table
    :sortKey="sortKey"
    :sortOrder="sortOrder"
    :columns.prop="sortColumns"
    :data.prop="sortedRows"
    @sort-change="onSort"
  ></gk-table>
</DemoCard>

<DemoCard title="列選取" :code="codes.select">
  <template #description>
    <code>selectable</code> 會加入核取方塊欄與全選表頭（只選取部分列時為半選狀態）。<code>selectedKeys</code> 存放已選取列的 <code>row-key</code> 值。不在目前 <code>data</code> 中的 key（例如來自其他頁）會被保留。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-table
      selectable
      :selectedKeys.prop="selectedKeys"
      :columns.prop="columns"
      :data.prop="rows"
      @selection-change="onSelection"
    ></gk-table>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
      selectedKeys: {{ JSON.stringify(selectedKeys) }}
    </div>
  </div>
</DemoCard>

<DemoCard title="不可選取的列" :code="codes.disabledRows">
  <template #description>
    用 JS 屬性 <code>isRowSelectable(row, index)</code> 決定哪些列可以被選取。不可選取的列，核取方塊會停用，全選也會略過它們；已預先選取的不可選列會保留在 <code>selectedKeys</code> 中。在 Vue 中請用 <code>.prop</code> 綁定函式。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-table
      selectable
      :selectedKeys.prop="selectedKeys2"
      :isRowSelectable.prop="canSelect"
      :columns.prop="columns"
      :data.prop="lockedRows"
      @selection-change="onSelection2"
    ></gk-table>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
      選取的 key：{{ JSON.stringify(selectedKeys2) }}
    </div>
  </div>
</DemoCard>

<DemoCard title="可調整欄寬" :code="codes.resize">
  <template #description>
    在欄位設定 <code>resizable: true</code>，表頭邊緣會出現拖曳把手。拖曳時其他欄位會先凍結在目前的寬度，所以只有被拖的欄位改變。把手也可用鍵盤操作：<kbd>←</kbd> / <kbd>→</kbd> 每次 10px，加上 <kbd>Shift</kbd> 為 40px。<code>minWidth</code>（預設 48px）是下限。放開滑鼠或按鍵後會發出 <code>column-resize</code>。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-table :columns.prop="resizeColumns" :data.prop="rows" @column-resize="onResize"></gk-table>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
      最後調整：{{ lastResize || "—" }}
    </div>
  </div>
</DemoCard>

<DemoCard title="列點擊與目前列" :code="codes.rowClick">
  <template #description>
    <code>row-click</code> 會帶有 <code>{ row, index, key }</code>。點擊列內的按鈕、連結、核取方塊與其他表單元件時不會觸發。<code>highlight-current</code> 會額外高亮被點擊的列（存放於 <code>currentKey</code>）並讓列可取得焦點；按 <kbd>Enter</kbd> 或 <kbd>Space</kbd> 可啟用焦點所在的列。
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-table highlight-current :columns.prop="columns" :data.prop="rows" @row-click="onRowClick"></gk-table>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
      最後點擊：{{ clickedName || "—" }}
    </div>
  </div>
</DemoCard>

<DemoCard title="固定欄位" :code="codes.fixed">
  <template #description>
    在欄位加上 <code>fixed: "left"</code> 或 <code>fixed: "right"</code>，水平捲動時該欄會固定在邊緣（使用 sticky 定位，內容被捲到下方時會出現邊緣陰影）。固定欄請設定 <code>width</code>，並把它們放在 <code>columns</code> 的兩端。用 <code>scroll-x</code> 設定表格最小寬度，容器較窄時就會出現捲軸。只要左側有任何固定欄，展開欄與選取欄也會一併固定。
  </template>
  <gk-table scroll-x="1100" :columns.prop="wideColumns" :data.prop="wideRows"></gk-table>
</DemoCard>

<DemoCard title="展開列" :code="codes.expand">
  <template #description>
    <code>expandable</code> 會加入切換欄。展開內容來自依列命名的插槽 <code>expand-&lt;列 key&gt;</code>，或 JS 屬性 <code>expandRender(row, index)</code>。<code>expandedKeys</code> 記錄展開的列（可同時展開多列），每次切換都會觸發 <code>expand-change</code>。
  </template>
  <gk-table
    expandable
    :expandedKeys.prop="expandedKeys"
    :columns.prop="columns"
    :data.prop="rows"
    @expand-change="onExpand"
  >
    <div v-for="row in rows" :key="row.id" :slot="'expand-' + row.id">
      <strong>{{ row.name }}</strong> 是 {{ row.role }} ，位於 {{ row.city }}。
    </div>
  </gk-table>
</DemoCard>

<DemoCard title="自訂儲存格（插槽）" :code="codes.slots">
  <template #description>
    一個插槽只能被使用一次，因此儲存格插槽是依資料列命名：<code>cell-&lt;欄位 key&gt;-&lt;列 key&gt;</code>。表頭插槽為 <code>header-&lt;欄位 key&gt;</code>。插槽內容會取代預設值。
  </template>
  <gk-table :columns.prop="statusColumns" :data.prop="statusRows">
    <template v-for="row in statusRows" :key="row.id">
      <gk-tag :slot="'cell-status-' + row.id" :type="row.status">{{ row.status }}</gk-tag>
      <gk-button :slot="'cell-actions-' + row.id" size="sm">編輯</gk-button>
    </template>
    <strong slot="header-name">任務</strong>
  </gk-table>
</DemoCard>

<DemoCard title="自訂儲存格（render）" :code="codes.render">
  <template #description>
    在 JavaScript 中，欄位可提供 <code>render(row, index)</code>，回傳字串、Lit 樣板或 DOM 節點。不想為每一列寫樣板時很方便。
  </template>
  <gk-table :columns.prop="renderColumns" :data.prop="statusRows"></gk-table>
</DemoCard>

<DemoCard title="欄位篩選" :code="codes.filter">
  <template #description>
    欄位設定 <code>filters</code> 後，表頭會出現漏斗按鈕。確認後發出 <code>filter-change</code>，內容為 <code>{ key, values, filters }</code>。Table <strong>不會</strong>自己篩選 <code>data</code>，請像排序一樣在自己的程式裡套用。欄位設 <code>filterMultiple: false</code> 時只能選一個值。該欄仍有作用中的值時，按鈕會保持醒目。
  </template>
  <gk-table
    :columns.prop="filterColumns"
    :data.prop="filteredRows"
    :filters.prop="tableFilters"
    @filter-change="onFilter"
  ></gk-table>
</DemoCard>

<DemoCard title="合計列" :code="codes.summary">
  <template #description>
    <code>show-summary</code> 會在表身下方加入合計列。欄位設 <code>summary: "sum"</code> 會加總目前 <code>data</code> 的數值；<code>summary: "count"</code> 顯示列數。可用 <code>summary</code> 物件、<code>summaryRender(column, data)</code>，或 <code>summary-&lt;欄位 key&gt;</code> 插槽覆寫儲存格。第一個沒有自己合計值的欄位會顯示 <code>summary-label</code>（預設 <code>Total</code>）。
  </template>
  <gk-table show-summary summary-label="合計" :columns.prop="summaryColumns" :data.prop="rows"></gk-table>
</DemoCard>

<DemoCard title="底部插槽" :code="codes.footer">
  <template #description>
    分頁或其他操作可以放在 <code>footer</code> 插槽。它位於表格下方、捲動區之外，設定 <code>max-height</code> 時仍會保持可見。
  </template>
  <gk-table :columns.prop="columns" :data.prop="pagedRows">
    <gk-pagination
      slot="footer"
      :total="rows.length"
      :page-size="2"
      :page="page"
      @change="onPage"
    ></gk-pagination>
  </gk-table>
</DemoCard>

<DemoCard title="互動測試">
  <template #description>
    互動調整各種屬性組合。
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:end">
      <label style="display:grid;gap:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        Size
        <select v-model="pgSize" style="min-width:8rem;padding:0.35rem 0.5rem;border:1px solid var(--gk-color-border, rgb(224, 224, 230));border-radius:4px;background:var(--gk-playground-control-bg, #fff);color:var(--gk-playground-control-fg, rgb(31, 34, 37));color-scheme:var(--gk-playground-color-scheme, light)">
          <option value="sm">sm</option>
          <option value="md">md</option>
          <option value="lg">lg</option>
        </select>
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgStripe" type="checkbox" /> stripe
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgBordered" type="checkbox" /> bordered
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgLoading" type="checkbox" /> loading
      </label>
      <label style="display:flex;align-items:center;gap:0.4rem;padding-bottom:0.35rem;font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
        <input v-model="pgEmpty" type="checkbox" /> empty
      </label>
    </div>
    <gk-table
      :size="pgSize"
      :stripe="pgStripe"
      :bordered="pgBordered"
      :loading="pgLoading"
      :columns.prop="columns"
      :data.prop="pgEmpty ? [] : rows"
    ></gk-table>
  </div>
</DemoCard>

## API

### Table Props

| Prop | 型別 | 預設值 |
|------|------|---------|
| `columns` | `GkTableColumn[]` | `[]` |
| `data` | `Record<string, unknown>[]` | `[]` |
| `rowKey`（attr `row-key`） | `string` | `'id'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `stripe` | `boolean` | `false` |
| `bordered` | `boolean` | `false` |
| `maxHeight`（attr `max-height`） | `string` | `''` |
| `loading` | `boolean` | `false` |
| `loadingRows`（attr `loading-rows`） | `number` | `5` |
| `emptyText`（attr `empty-text`） | `string` | `'No data'` |
| `sortKey`（attr `sort-key`） | `string` | `''` |
| `sortOrder`（attr `sort-order`） | `'ascend' \| 'descend' \| ''` | `''` |
| `selectable` | `boolean` | `false` |
| `selectedKeys`（attr `selected-keys`） | `unknown[]` | `[]` |
| `isRowSelectable` | `(row, index) => boolean` | `undefined` |
| `selectAllLabel`（attr `select-all-label`） | `string` | `'Select all'` |
| `selectRowLabel`（attr `select-row-label`） | `string` | `'Select row'` |
| `highlightCurrent`（attr `highlight-current`） | `boolean` | `false` |
| `currentKey`（attr `current-key`） | `unknown` | `''` |
| `expandable` | `boolean` | `false` |
| `expandedKeys`（attr `expanded-keys`） | `unknown[]` | `[]` |
| `expandLabel`（attr `expand-label`） | `string` | `'Toggle row details'` |
| `expandRender` | `(row, index) => unknown` | `undefined` |
| `scrollX`（attr `scroll-x`） | `string` | `''` |
| `resizeLabel`（attr `resize-label`） | `string` | `'Resize column'` |
| `filters` | `Record<string, unknown[]>` | `{}` |
| `filterLabel`（attr `filter-label`） | `string` | `'Filter'` |
| `filterConfirmText`（attr `filter-confirm-text`） | `string` | `'OK'` |
| `filterResetText`（attr `filter-reset-text`） | `string` | `'Reset'` |
| `showSummary`（attr `show-summary`） | `boolean` | `false` |
| `summaryLabel`（attr `summary-label`） | `string` | `'Total'` |
| `summary` | `Record<string, unknown>` | `undefined` |
| `summaryRender` | `(column, data) => unknown` | `undefined` |

Key（`selectedKeys`、`currentKey`、`expandedKeys`）以字串比對，因此 `2` 與 `"2"` 視為相同。使用者互動時，表格也會自行更新 `sortKey`、`sortOrder`、`selectedKeys`、`expandedKeys` 與 `currentKey`，所以可直接以非受控方式使用；從外部設定這些值即可受控。`selectAllLabel` 與 `selectRowLabel` 是核取方塊的 `aria-label`。

`columns` 與 `data` 可透過 attribute 傳入 JSON；其他情況請以 property 設定。`rowKey` 支援點號路徑，欄位不存在時會退回使用列索引。`maxHeight` 為純數字時視為像素，否則視為任何 CSS 長度。`loadingRows` 以 `Number()` 轉型，無效值會退回 `5`。

### GkTableColumn

| 欄位 | 型別 | 說明 |
|------|------|------|
| `key` | `string` | 資料列欄位，或點號路徑如 `owner.name` |
| `title` | `string` | 表頭文字，預設為 `key` |
| `width` | `number \| string` | 欄寬；數字為像素 |
| `minWidth` | `number \| string` | 最小欄寬 |
| `align` | `'left' \| 'center' \| 'right'` | 表頭與儲存格的文字對齊 |
| `sortable` | `boolean` | 在表頭顯示排序按鈕 |
| `resizable` | `boolean` | 在表頭邊緣加入拖曳把手（並支援鍵盤調整）。建議搭配 `minWidth` |
| `fixed` | `'left' \| 'right'` | 水平捲動時固定該欄。請設定 `width` 並放在兩端 |
| `render` | `(row, index) => unknown` | 自訂儲存格內容：字串、Lit 樣板或 DOM 節點 |
| `filters` | `{ text, value }[]` | 表頭篩選選項。Table 不會篩選 `data` |
| `filterMultiple` | `boolean` | 是否允許多個值。預設 `true`；`false` 時只能選一個 |
| `summary` | `'sum' \| 'count'` | 設定 `show-summary` 時的內建合計 |

### Table Slots

| 名稱 | 說明 |
|------|------|
| `cell-<columnKey>-<rowKey>` | 取代單一儲存格內容 |
| `header-<columnKey>` | 取代單一表頭內容 |
| `empty` | 取代空狀態 |
| `expand-<rowKey>` | 單一列的展開內容（需設定 `expandable`） |
| `summary-<columnKey>` | 取代單一合計儲存格（需設定 `show-summary`） |
| `footer` | 表格下方的內容，例如分頁 |

由於一個插槽只能使用一次，儲存格插槽是依資料列命名。`null` 與 `undefined` 會顯示為空白。

### Table Events

| 事件 | Detail | 說明 |
|------|--------|------|
| `sort-change` | `{ key: string \| null, order: 'ascend' \| 'descend' \| null }` | 可排序表頭被啟用。取消排序時 `key` 與 `order` 為 `null` |
| `selection-change` | `{ selectedKeys: unknown[], selectedRows: Row[] }` | 選取變更。`selectedKeys` 包含不在目前 `data` 的 key；`selectedRows` 只包含目前資料中的列 |
| `expand-change` | `{ expandedKeys, row, index, key, expanded }` | 某列被展開或收合。`expandedKeys` 為完整清單；`expanded` 是該列的新狀態 |
| `column-resize` | `{ key, width }` | 欄寬被調整（放開時，或每次按鍵）。`width` 單位為 px |
| `row-click` | `{ row, index, key }` | 點擊列（或在 `highlight-current` 時以 Enter / Space 啟用） |
| `filter-change` | `{ key, values, filters }` | 確認或重設某一欄的篩選。`filters` 是目前全部作用中的篩選。Table 不會改動 `data` |

所有事件都會 bubble 且為 composed。核取方塊本身的 `change` 事件會在表格內部被攔截。

### CSS Parts

| Part | 說明 |
|------|------|
| `wrapper` | 捲動容器（`bordered` 時同時負責外框） |
| `table` | `<table>` 元素 |
| `head` | `<thead>` |
| `body` | `<tbody>` |
| `row` | 表身資料列 |
| `th` | 表頭儲存格 |
| `td` | 表身儲存格 |
| `empty` | 空狀態容器 |
| `selection` | 核取方塊儲存格（同時也是 `th` / `td`） |
| `sort-button` | 表頭排序按鈕 |
| `sort-icon` | 排序箭頭 |
| `expand` | 展開切換儲存格（同時也是 `th` / `td`） |
| `expand-button` | 切換按鈕 |
| `expand-row` | 放置展開內容的列 |
| `resize-handle` | 欄寬調整把手 |
| `expand-content` | 展開列內的內距容器 |
| `filter-button` | 開啟篩選面板的表頭按鈕 |
| `summary` | 合計列 `<tfoot>` |
| `footer` | `footer` 插槽的外層 |

### 無障礙

- Table 使用原生 `table`、`th scope="col"` 與 `td` 元素，螢幕閱讀器可正確播報列與欄。
- `loading` 期間，宿主元素會設定 `aria-busy="true"`。
- 設定 `max-height` 時表頭為固定；捲動容器為一般可捲動區域。
- 可排序表頭內含真正的 `<button>`，`th` 帶有 `aria-sort`（`ascending`、`descending` 或 `none`）。
- 核取方塊具有 `aria-label`（`select-all-label`、`select-row-label`）；部分選取時，全選方塊使用 `mixed` 狀態。
- 調整把手是可聚焦的 `role="separator"`，帶有 `aria-label` 與 `aria-valuenow`；左右方向鍵每次調整 10px（Shift 為 40px）。
- 不可選取的列，其核取方塊會停用。
- 展開切換是真正的 `<button>`，帶有 `aria-expanded` 與 `aria-label`（`expand-label`）。
- 使用 `selectable` 或 `highlight-current` 時，列會帶有 `aria-selected`。使用 `highlight-current` 時，列可取得焦點，並可用 Enter 或 Space 啟用。
- 篩選按鈕帶有 `aria-haspopup="dialog"` 與 `aria-expanded`。面板是 `dialog`。按 Escape 會關閉面板並把焦點交回按鈕。確認與重設都是真正的按鈕。
