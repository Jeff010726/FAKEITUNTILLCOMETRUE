const STORAGE_KEY = "campaign-console-state-v1";

const makeId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const initialState = {
  activeEntity: "campaigns",
  account: {
    name: "1572252396550410",
    id: "(1572252396550410)"
  },
  campaigns: [
    {
      id: makeId(),
      name: "深圳市星河数字有限公司 - 宠物用品组 #5",
      enabled: false,
      delivery: "已关闭",
      action: "—",
      attribution: "点击后7天...",
      results: "2,585",
      reach: "83,543",
      frequency: "1.39",
      costPerResult: "$0.33",
      budget: "使用广告组预算",
      spent: "$847.94",
      endDate: "长期",
      impressions: "115,838",
      cpm: "$7.32",
      linkClicks: "2,585",
      cpc: "$0.33"
    },
    {
      id: makeId(),
      name: "深圳市星河数字有限公司 - 宠物用品组 #4",
      enabled: false,
      delivery: "已关闭",
      action: "—",
      attribution: "点击后7天...",
      results: "12",
      reach: "144",
      frequency: "1.10",
      costPerResult: "$0.70",
      budget: "$25.00 / 每日",
      spent: "$8.41",
      endDate: "2025年7月",
      impressions: "158",
      cpm: "$53.23",
      linkClicks: "12",
      cpc: "$0.70"
    },
    {
      id: makeId(),
      name: "深圳市星河数字有限公司 - 宠物用品组 #3",
      enabled: false,
      delivery: "已关闭",
      action: "—",
      attribution: "点击后7天...",
      results: "32",
      reach: "286",
      frequency: "1.07",
      costPerResult: "$2.98",
      budget: "$210.00 / 每日",
      spent: "$95.25",
      endDate: "长期",
      impressions: "305",
      cpm: "$312.30",
      linkClicks: "32",
      cpc: "$2.98"
    },
    {
      id: makeId(),
      name: "深圳市星河数字有限公司 - 宠物用品组 #2",
      enabled: false,
      delivery: "已关闭",
      action: "—",
      attribution: "点击后7天...",
      results: "38",
      reach: "483",
      frequency: "1.11",
      costPerResult: "$2.41",
      budget: "$210.00 / 每日",
      spent: "$91.73",
      endDate: "长期",
      impressions: "537",
      cpm: "$170.82",
      linkClicks: "38",
      cpc: "$2.41"
    },
    {
      id: makeId(),
      name: "深圳市星河数字有限公司 - 宠物用品组 #1",
      enabled: true,
      delivery: "已完成",
      action: "—",
      attribution: "点击后7天...",
      results: "2,914",
      reach: "105,073",
      frequency: "1.81",
      costPerResult: "$0.33",
      budget: "使用广告组预算",
      spent: "$973.74",
      endDate: "2025年10月",
      impressions: "190,459",
      cpm: "$5.11",
      linkClicks: "2,914",
      cpc: "$0.33"
    }
  ],
  adSets: [
    {
      id: makeId(),
      name: "宠物用品 · 广泛兴趣测试",
      enabled: true,
      delivery: "投放中",
      action: "7天内最多转化",
      attribution: "点击后7天",
      results: "584",
      reach: "19,554",
      frequency: "1.62",
      costPerResult: "$0.41",
      budget: "$120.00 / 每日",
      spent: "$238.44",
      endDate: "长期",
      impressions: "31,786",
      cpm: "$7.50",
      linkClicks: "584",
      cpc: "$0.41"
    },
    {
      id: makeId(),
      name: "宠物用品 · 重定向 14 天",
      enabled: false,
      delivery: "已关闭",
      action: "最低成本",
      attribution: "点击后7天",
      results: "96",
      reach: "3,905",
      frequency: "1.17",
      costPerResult: "$0.58",
      budget: "$35.00 / 每日",
      spent: "$55.64",
      endDate: "长期",
      impressions: "4,569",
      cpm: "$12.18",
      linkClicks: "96",
      cpc: "$0.58"
    }
  ],
  ads: [
    {
      id: makeId(),
      name: "宠物用品视频素材 A",
      enabled: true,
      delivery: "投放中",
      action: "视频 + 商品卡",
      attribution: "点击后7天",
      results: "302",
      reach: "11,430",
      frequency: "1.46",
      costPerResult: "$0.36",
      budget: "继承广告组",
      spent: "$108.72",
      endDate: "长期",
      impressions: "16,691",
      cpm: "$6.51",
      linkClicks: "302",
      cpc: "$0.36"
    },
    {
      id: makeId(),
      name: "宠物用品轮播素材 B",
      enabled: false,
      delivery: "草稿",
      action: "轮播图",
      attribution: "点击后1天",
      results: "—",
      reach: "—",
      frequency: "—",
      costPerResult: "—",
      budget: "继承广告组",
      spent: "$0.00",
      endDate: "长期",
      impressions: "0",
      cpm: "—",
      linkClicks: "0",
      cpc: "—"
    }
  ]
};

const entityLabels = {
  campaigns: "广告系列",
  adSets: "广告组",
  ads: "广告"
};

const fields = [
  { key: "name", label: "名称", full: true },
  { key: "delivery", label: "投放" },
  { key: "action", label: "操作" },
  { key: "attribution", label: "归因设置" },
  { key: "results", label: "成效" },
  { key: "reach", label: "覆盖人数" },
  { key: "frequency", label: "频次" },
  { key: "costPerResult", label: "单次成效费用" },
  { key: "budget", label: "预算" },
  { key: "spent", label: "已花费金额" },
  { key: "endDate", label: "结束日" },
  { key: "impressions", label: "展示次数" },
  { key: "cpm", label: "千次展示费用" },
  { key: "linkClicks", label: "链接点击量" },
  { key: "cpc", label: "单次链接点击费用" }
];

const state = loadState();
let selectedIds = new Set();
let currentEditId = null;
let currentMode = "edit";

const tableBody = document.querySelector("#tableBody");
const rowCountLabel = document.querySelector("#rowCountLabel");
const accountNameDisplay = document.querySelector("#accountNameDisplay");
const accountIdDisplay = document.querySelector("#accountIdDisplay");
const accountChip = document.querySelector("#accountChip");
const searchInput = document.querySelector("#searchInput");
const entityTabs = [...document.querySelectorAll(".entity-tab")];
const createRowBtn = document.querySelector("#createRowBtn");
const createPrimaryBtn = document.querySelector("#createPrimaryBtn");
const duplicateRowBtn = document.querySelector("#duplicateRowBtn");
const editRowBtn = document.querySelector("#editRowBtn");
const selectAll = document.querySelector("#selectAll");
const modal = document.querySelector("#editorModal");
const modalBackdrop = document.querySelector("#modalBackdrop");
const modalTitle = document.querySelector("#modalTitle");
const editorFields = document.querySelector("#editorFields");
const editorForm = document.querySelector("#editorForm");
const closeModalBtn = document.querySelector("#closeModalBtn");
const cancelEditBtn = document.querySelector("#cancelEditBtn");

bindEvents();
render();

function bindEvents() {
  entityTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeEntity = tab.dataset.entity;
      selectedIds = new Set();
      persist();
      render();
    });
  });

  searchInput.addEventListener("input", render);
  accountChip.addEventListener("click", openAccountEditor);
  createPrimaryBtn.addEventListener("click", openAccountEditor);
  createRowBtn.addEventListener("click", () => openRowEditor("create"));
  duplicateRowBtn.addEventListener("click", duplicateSelected);
  editRowBtn.addEventListener("click", editSelected);
  selectAll.addEventListener("change", handleSelectAll);

  tableBody.addEventListener("click", (event) => {
    const toggleButton = event.target.closest("[data-action='toggle-enabled']");
    const nameButton = event.target.closest("[data-action='edit-name']");

    if (toggleButton) {
      toggleEnabled(toggleButton.dataset.id);
      return;
    }

    if (nameButton) {
      openRowEditor("edit", nameButton.dataset.id);
    }
  });

  tableBody.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-action='select-row']");
    if (checkbox) {
      toggleRowSelection(checkbox.dataset.id, checkbox.checked);
    }
  });

  closeModalBtn.addEventListener("click", closeModal);
  cancelEditBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  editorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(editorForm);

    if (currentMode === "account") {
      state.account.name = String(formData.get("accountName") || "").trim() || state.account.name;
      state.account.id = String(formData.get("accountId") || "").trim() || state.account.id;
      persist();
      closeModal();
      render();
      return;
    }

    const payload = Object.fromEntries(formData.entries());
    payload.enabled = formData.get("enabled") === "on";
    saveRow(payload);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function render() {
  accountNameDisplay.textContent = state.account.name;
  accountIdDisplay.textContent = state.account.id;

  entityTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.entity === state.activeEntity);
  });

  const rows = getFilteredRows();
  const label = entityLabels[state.activeEntity];
  rowCountLabel.textContent = `${rows.length} 个${label}的成效`;
  createRowBtn.textContent = state.activeEntity === "adSets" ? "+ 创建广告组" : `+ 创建${label}`;

  tableBody.innerHTML = rows
    .map(
      (row) => `
        <tr class="${selectedIds.has(row.id) ? "selected" : ""}">
          <td class="check-col">
            <input data-action="select-row" data-id="${row.id}" type="checkbox" ${selectedIds.has(row.id) ? "checked" : ""} />
          </td>
          <td class="toggle-col">
            <button class="toggle ${row.enabled ? "on" : ""}" data-action="toggle-enabled" data-id="${row.id}" type="button" aria-label="切换状态"></button>
          </td>
          <td class="name-cell">
            <button class="name-button" data-action="edit-name" data-id="${row.id}" type="button">${escapeHtml(row.name)}</button>
          </td>
          <td><span class="status-pill">${escapeHtml(row.delivery)}</span></td>
          <td>${escapeHtml(row.action)}</td>
          <td>${escapeHtml(row.attribution)}</td>
          <td>${escapeHtml(row.results)}</td>
          <td>${escapeHtml(row.reach)}</td>
          <td>${escapeHtml(row.frequency)}</td>
          <td>${escapeHtml(row.costPerResult)}</td>
          <td>${escapeHtml(row.budget)}</td>
          <td>${escapeHtml(row.spent)}</td>
          <td>${escapeHtml(row.endDate)}</td>
          <td>${escapeHtml(row.impressions)}</td>
          <td>${escapeHtml(row.cpm)}</td>
          <td>${escapeHtml(row.linkClicks)}</td>
          <td>${escapeHtml(row.cpc)}</td>
        </tr>
      `
    )
    .join("");

  const activeRows = state[state.activeEntity];
  selectAll.checked = activeRows.length > 0 && selectedIds.size === activeRows.length;
}

function getFilteredRows() {
  const keyword = searchInput.value.trim().toLowerCase();
  const rows = state[state.activeEntity] || [];
  if (!keyword) return rows;
  return rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(keyword)));
}

function handleSelectAll() {
  const rows = state[state.activeEntity];
  selectedIds = selectAll.checked ? new Set(rows.map((row) => row.id)) : new Set();
  render();
}

function toggleRowSelection(id, checked) {
  if (checked) selectedIds.add(id);
  else selectedIds.delete(id);
  render();
}

function toggleEnabled(id) {
  const rows = state[state.activeEntity];
  const row = rows.find((item) => item.id === id);
  if (!row) return;
  row.enabled = !row.enabled;
  row.delivery = row.enabled ? "投放中" : row.delivery === "草稿" ? "草稿" : "已关闭";
  persist();
  render();
}

function editSelected() {
  const [firstId] = [...selectedIds];
  openRowEditor("edit", firstId || state[state.activeEntity][0]?.id);
}

function duplicateSelected() {
  const rows = state[state.activeEntity];
  const selected = rows.filter((row) => selectedIds.has(row.id));
  if (!selected.length) return;

  const copies = selected.map((row, index) => ({
    ...row,
    id: makeId(),
    name: `${row.name} - 副本${selected.length > 1 ? ` ${index + 1}` : ""}`.trim(),
    delivery: "草稿",
    enabled: false,
    spent: "$0.00",
    impressions: "0",
    linkClicks: "0",
    results: "—",
    reach: "—",
    frequency: "—",
    costPerResult: "—",
    cpm: "—",
    cpc: "—"
  }));

  state[state.activeEntity].unshift(...copies);
  selectedIds = new Set(copies.map((row) => row.id));
  persist();
  render();
}

function openAccountEditor() {
  currentMode = "account";
  currentEditId = null;
  modalTitle.textContent = "编辑广告账户";
  editorFields.innerHTML = `
    <div class="field full">
      <label for="accountName">广告账户名称</label>
      <input id="accountName" name="accountName" type="text" value="${escapeAttr(state.account.name)}" />
    </div>
    <div class="field full">
      <label for="accountId">广告账户 ID / 显示编号</label>
      <input id="accountId" name="accountId" type="text" value="${escapeAttr(state.account.id)}" />
    </div>
  `;
  openModal();
}

function openRowEditor(mode, id) {
  currentMode = mode;
  currentEditId = id || null;
  const label = entityLabels[state.activeEntity];
  const existing = id ? state[state.activeEntity].find((row) => row.id === id) : null;
  const draft = existing || createBlankRow();

  modalTitle.textContent = mode === "create" ? `新建${label}` : `编辑${label}`;
  editorFields.innerHTML = `
    <div class="field full">
      <label for="enabled">开启状态</label>
      <input id="enabled" name="enabled" type="checkbox" ${draft.enabled ? "checked" : ""} />
    </div>
    ${fields
      .map(
        (field) => `
          <div class="field ${field.full ? "full" : ""}">
            <label for="${field.key}">${field.label}</label>
            <input id="${field.key}" name="${field.key}" type="text" value="${escapeAttr(draft[field.key] ?? "")}" />
          </div>
        `
      )
      .join("")}
  `;
  openModal();
}

function saveRow(payload) {
  const rows = state[state.activeEntity];
  const sanitized = { ...payload };

  fields.forEach((field) => {
    sanitized[field.key] = String(payload[field.key] || "").trim() || "—";
  });

  if (currentMode === "create") {
    rows.unshift({
      id: makeId(),
      ...sanitized,
      enabled: Boolean(payload.enabled),
      delivery: sanitized.delivery === "—" ? (payload.enabled ? "投放中" : "草稿") : sanitized.delivery
    });
  } else {
    const index = rows.findIndex((row) => row.id === currentEditId);
    if (index >= 0) {
      rows[index] = {
        ...rows[index],
        ...sanitized,
        enabled: Boolean(payload.enabled)
      };
    }
  }

  persist();
  closeModal();
  render();
}

function createBlankRow() {
  return {
    enabled: true,
    name: `新${entityLabels[state.activeEntity]} ${new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`,
    delivery: "草稿",
    action: "最低成本",
    attribution: "点击后7天",
    results: "—",
    reach: "—",
    frequency: "—",
    costPerResult: "—",
    budget: "$50.00 / 每日",
    spent: "$0.00",
    endDate: "长期",
    impressions: "0",
    cpm: "—",
    linkClicks: "0",
    cpc: "—"
  };
}

function openModal() {
  modal.classList.remove("hidden");
  modalBackdrop.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
  modalBackdrop.classList.add("hidden");
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return clone(initialState);
  try {
    const parsed = JSON.parse(saved);
    return { ...clone(initialState), ...parsed };
  } catch {
    return clone(initialState);
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
