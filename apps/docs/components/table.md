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
  selectedKeys.value = e.detail.selectedKeys; // also: e.detail.selectedRows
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
  summary-label="Total"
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

# Table

Table displays rows of structured data. You describe the columns and pass the rows; Table renders a native `<table>` with a header, optional sticky scrolling, and built-in loading and empty states.

## Demos

<DemoCard title="Basic" :code="codes.basic">
  <template #description>
    Set <code>columns</code> and <code>data</code> as <strong>properties</strong> (they are an array and objects, not strings). Each column's <code>key</code> picks a field on the row, and <code>title</code> is the header text. <code>align</code> and <code>width</code> are optional.
  </template>
  <gk-table :columns.prop="columns" :data.prop="rows"></gk-table>
</DemoCard>

<DemoCard title="Frameworks and HTML" :code="codes.vue">
  <template #description>
    In Vue use <code>.prop</code> to bind arrays and objects. In plain HTML you can also pass JSON through the <code>columns</code> and <code>data</code> attributes. Invalid JSON is ignored. Functions such as <code>render</code> cannot be expressed as JSON.
  </template>
  <gk-table :columns.prop="columns.slice(0, 2)" :data.prop="rows.slice(0, 2)"></gk-table>
</DemoCard>

<DemoCard title="Stripe and bordered" :code="codes.look">
  <template #description>
    <code>stripe</code> shades alternate rows. <code>bordered</code> adds an outer border with rounded corners and vertical cell borders.
  </template>
  <gk-table stripe bordered :columns.prop="columns" :data.prop="rows"></gk-table>
</DemoCard>

<DemoCard title="Sizes" :code="codes.size">
  <template #description>
    <code>size</code> controls cell padding and font size: <code>sm</code> (13px), <code>md</code> (14px), <code>lg</code> (15px).
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <gk-table size="sm" :columns.prop="columns" :data.prop="rows.slice(0, 2)"></gk-table>
    <gk-table size="md" :columns.prop="columns" :data.prop="rows.slice(0, 2)"></gk-table>
    <gk-table size="lg" :columns.prop="columns" :data.prop="rows.slice(0, 2)"></gk-table>
  </div>
</DemoCard>

<DemoCard title="Fixed header" :code="codes.height">
  <template #description>
    Set <code>max-height</code> (a number is treated as pixels, or use any CSS length). The body scrolls and the header stays pinned.
  </template>
  <gk-table max-height="240" stripe :columns.prop="columns" :data.prop="longRows"></gk-table>
</DemoCard>

<DemoCard title="Loading" :code="codes.loading">
  <template #description>
    While <code>loading</code> is set, the body shows skeleton rows (count set by <code>loading-rows</code>) and the table gets <code>aria-busy="true"</code>.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <div><gk-button size="sm" @click="reload">Reload</gk-button></div>
    <gk-table :loading="loadingDemo" loading-rows="4" :columns.prop="columns" :data.prop="rows"></gk-table>
  </div>
</DemoCard>

<DemoCard title="Empty" :code="codes.empty">
  <template #description>
    With no rows, Table shows a <code>gk-empty</code> with <code>empty-text</code>. Use the <code>empty</code> slot for custom content.
  </template>
  <div style="display:grid;gap:1rem;width:100%">
    <gk-table :columns.prop="columns" :data.prop="[]"></gk-table>
    <gk-table empty-text="No matching users" bordered :columns.prop="columns" :data.prop="[]"></gk-table>
    <gk-table :columns.prop="columns" :data.prop="[]">
      <gk-empty slot="empty" description="Nothing here yet">
        <gk-button variant="primary">Add user</gk-button>
      </gk-empty>
    </gk-table>
  </div>
</DemoCard>

<DemoCard title="Nested keys" :code="codes.nested">
  <template #description>
    A column <code>key</code> can be a dotted path such as <code>owner.name</code>.
  </template>
  <gk-table :columns.prop="nestedColumns" :data.prop="nestedRows"></gk-table>
</DemoCard>

<DemoCard title="Sorting" :code="codes.sort">
  <template #description>
    Mark columns with <code>sortable: true</code>. Clicking a header cycles <strong>ascending → descending → none</strong> and emits <code>sort-change</code> with <code>{ key, order }</code>. Table only shows the indicator; <strong>you sort the data</strong> (so server-side sorting works too). Set <code>sort-key</code> and <code>sort-order</code> to control the indicator from outside.
  </template>
  <gk-table
    :sortKey="sortKey"
    :sortOrder="sortOrder"
    :columns.prop="sortColumns"
    :data.prop="sortedRows"
    @sort-change="onSort"
  ></gk-table>
</DemoCard>

<DemoCard title="Row selection" :code="codes.select">
  <template #description>
    <code>selectable</code> adds a checkbox column with a select-all header (indeterminate when only some rows are selected). <code>selectedKeys</code> holds the <code>row-key</code> values of selected rows. Keys that are not in the current <code>data</code> (for example from another page) are kept.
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

<DemoCard title="Disabled rows" :code="codes.disabledRows">
  <template #description>
    Use the JS property <code>isRowSelectable(row, index)</code> to decide which rows can be selected. Rows that cannot be selected get a disabled checkbox and are skipped by select-all; a disabled row that is already in <code>selectedKeys</code> stays there. In Vue bind the function with <code>.prop</code>.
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
      selectedKeys: {{ JSON.stringify(selectedKeys2) }}
    </div>
  </div>
</DemoCard>

<DemoCard title="Resizable columns" :code="codes.resize">
  <template #description>
    Set <code>resizable: true</code> on a column to show a drag handle on its header edge. Other columns are frozen at their current widths while you drag, so only the dragged column changes. The handle also works from the keyboard: <kbd>←</kbd> / <kbd>→</kbd> change the width by 10px, with <kbd>Shift</kbd> by 40px. <code>minWidth</code> (default 48px) is the lower limit. <code>column-resize</code> fires when you release the mouse or press a key.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-table :columns.prop="resizeColumns" :data.prop="rows" @column-resize="onResize"></gk-table>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
      Last resized: {{ lastResize || "—" }}
    </div>
  </div>
</DemoCard>

<DemoCard title="Row click and current row" :code="codes.rowClick">
  <template #description>
    <code>row-click</code> fires with <code>{ row, index, key }</code>. Clicks on buttons, links, checkboxes and other form controls inside a row are ignored. <code>highlight-current</code> also highlights the clicked row (kept in <code>currentKey</code>) and makes rows focusable; <kbd>Enter</kbd> or <kbd>Space</kbd> activates the focused row.
  </template>
  <div style="display:grid;gap:0.75rem;width:100%">
    <gk-table highlight-current :columns.prop="columns" :data.prop="rows" @row-click="onRowClick"></gk-table>
    <div style="font-size:0.8125rem;color:var(--gk-color-text-muted, rgb(118, 124, 130))">
      Last clicked: {{ clickedName || "—" }}
    </div>
  </div>
</DemoCard>

<DemoCard title="Fixed columns" :code="codes.fixed">
  <template #description>
    Add <code>fixed: "left"</code> or <code>fixed: "right"</code> to a column to pin it while the table scrolls horizontally (sticky positioning, with an edge shadow once content is scrolled under it). Give fixed columns a <code>width</code>, and keep them at the edges of <code>columns</code>. Use <code>scroll-x</code> to set a minimum table width so narrow containers scroll. When any column is fixed on the left, the expand and selection columns are pinned too.
  </template>
  <gk-table scroll-x="1100" :columns.prop="wideColumns" :data.prop="wideRows"></gk-table>
</DemoCard>

<DemoCard title="Expandable rows" :code="codes.expand">
  <template #description>
    <code>expandable</code> adds a toggle column. Expanded content comes from the per-row slot <code>expand-&lt;row key&gt;</code>, or from the JS property <code>expandRender(row, index)</code>. <code>expandedKeys</code> lists the open rows (several can be open) and <code>expand-change</code> fires on every toggle.
  </template>
  <gk-table
    expandable
    :expandedKeys.prop="expandedKeys"
    :columns.prop="columns"
    :data.prop="rows"
    @expand-change="onExpand"
  >
    <div v-for="row in rows" :key="row.id" :slot="'expand-' + row.id">
      <strong>{{ row.name }}</strong> works as {{ row.role }} in {{ row.city }}.
    </div>
  </gk-table>
</DemoCard>

<DemoCard title="Custom cells (slots)" :code="codes.slots">
  <template #description>
    A slot can only be used once, so cell slots are named per row: <code>cell-&lt;column key&gt;-&lt;row key&gt;</code>. Header slots are <code>header-&lt;column key&gt;</code>. Slot content replaces the default value.
  </template>
  <gk-table :columns.prop="statusColumns" :data.prop="statusRows">
    <template v-for="row in statusRows" :key="row.id">
      <gk-tag :slot="'cell-status-' + row.id" :type="row.status">{{ row.status }}</gk-tag>
      <gk-button :slot="'cell-actions-' + row.id" size="sm">Edit</gk-button>
    </template>
    <strong slot="header-name">Task</strong>
  </gk-table>
</DemoCard>

<DemoCard title="Custom cells (render)" :code="codes.render">
  <template #description>
    In JavaScript, a column can provide <code>render(row, index)</code> returning a string, a Lit template, or a DOM node. This is handy when you are not writing templates per row.
  </template>
  <gk-table :columns.prop="renderColumns" :data.prop="statusRows"></gk-table>
</DemoCard>

<DemoCard title="Column filters" :code="codes.filter">
  <template #description>
    A column with <code>filters</code> gets a funnel button. Confirming the panel emits <code>filter-change</code> with <code>{ key, values, filters }</code>. Table does <strong>not</strong> filter <code>data</code> itself — apply the values in your own code, the same way sorting works. Set <code>filterMultiple: false</code> on a column to allow only one value. The button stays highlighted while that column has active values.
  </template>
  <gk-table
    :columns.prop="filterColumns"
    :data.prop="filteredRows"
    :filters.prop="tableFilters"
    @filter-change="onFilter"
  ></gk-table>
</DemoCard>

<DemoCard title="Summary row" :code="codes.summary">
  <template #description>
    <code>show-summary</code> adds a footer row. A column with <code>summary: "sum"</code> adds the numeric values of the current <code>data</code>; <code>summary: "count"</code> shows the row count. Override a cell with the <code>summary</code> object, <code>summaryRender(column, data)</code>, or a <code>summary-&lt;column key&gt;</code> slot. The first column without its own summary shows <code>summary-label</code> (default <code>Total</code>).
  </template>
  <gk-table show-summary :columns.prop="summaryColumns" :data.prop="rows"></gk-table>
</DemoCard>

<DemoCard title="Footer slot" :code="codes.footer">
  <template #description>
    Put pagination or other actions in the <code>footer</code> slot. It sits below the table, outside the scroll area, so it stays visible when <code>max-height</code> is set.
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

<DemoCard title="Playground">
  <template #description>
    Try combinations of props interactively.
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

| Prop | Type | Default |
|------|------|---------|
| `columns` | `GkTableColumn[]` | `[]` |
| `data` | `Record<string, unknown>[]` | `[]` |
| `rowKey` (attr `row-key`) | `string` | `'id'` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `stripe` | `boolean` | `false` |
| `bordered` | `boolean` | `false` |
| `maxHeight` (attr `max-height`) | `string` | `''` |
| `loading` | `boolean` | `false` |
| `loadingRows` (attr `loading-rows`) | `number` | `5` |
| `emptyText` (attr `empty-text`) | `string` | `'No data'` |
| `sortKey` (attr `sort-key`) | `string` | `''` |
| `sortOrder` (attr `sort-order`) | `'ascend' \| 'descend' \| ''` | `''` |
| `selectable` | `boolean` | `false` |
| `selectedKeys` (attr `selected-keys`) | `unknown[]` | `[]` |
| `isRowSelectable` | `(row, index) => boolean` | `undefined` |
| `selectAllLabel` (attr `select-all-label`) | `string` | `'Select all'` |
| `selectRowLabel` (attr `select-row-label`) | `string` | `'Select row'` |
| `highlightCurrent` (attr `highlight-current`) | `boolean` | `false` |
| `currentKey` (attr `current-key`) | `unknown` | `''` |
| `expandable` | `boolean` | `false` |
| `expandedKeys` (attr `expanded-keys`) | `unknown[]` | `[]` |
| `expandLabel` (attr `expand-label`) | `string` | `'Toggle row details'` |
| `expandRender` | `(row, index) => unknown` | `undefined` |
| `scrollX` (attr `scroll-x`) | `string` | `''` |
| `resizeLabel` (attr `resize-label`) | `string` | `'Resize column'` |
| `filters` | `Record<string, unknown[]>` | `{}` |
| `filterLabel` (attr `filter-label`) | `string` | `'Filter'` |
| `filterConfirmText` (attr `filter-confirm-text`) | `string` | `'OK'` |
| `filterResetText` (attr `filter-reset-text`) | `string` | `'Reset'` |
| `showSummary` (attr `show-summary`) | `boolean` | `false` |
| `summaryLabel` (attr `summary-label`) | `string` | `'Total'` |
| `summary` | `Record<string, unknown>` | `undefined` |
| `summaryRender` | `(column, data) => unknown` | `undefined` |

Keys (`selectedKeys`, `currentKey`, `expandedKeys`) are compared as strings, so `2` and `"2"` match. `sortKey`, `sortOrder`, `selectedKeys`, `expandedKeys` and `currentKey` are also updated by the table itself when the user interacts, so it works uncontrolled; set them from outside to control it. `selectAllLabel` and `selectRowLabel` are the `aria-label`s of the checkboxes.

`columns` and `data` accept JSON from the attribute; set them as properties for anything else. `rowKey` supports dotted paths and falls back to the row index when the field is missing. `maxHeight` is treated as pixels for plain numbers, otherwise as any CSS length. `loadingRows` is coerced with `Number()`; invalid values fall back to `5`.

### GkTableColumn

| Field | Type | Description |
|-------|------|-------------|
| `key` | `string` | Row field, or dotted path such as `owner.name` |
| `title` | `string` | Header text. Defaults to `key` |
| `width` | `number \| string` | Column width; numbers are pixels |
| `minWidth` | `number \| string` | Minimum column width |
| `align` | `'left' \| 'center' \| 'right'` | Text alignment for header and cells |
| `sortable` | `boolean` | Shows a sort button in the header |
| `resizable` | `boolean` | Adds a drag handle (and keyboard resizing) on the header edge. Use with `minWidth` |
| `fixed` | `'left' \| 'right'` | Pins the column while scrolling horizontally. Give it a `width` and keep it at an edge |
| `render` | `(row, index) => unknown` | Custom cell content: string, Lit template, or DOM node |
| `filters` | `{ text, value }[]` | Header filter options. Table does not filter `data` |
| `filterMultiple` | `boolean` | Allow several values. Default `true`; `false` allows one |
| `summary` | `'sum' \| 'count'` | Built-in summary when `show-summary` is set |

### Table Slots

| Name | Description |
|------|-------------|
| `cell-<columnKey>-<rowKey>` | Replaces one cell's content |
| `header-<columnKey>` | Replaces one header's content |
| `empty` | Replaces the empty state |
| `expand-<rowKey>` | Expanded content for one row (needs `expandable`) |
| `summary-<columnKey>` | Replaces one summary cell (needs `show-summary`) |
| `footer` | Content below the table, such as pagination |

Because a slot can only be used once, cell slots are per row. `null` and `undefined` values render as empty text.

### Table Events

| Event | Detail | Description |
|-------|--------|-------------|
| `sort-change` | `{ key: string \| null, order: 'ascend' \| 'descend' \| null }` | A sortable header was activated. `key` and `order` are `null` when sorting is cleared |
| `selection-change` | `{ selectedKeys: unknown[], selectedRows: Row[] }` | Selection changed. `selectedKeys` includes keys not in the current `data`; `selectedRows` only has rows that are |
| `expand-change` | `{ expandedKeys, row, index, key, expanded }` | A row was expanded or collapsed. `expandedKeys` is the full list; `expanded` is the new state of `row` |
| `column-resize` | `{ key, width }` | A column was resized (on release, or per key press). `width` is in px |
| `row-click` | `{ row, index, key }` | A row was clicked (or activated with Enter / Space when `highlight-current`) |
| `filter-change` | `{ key, values, filters }` | A column filter was confirmed or reset. `filters` is the full active map. Table does not change `data` |

All events bubble and are composed. The checkboxes' own `change` events are stopped inside the table.

### CSS Parts

| Part | Description |
|------|-------------|
| `wrapper` | Scroll container (also holds the border when `bordered`) |
| `table` | The `<table>` element |
| `head` | `<thead>` |
| `body` | `<tbody>` |
| `row` | Body rows |
| `th` | Header cells |
| `td` | Body cells |
| `empty` | Empty-state container |
| `selection` | Checkbox cells (also `th` / `td`) |
| `sort-button` | Header sort button |
| `sort-icon` | Sort arrows |
| `expand` | Expand toggle cells (also `th` / `td`) |
| `expand-button` | The toggle button |
| `expand-row` | The row holding expanded content |
| `resize-handle` | Column resize handle |
| `expand-content` | Padding wrapper inside the expanded row |
| `filter-button` | Header button that opens the filter panel |
| `summary` | The summary `<tfoot>` |
| `footer` | Wrapper around the `footer` slot |

### Accessibility

- Table uses native `table`, `th scope="col"`, and `td` elements, so screen readers announce rows and columns.
- `aria-busy="true"` is set on the host while `loading`.
- The header is sticky when `max-height` is set; the scroll container is a regular scrollable region.
- Sortable headers contain a real `<button>` and the `th` carries `aria-sort` (`ascending`, `descending`, or `none`).
- Checkboxes have `aria-label`s (`select-all-label`, `select-row-label`); the select-all box uses the `mixed` state when partially selected.
- Resize handles are focusable `role="separator"` elements with an `aria-label` and `aria-valuenow`; Left / Right Arrow resize by 10px (Shift: 40px).
- Rows that cannot be selected have a disabled checkbox.
- The expand toggle is a real `<button>` with `aria-expanded` and an `aria-label` (`expand-label`).
- With `selectable` or `highlight-current`, rows expose `aria-selected`. With `highlight-current`, rows are focusable and activate on Enter or Space.
- The filter button has `aria-haspopup="dialog"` and `aria-expanded`. The panel is a `dialog`. Escape closes it and returns focus to the button. Confirm and Reset are real buttons.
