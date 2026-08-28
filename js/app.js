// js/app.js — Logic cơ sở dữ liệu cầu thủ & đội hình eFootball Hub
import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";

// Khởi chạy theme và nav
initTheme();
initNav();

const gpFmt = new Intl.NumberFormat("vi-VN");
const numberFmt = new Intl.NumberFormat("vi-VN");

const DEFAULT_RECORDS = [
  { id: "EF-2607-101", trader: "Lionel Messi (Inter Miami)", category: "Tiền đạo", status: "dang-can", weight: 105, amount: 2500000, date: "2026-07-24" },
  { id: "EF-2607-102", trader: "Erling Haaland (Man City)", category: "Tiền đạo", status: "da-chot", weight: 103, amount: 2200000, date: "2026-07-23" },
  { id: "EF-2607-103", trader: "Kylian Mbappé (Real Madrid)", category: "Tiền đạo", status: "da-chot", weight: 104, amount: 2400000, date: "2026-07-22" },
  { id: "EF-2607-104", trader: "Patrick Vieira (Arsenal)", category: "Tiền vệ", status: "dang-can", weight: 104, amount: 2350000, date: "2026-07-21" },
  { id: "EF-2607-105", trader: "Ruud Gullit (AC Milan)", category: "Tiền vệ", status: "dang-can", weight: 104, amount: 2450000, date: "2026-07-20" },
  { id: "EF-2607-106", trader: "Jude Bellingham (Real Madrid)", category: "Tiền vệ", status: "da-chot", weight: 102, amount: 1950000, date: "2026-07-20" },
  { id: "EF-2607-107", trader: "Kevin De Bruyne (Man City)", category: "Tiền vệ", status: "da-thanh-toan", weight: 101, amount: 1800000, date: "2026-07-19" },
  { id: "EF-2607-108", trader: "Rodri (Man City)", category: "Tiền vệ", status: "da-chot", weight: 102, amount: 1900000, date: "2026-07-19" },
  { id: "EF-2607-109", trader: "Paolo Maldini (AC Milan)", category: "Hậu vệ", status: "dang-can", weight: 103, amount: 2300000, date: "2026-07-18" },
  { id: "EF-2607-110", trader: "Alessandro Nesta (Lazio)", category: "Hậu vệ", status: "dang-can", weight: 103, amount: 2250000, date: "2026-07-18" },
  { id: "EF-2607-111", trader: "Virgil van Dijk (Liverpool)", category: "Hậu vệ", status: "da-chot", weight: 101, amount: 1750000, date: "2026-07-17" },
  { id: "EF-2607-112", trader: "Thibaut Courtois (Real Madrid)", category: "Thủ môn", status: "da-chot", weight: 101, amount: 1600000, date: "2026-07-17" },
  { id: "EF-2607-113", trader: "Peter Schmeichel (Man United)", category: "Thủ môn", status: "dang-can", weight: 103, amount: 2100000, date: "2026-07-16" },
  { id: "EF-2607-114", trader: "Vinicius Jr (Real Madrid)", category: "Tiền đạo", status: "da-thanh-toan", weight: 101, amount: 1700000, date: "2026-07-16" },
  { id: "EF-2607-115", trader: "Cristiano Ronaldo (Al Nassr)", category: "Tiền đạo", status: "da-thanh-toan", weight: 100, amount: 1650000, date: "2026-07-15" },
  { id: "EF-2607-116", trader: "Neymar Jr (Santos)", category: "Tiền đạo", status: "dang-can", weight: 103, amount: 2200000, date: "2026-07-15" },
  { id: "EF-2607-117", trader: "Luka Modrić (Real Madrid)", category: "Tiền vệ", status: "da-thanh-toan", weight: 100, amount: 1500000, date: "2026-07-14" },
  { id: "EF-2607-118", trader: "Theo Hernández (AC Milan)", category: "Hậu vệ", status: "da-chot", weight: 101, amount: 1650000, date: "2026-07-14" },
  { id: "EF-2607-119", trader: "Kyle Walker (Man City)", category: "Hậu vệ", status: "da-thanh-toan", weight: 100, amount: 1450000, date: "2026-07-13" },
  { id: "EF-2607-120", trader: "Alisson Becker (Liverpool)", category: "Thủ môn", status: "da-thanh-toan", weight: 100, amount: 1400000, date: "2026-07-13" },
  { id: "EF-2607-121", trader: "Bukayo Saka (Arsenal)", category: "Tiền đạo", status: "da-thanh-toan", weight: 100, amount: 1550000, date: "2026-07-12" },
  { id: "EF-2607-122", trader: "Mohamed Salah (Liverpool)", category: "Tiền đạo", status: "da-chot", weight: 102, amount: 1850000, date: "2026-07-12" },
  { id: "EF-2607-123", trader: "Harry Kane (Bayern Munich)", category: "Tiền đạo", status: "da-thanh-toan", weight: 101, amount: 1750000, date: "2026-07-11" },
  { id: "EF-2607-124", trader: "Ruben Dias (Man City)", category: "Hậu vệ", status: "da-thanh-toan", weight: 100, amount: 1500000, date: "2026-07-11" }
];

let allRecords = [];
let activeRecord = null;

// Lấy dữ liệu từ localStorage, fetch file json, hoặc dùng dữ liệu tĩnh dự phòng
async function loadRecords() {
  const saved = localStorage.getItem("efootball_hub_records");
  if (saved) {
    try {
      allRecords = JSON.parse(saved);
    } catch (e) {
      allRecords = [...DEFAULT_RECORDS];
    }
  } else {
    try {
      const res = await fetch("./data/records.json");
      if (res.ok) {
        allRecords = await res.json();
      } else {
        allRecords = [...DEFAULT_RECORDS];
      }
    } catch (err) {
      // Khi mở dạng file:/// hoặc không có local server, dùng dữ liệu dự phòng ngay lập tức
      allRecords = [...DEFAULT_RECORDS];
    }
  }

  updateStats();
  renderRecords();
}

function saveRecords() {
  try {
    localStorage.setItem("efootball_hub_records", JSON.stringify(allRecords));
  } catch (e) {
    console.error("Không thể lưu localStorage", e);
  }
}

// Cập nhật thẻ thống kê
function updateStats() {
  const totalCount = allRecords.length;
  const totalWeight = allRecords.reduce((sum, r) => sum + (Number(r.weight) || 0), 0);
  const avgOvr = totalCount > 0 ? (totalWeight / totalCount).toFixed(1) : "0";
  const totalAmount = allRecords.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const epicCount = allRecords.filter((r) => r.status === "dang-can").length;

  const countEl = document.getElementById("stat-total-count");
  const weightEl = document.getElementById("stat-total-weight");
  const amountEl = document.getElementById("stat-total-amount");
  const pendingEl = document.getElementById("stat-pending-count");

  if (countEl) countEl.textContent = numberFmt.format(totalCount);
  if (weightEl) weightEl.textContent = `${avgOvr} OVR`;
  if (amountEl) amountEl.textContent = `${gpFmt.format(totalAmount)} GP`;
  if (pendingEl) pendingEl.textContent = numberFmt.format(epicCount);
}

// Lọc và sắp xếp
function getFilteredRecords() {
  const search = document.getElementById("search-input")?.value.toLowerCase().trim() || "";
  const category = document.getElementById("category-filter")?.value || "all";
  const status = document.getElementById("status-filter")?.value || "all";
  const sortBy = document.getElementById("sort-select")?.value || "ovr-desc";

  return allRecords
    .filter((r) => {
      const matchSearch =
        !search ||
        r.id.toLowerCase().includes(search) ||
        r.trader.toLowerCase().includes(search) ||
        r.category.toLowerCase().includes(search);
      const matchCategory = category === "all" || r.category === category;
      const matchStatus = status === "all" || r.status === status;
      return matchSearch && matchCategory && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === "ovr-desc" || sortBy === "weight-desc") return (b.weight || 0) - (a.weight || 0);
      if (sortBy === "ovr-asc" || sortBy === "weight-asc") return (a.weight || 0) - (b.weight || 0);
      if (sortBy === "amount-desc") return (b.amount || 0) - (a.amount || 0);
      if (sortBy === "amount-asc") return (a.amount || 0) - (b.amount || 0);
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      return 0;
    });
}

// Render bảng thẻ cầu thủ
function renderRecords() {
  const tbody = document.getElementById("records-tbody");
  const emptyState = document.getElementById("empty-state");
  if (!tbody) return;

  const filtered = getFilteredRecords();

  if (filtered.length === 0) {
    tbody.innerHTML = "";
    emptyState?.classList.remove("hidden");
    return;
  }

  emptyState?.classList.add("hidden");

  tbody.innerHTML = filtered
    .map((record) => {
      let statusBadge = "";
      if (record.status === "dang-can") {
        statusBadge = `<span class="badge border border-amber-500 bg-amber-500/10 text-amber-500 dark:text-amber-400 font-mono text-[10px] uppercase tracking-wider">Epic Boost</span>`;
      } else if (record.status === "da-chot") {
        statusBadge = `<span class="badge border border-brand-600 bg-brand-600/10 text-brand-600 dark:text-brand-300 font-mono text-[10px] uppercase tracking-wider">Show Time</span>`;
      } else {
        statusBadge = `<span class="badge border border-line bg-surface-alt text-ink font-mono text-[10px] uppercase tracking-wider">Highlight</span>`;
      }

      return `
      <tr class="hover:bg-surface-alt transition-colors duration-150 cursor-pointer" data-record-id="${record.id}">
        <td class="px-5 py-4 font-mono font-bold text-xs text-brand-600 dark:text-brand-300">${record.id}</td>
        <td class="px-5 py-4 font-medium text-ink flex items-center gap-2">
          <span class="grid h-6 w-6 place-items-center bg-surface-alt border border-line text-[10px] font-mono font-bold">⚽</span>
          <span>${record.trader}</span>
        </td>
        <td class="px-5 py-4 text-muted">${record.category}</td>
        <td class="px-5 py-4 text-right font-mono font-bold text-accent-500 dark:text-accent-400">${record.weight} OVR</td>
        <td class="px-5 py-4 text-right font-mono font-medium text-ink">${gpFmt.format(record.amount)} GP</td>
        <td class="px-5 py-4">${statusBadge}</td>
        <td class="px-5 py-4 text-center">
          <button type="button" class="btn btn-secondary text-[10px] uppercase tracking-wider font-mono py-1 px-2.5 btn-view-detail" data-id="${record.id}">
            Chi tiết
          </button>
        </td>
      </tr>
    `;
    })
    .join("");

  // Thêm sự kiện click xem chi tiết
  tbody.querySelectorAll("tr").forEach((row) => {
    row.addEventListener("click", (e) => {
      const id = row.getAttribute("data-record-id");
      if (id) showDetail(id);
    });
  });
}

// Hiển thị modal chi tiết thẻ cầu thủ
function showDetail(id) {
  const record = allRecords.find((r) => r.id === id);
  if (!record) return;

  activeRecord = record;

  const modal = document.getElementById("modal-chi-tiet");
  const detailId = document.getElementById("detail-id");
  const detailTrader = document.getElementById("detail-trader");
  const detailCategory = document.getElementById("detail-category");
  const detailWeight = document.getElementById("detail-weight");
  const detailUnitPrice = document.getElementById("detail-unit-price");
  const detailAmount = document.getElementById("detail-amount");
  const detailDate = document.getElementById("detail-date");
  const detailBadge = document.getElementById("detail-badge");

  if (detailId) detailId.textContent = record.id;
  if (detailTrader) detailTrader.textContent = record.trader;
  if (detailCategory) detailCategory.textContent = record.category;
  if (detailWeight) detailWeight.textContent = `${record.weight} OVR (Max)`;
  if (detailDate) detailDate.textContent = record.date;
  if (detailAmount) detailAmount.textContent = `${gpFmt.format(record.amount)} GP`;

  // Điểm cộng Progression ước tính
  const pts = Math.max(8, (record.weight - 84) * 4);
  if (detailUnitPrice) detailUnitPrice.textContent = `${pts} Points (Boost +2)`;

  if (detailBadge) {
    if (record.status === "dang-can") {
      detailBadge.textContent = "Epic Boost";
      detailBadge.className = "badge border border-amber-500 bg-amber-500/10 text-amber-500 dark:text-amber-400 font-mono text-[10px] uppercase tracking-wider";
    } else if (record.status === "da-chot") {
      detailBadge.textContent = "Show Time";
      detailBadge.className = "badge border border-brand-600 bg-brand-600/10 text-brand-600 dark:text-brand-300 font-mono text-[10px] uppercase tracking-wider";
    } else {
      detailBadge.textContent = "Highlight";
      detailBadge.className = "badge border border-line bg-surface-alt text-ink font-mono text-[10px] uppercase tracking-wider";
    }
  }

  modal?.classList.remove("hidden");
}

function hideDetail() {
  document.getElementById("modal-chi-tiet")?.classList.add("hidden");
  activeRecord = null;
}

// Modal tạo thẻ / thêm cầu thủ mới
function openNewModal() {
  const modal = document.getElementById("modal-tao-phieu");
  const idInput = document.getElementById("new-id");
  const dateInput = document.getElementById("new-date");

  // Tạo mã thẻ: EF-DDMM-xxx
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const nextNum = 101 + allRecords.length;
  const newId = `EF-${day}${month}-${nextNum}`;

  if (idInput) idInput.value = newId;
  if (dateInput) dateInput.value = now.toISOString().split("T")[0];

  updatePreviewCalc();
  modal?.classList.remove("hidden");
}

function closeNewModal() {
  document.getElementById("modal-tao-phieu")?.classList.add("hidden");
  document.getElementById("form-new-record")?.reset();
}

function updatePreviewCalc() {
  const baseOvr = Number(document.getElementById("new-weight")?.value || 90);
  const boostPoints = Number(document.getElementById("new-tare")?.value || 0);
  const gpValue = Number(document.getElementById("new-price-per-kg")?.value || 1500000);

  const maxOvr = baseOvr + boostPoints;

  const preview = document.getElementById("preview-calc");
  if (preview) {
    preview.textContent = `Chỉ số Max: ${maxOvr} OVR | Định giá: ${gpFmt.format(gpValue)} GP`;
  }
}

// Xuất file CSV
function exportCsv() {
  const filtered = getFilteredRecords();
  const headers = ["Mã thẻ", "Cầu thủ & CLB", "Vị trí", "Chỉ số OVR", "Định giá (GP)", "Phân loại thẻ", "Ngày cập nhật"];

  const rows = filtered.map((r) => [
    `"${r.id}"`,
    `"${r.trader.replace(/"/g, '""')}"`,
    `"${r.category}"`,
    r.weight,
    r.amount,
    `"${r.status === "dang-can" ? "Epic Boost" : r.status === "da-chot" ? "Show Time" : "Highlight"}"`,
    `"${r.date}"`,
  ]);

  const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((row) => row.join(","))].join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `efootball-hub-database-${new Date().toISOString().split("T")[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Đăng ký các sự kiện
document.addEventListener("DOMContentLoaded", () => {
  loadRecords();

  // Tìm kiếm và bộ lọc
  document.getElementById("search-input")?.addEventListener("input", renderRecords);
  document.getElementById("category-filter")?.addEventListener("change", renderRecords);
  document.getElementById("status-filter")?.addEventListener("change", renderRecords);
  document.getElementById("sort-select")?.addEventListener("change", renderRecords);

  // Xuất file
  document.getElementById("btn-export-csv")?.addEventListener("click", exportCsv);

  // Modal tạo thẻ
  document.getElementById("btn-tao-phieu")?.addEventListener("click", openNewModal);
  document.getElementById("btn-close-modal")?.addEventListener("click", closeNewModal);
  document.getElementById("btn-cancel-modal")?.addEventListener("click", closeNewModal);

  // Tính xem trước
  document.getElementById("new-weight")?.addEventListener("input", updatePreviewCalc);
  document.getElementById("new-tare")?.addEventListener("input", updatePreviewCalc);
  document.getElementById("new-price-per-kg")?.addEventListener("input", updatePreviewCalc);

  // Submit cầu thủ mới
  document.getElementById("form-new-record")?.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = document.getElementById("new-id")?.value;
    const trader = document.getElementById("new-trader")?.value.trim();
    const category = document.getElementById("new-category")?.value;
    const status = document.getElementById("new-status")?.value;
    const date = document.getElementById("new-date")?.value;
    const baseOvr = Number(document.getElementById("new-weight")?.value || 90);
    const boostPoints = Number(document.getElementById("new-tare")?.value || 0);
    const gpValue = Number(document.getElementById("new-price-per-kg")?.value || 1500000);

    const maxOvr = baseOvr + boostPoints;

    if (!trader || maxOvr <= 0) return;

    const newRecord = {
      id,
      trader,
      category,
      status,
      weight: maxOvr,
      amount: gpValue,
      date,
    };

    allRecords.unshift(newRecord);
    saveRecords();
    updateStats();
    renderRecords();
    closeNewModal();
  });

  // Modal chi tiết
  document.getElementById("btn-close-ticket")?.addEventListener("click", hideDetail);
  document.getElementById("modal-chi-tiet")?.addEventListener("click", (e) => {
    if (e.target === e.currentTarget) hideDetail();
  });

  document.getElementById("btn-print-ticket")?.addEventListener("click", () => {
    window.print();
  });
});

// Chạy load ngay
loadRecords();
