(() => {
  // js/theme.js
  var KEY = "theme";
  function initTheme() {
    const btn = document.getElementById("nut-nen-toi");
    if (!btn) return;
    const root = document.documentElement;
    const isDark = () => root.classList.contains("dark");
    function sync() {
      const dark = isDark();
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Chuy\u1EC3n sang n\u1EC1n s\xE1ng" : "Chuy\u1EC3n sang n\u1EC1n t\u1ED1i");
    }
    sync();
    btn.addEventListener("click", () => {
      root.classList.toggle("dark");
      localStorage.setItem(KEY, isDark() ? "dark" : "light");
      sync();
    });
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    if (media && typeof media.addEventListener === "function") {
      media.addEventListener("change", (e) => {
        if (!localStorage.getItem(KEY)) {
          root.classList.toggle("dark", e.matches);
          sync();
        }
      });
    }
  }

  // js/nav.js
  function initNav() {
    const toggle = document.querySelector('[aria-controls="nav-mobile"]');
    const menu = document.getElementById("nav-mobile");
    if (!toggle || !menu) return;
    function setOpen(open) {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "\u0110\xF3ng menu" : "M\u1EDF menu");
      document.body.classList.toggle("overflow-hidden", open);
    }
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    toggle.addEventListener("click", () => {
      setOpen(!isOpen());
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (isOpen() && !e.target.closest("header")) {
        setOpen(false);
      }
    });
    const mql = window.matchMedia("(min-width: 1024px)");
    mql.addEventListener("change", (e) => {
      if (e.matches && isOpen()) {
        setOpen(false);
      }
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (isOpen()) setOpen(false);
      });
    });
  }

  // js/app.js
  initTheme();
  initNav();
  var gpFmt = new Intl.NumberFormat("vi-VN");
  var numberFmt = new Intl.NumberFormat("vi-VN");
  var DEFAULT_RECORDS = [
    { id: "EF-2607-101", trader: "Lionel Messi (Inter Miami)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "dang-can", weight: 105, amount: 25e5, date: "2026-07-24" },
    { id: "EF-2607-102", trader: "Erling Haaland (Man City)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-chot", weight: 103, amount: 22e5, date: "2026-07-23" },
    { id: "EF-2607-103", trader: "Kylian Mbapp\xE9 (Real Madrid)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-chot", weight: 104, amount: 24e5, date: "2026-07-22" },
    { id: "EF-2607-104", trader: "Patrick Vieira (Arsenal)", category: "Ti\u1EC1n v\u1EC7", status: "dang-can", weight: 104, amount: 235e4, date: "2026-07-21" },
    { id: "EF-2607-105", trader: "Ruud Gullit (AC Milan)", category: "Ti\u1EC1n v\u1EC7", status: "dang-can", weight: 104, amount: 245e4, date: "2026-07-20" },
    { id: "EF-2607-106", trader: "Jude Bellingham (Real Madrid)", category: "Ti\u1EC1n v\u1EC7", status: "da-chot", weight: 102, amount: 195e4, date: "2026-07-20" },
    { id: "EF-2607-107", trader: "Kevin De Bruyne (Man City)", category: "Ti\u1EC1n v\u1EC7", status: "da-thanh-toan", weight: 101, amount: 18e5, date: "2026-07-19" },
    { id: "EF-2607-108", trader: "Rodri (Man City)", category: "Ti\u1EC1n v\u1EC7", status: "da-chot", weight: 102, amount: 19e5, date: "2026-07-19" },
    { id: "EF-2607-109", trader: "Paolo Maldini (AC Milan)", category: "H\u1EADu v\u1EC7", status: "dang-can", weight: 103, amount: 23e5, date: "2026-07-18" },
    { id: "EF-2607-110", trader: "Alessandro Nesta (Lazio)", category: "H\u1EADu v\u1EC7", status: "dang-can", weight: 103, amount: 225e4, date: "2026-07-18" },
    { id: "EF-2607-111", trader: "Virgil van Dijk (Liverpool)", category: "H\u1EADu v\u1EC7", status: "da-chot", weight: 101, amount: 175e4, date: "2026-07-17" },
    { id: "EF-2607-112", trader: "Thibaut Courtois (Real Madrid)", category: "Th\u1EE7 m\xF4n", status: "da-chot", weight: 101, amount: 16e5, date: "2026-07-17" },
    { id: "EF-2607-113", trader: "Peter Schmeichel (Man United)", category: "Th\u1EE7 m\xF4n", status: "dang-can", weight: 103, amount: 21e5, date: "2026-07-16" },
    { id: "EF-2607-114", trader: "Vinicius Jr (Real Madrid)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-thanh-toan", weight: 101, amount: 17e5, date: "2026-07-16" },
    { id: "EF-2607-115", trader: "Cristiano Ronaldo (Al Nassr)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-thanh-toan", weight: 100, amount: 165e4, date: "2026-07-15" },
    { id: "EF-2607-116", trader: "Neymar Jr (Santos)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "dang-can", weight: 103, amount: 22e5, date: "2026-07-15" },
    { id: "EF-2607-117", trader: "Luka Modri\u0107 (Real Madrid)", category: "Ti\u1EC1n v\u1EC7", status: "da-thanh-toan", weight: 100, amount: 15e5, date: "2026-07-14" },
    { id: "EF-2607-118", trader: "Theo Hern\xE1ndez (AC Milan)", category: "H\u1EADu v\u1EC7", status: "da-chot", weight: 101, amount: 165e4, date: "2026-07-14" },
    { id: "EF-2607-119", trader: "Kyle Walker (Man City)", category: "H\u1EADu v\u1EC7", status: "da-thanh-toan", weight: 100, amount: 145e4, date: "2026-07-13" },
    { id: "EF-2607-120", trader: "Alisson Becker (Liverpool)", category: "Th\u1EE7 m\xF4n", status: "da-thanh-toan", weight: 100, amount: 14e5, date: "2026-07-13" },
    { id: "EF-2607-121", trader: "Bukayo Saka (Arsenal)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-thanh-toan", weight: 100, amount: 155e4, date: "2026-07-12" },
    { id: "EF-2607-122", trader: "Mohamed Salah (Liverpool)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-chot", weight: 102, amount: 185e4, date: "2026-07-12" },
    { id: "EF-2607-123", trader: "Harry Kane (Bayern Munich)", category: "Ti\u1EC1n \u0111\u1EA1o", status: "da-thanh-toan", weight: 101, amount: 175e4, date: "2026-07-11" },
    { id: "EF-2607-124", trader: "Ruben Dias (Man City)", category: "H\u1EADu v\u1EC7", status: "da-thanh-toan", weight: 100, amount: 15e5, date: "2026-07-11" }
  ];
  var allRecords = [];
  var activeRecord = null;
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
      console.error("Kh\xF4ng th\u1EC3 l\u01B0u localStorage", e);
    }
  }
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
  function getFilteredRecords() {
    const search = document.getElementById("search-input")?.value.toLowerCase().trim() || "";
    const category = document.getElementById("category-filter")?.value || "all";
    const status = document.getElementById("status-filter")?.value || "all";
    const sortBy = document.getElementById("sort-select")?.value || "ovr-desc";
    return allRecords.filter((r) => {
      const matchSearch = !search || r.id.toLowerCase().includes(search) || r.trader.toLowerCase().includes(search) || r.category.toLowerCase().includes(search);
      const matchCategory = category === "all" || r.category === category;
      const matchStatus = status === "all" || r.status === status;
      return matchSearch && matchCategory && matchStatus;
    }).sort((a, b) => {
      if (sortBy === "ovr-desc" || sortBy === "weight-desc") return (b.weight || 0) - (a.weight || 0);
      if (sortBy === "ovr-asc" || sortBy === "weight-asc") return (a.weight || 0) - (b.weight || 0);
      if (sortBy === "amount-desc") return (b.amount || 0) - (a.amount || 0);
      if (sortBy === "amount-asc") return (a.amount || 0) - (b.amount || 0);
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      return 0;
    });
  }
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
    tbody.innerHTML = filtered.map((record) => {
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
          <span class="grid h-6 w-6 place-items-center bg-surface-alt border border-line text-[10px] font-mono font-bold">\u26BD</span>
          <span>${record.trader}</span>
        </td>
        <td class="px-5 py-4 text-muted">${record.category}</td>
        <td class="px-5 py-4 text-right font-mono font-bold text-accent-500 dark:text-accent-400">${record.weight} OVR</td>
        <td class="px-5 py-4 text-right font-mono font-medium text-ink">${gpFmt.format(record.amount)} GP</td>
        <td class="px-5 py-4">${statusBadge}</td>
        <td class="px-5 py-4 text-center">
          <button type="button" class="btn btn-secondary text-[10px] uppercase tracking-wider font-mono py-1 px-2.5 btn-view-detail" data-id="${record.id}">
            Chi ti\u1EBFt
          </button>
        </td>
      </tr>
    `;
    }).join("");
    tbody.querySelectorAll("tr").forEach((row) => {
      row.addEventListener("click", (e) => {
        const id = row.getAttribute("data-record-id");
        if (id) showDetail(id);
      });
    });
  }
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
  function openNewModal() {
    const modal = document.getElementById("modal-tao-phieu");
    const idInput = document.getElementById("new-id");
    const dateInput = document.getElementById("new-date");
    const now = /* @__PURE__ */ new Date();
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
    const gpValue = Number(document.getElementById("new-price-per-kg")?.value || 15e5);
    const maxOvr = baseOvr + boostPoints;
    const preview = document.getElementById("preview-calc");
    if (preview) {
      preview.textContent = `Ch\u1EC9 s\u1ED1 Max: ${maxOvr} OVR | \u0110\u1ECBnh gi\xE1: ${gpFmt.format(gpValue)} GP`;
    }
  }
  function exportCsv() {
    const filtered = getFilteredRecords();
    const headers = ["M\xE3 th\u1EBB", "C\u1EA7u th\u1EE7 & CLB", "V\u1ECB tr\xED", "Ch\u1EC9 s\u1ED1 OVR", "\u0110\u1ECBnh gi\xE1 (GP)", "Ph\xE2n lo\u1EA1i th\u1EBB", "Ng\xE0y c\u1EADp nh\u1EADt"];
    const rows = filtered.map((r) => [
      `"${r.id}"`,
      `"${r.trader.replace(/"/g, '""')}"`,
      `"${r.category}"`,
      r.weight,
      r.amount,
      `"${r.status === "dang-can" ? "Epic Boost" : r.status === "da-chot" ? "Show Time" : "Highlight"}"`,
      `"${r.date}"`
    ]);
    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((row) => row.join(","))].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `efootball-hub-database-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  document.addEventListener("DOMContentLoaded", () => {
    loadRecords();
    document.getElementById("search-input")?.addEventListener("input", renderRecords);
    document.getElementById("category-filter")?.addEventListener("change", renderRecords);
    document.getElementById("status-filter")?.addEventListener("change", renderRecords);
    document.getElementById("sort-select")?.addEventListener("change", renderRecords);
    document.getElementById("btn-export-csv")?.addEventListener("click", exportCsv);
    document.getElementById("btn-tao-phieu")?.addEventListener("click", openNewModal);
    document.getElementById("btn-close-modal")?.addEventListener("click", closeNewModal);
    document.getElementById("btn-cancel-modal")?.addEventListener("click", closeNewModal);
    document.getElementById("new-weight")?.addEventListener("input", updatePreviewCalc);
    document.getElementById("new-tare")?.addEventListener("input", updatePreviewCalc);
    document.getElementById("new-price-per-kg")?.addEventListener("input", updatePreviewCalc);
    document.getElementById("form-new-record")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("new-id")?.value;
      const trader = document.getElementById("new-trader")?.value.trim();
      const category = document.getElementById("new-category")?.value;
      const status = document.getElementById("new-status")?.value;
      const date = document.getElementById("new-date")?.value;
      const baseOvr = Number(document.getElementById("new-weight")?.value || 90);
      const boostPoints = Number(document.getElementById("new-tare")?.value || 0);
      const gpValue = Number(document.getElementById("new-price-per-kg")?.value || 15e5);
      const maxOvr = baseOvr + boostPoints;
      if (!trader || maxOvr <= 0) return;
      const newRecord = {
        id,
        trader,
        category,
        status,
        weight: maxOvr,
        amount: gpValue,
        date
      };
      allRecords.unshift(newRecord);
      saveRecords();
      updateStats();
      renderRecords();
      closeNewModal();
    });
    document.getElementById("btn-close-ticket")?.addEventListener("click", hideDetail);
    document.getElementById("modal-chi-tiet")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) hideDetail();
    });
    document.getElementById("btn-print-ticket")?.addEventListener("click", () => {
      window.print();
    });
  });
  loadRecords();
})();
