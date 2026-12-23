/* ================= AUTENTIKASI (DEMO) ================= */
const USERS = [{ username: "admin", password: "admin123" }];
const AUTH_KEY = "transaku-auth";

function isLoggedIn() {
  return localStorage.getItem(AUTH_KEY) === "1";
}

/* ================= STATE TRANSAKSI ================= */
const TX_KEY = "transaku-transactions";
let transactions = JSON.parse(localStorage.getItem(TX_KEY)) || [];

function saveTransactions() {
  localStorage.setItem(TX_KEY, JSON.stringify(transactions));
}

/* ================= ELEMEN ================= */
const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");

const modalOverlay = document.getElementById("modalOverlay");
const transactionForm = document.getElementById("transactionForm");
const btnAdd = document.getElementById("btnAdd");
const btnCloseModal = document.getElementById("btnCloseModal");
const btnCancel = document.getElementById("btnCancel");
const logoutBtn = document.getElementById("logoutBtn");
const seeAll = document.getElementById("seeAll");

const totalBalance = document.getElementById("totalBalance");
const balanceMeta = document.getElementById("balanceMeta");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");

const recentList = document.getElementById("recentList");
const fullList = document.getElementById("fullList");
const reportGrid = document.getElementById("reportGrid");

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");

const typeButtons = document.querySelectorAll(".type-btn");
const typeInput = document.getElementById("type");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const categoryInput = document.getElementById("category");

const toast = document.getElementById("toast");

/* ================= UTIL ================= */
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function formatTanggal(tgl) {
  if (!tgl) return "-";
  const d = new Date(tgl);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

/* ================= LOGIN / LOGOUT ================= */
function showLogin() {
  loginPage.classList.remove("hidden");
  appPage.classList.add("hidden");
}

function showApp() {
  loginPage.classList.add("hidden");
  appPage.classList.remove("hidden");
  renderAll();
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value;

  const found = USERS.find((user) => user.username === u && user.password === p);
  if (!found) {
    loginError.textContent = "Username atau password salah.";
    return;
  }
  loginError.textContent = "";
  localStorage.setItem(AUTH_KEY, "1");
  loginForm.reset();
  showApp();
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(AUTH_KEY);
  showLogin();
});

/* ================= NAVIGASI ================= */
const VIEW_META = {
  dashboard: { title: "Dashboard", subtitle: "Ringkasan keuangan Anda" },
  transaksi: { title: "Transaksi", subtitle: "Kelola semua transaksi" },
  laporan: { title: "Laporan", subtitle: "Statistik keuangan Anda" },
};

function switchView(name) {
  navItems.forEach((n) => n.classList.toggle("active", n.dataset.view === name));
  views.forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  pageTitle.textContent = VIEW_META[name].title;
  pageSubtitle.textContent = VIEW_META[name].subtitle;
  renderAll();
}

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    switchView(item.dataset.view);
  });
});

seeAll.addEventListener("click", (e) => {
  e.preventDefault();
  switchView("transaksi");
});

/* ================= HITUNG TOTAL ================= */
function getTotals() {
  let income = 0;
  let expense = 0;
  transactions.forEach((t) => {
    if (t.type === "pemasukan") income += Number(t.amount);
    else expense += Number(t.amount);
  });
  return { income, expense, balance: income - expense };
}

/* ================= RENDER DASHBOARD ================= */
function renderDashboard() {
  const { income, expense, balance } = getTotals();
  totalBalance.textContent = formatRupiah(balance);
  totalIncome.textContent = formatRupiah(income);
  totalExpense.textContent = formatRupiah(expense);
  balanceMeta.textContent = transactions.length + " transaksi";

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  recentList.innerHTML = recent.length
    ? recent.map(txItemHTML).join("")
    : `<p class="empty-state">Belum ada transaksi. Klik "Tambah Transaksi".</p>`;

  bindDeleteButtons(recentList);
}

/* ================= RENDER TRANSAKSI ================= */
function txItemHTML(t) {
  const isIncome = t.type === "pemasukan";
  return `
    <div class="transaction-item">
      <div class="tx-icon ${t.type}">${isIncome ? "↓" : "↑"}</div>
      <div class="tx-info">
        <div class="tx-desc">${escapeHTML(t.description)}</div>
        <div class="tx-meta">${escapeHTML(t.category)} • ${formatTanggal(t.date)}</div>
      </div>
      <div class="tx-amount ${t.type}">
        ${isIncome ? "+" : "-"} ${formatRupiah(t.amount)}
      </div>
      <button class="tx-delete" data-id="${t.id}" title="Hapus">🗑</button>
    </div>
  `;
}

function renderTransaksi() {
  const q = searchInput.value.toLowerCase().trim();
  const filter = filterType.value;

  let list = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filter !== "all") list = list.filter((t) => t.type === filter);
  if (q) {
    list = list.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  fullList.innerHTML = list.length
    ? list.map(txItemHTML).join("")
    : `<p class="empty-state">Tidak ada transaksi yang cocok.</p>`;

  bindDeleteButtons(fullList);
}

/* ================= RENDER LAPORAN ================= */
function renderLaporan() {
  const { income, expense, balance } = getTotals();

  const byCategory = {};
  transactions.forEach((t) => {
    if (t.type !== "pengeluaran") return;
    byCategory[t.category] = (byCategory[t.category] || 0) + Number(t.amount);
  });

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  reportGrid.innerHTML = `
    <div class="report-box">
      <h4>Total Transaksi</h4>
      <p>${transactions.length}</p>
    </div>
    <div class="report-box">
      <h4>Rata-rata per Transaksi</h4>
      <p>${formatRupiah(transactions.length ? (income + expense) / transactions.length : 0)}</p>
    </div>
    <div class="report-box">
      <h4>Kategori Pengeluaran Terbesar</h4>
      <p>${topCategory ? `${topCategory[0]} (${formatRupiah(topCategory[1])})` : "-"}</p>
    </div>
    <div class="report-box">
      <h4>Saldo Bersih</h4>
      <p style="color:${balance >= 0 ? "var(--income)" : "var(--expense)"}">${formatRupiah(balance)}</p>
    </div>
  `;
}

/* ================= RENDER ALL ================= */
function renderAll() {
  renderDashboard();
  renderTransaksi();
  renderLaporan();
}

/* ================= MODAL TAMBAH ================= */
function openModal() {
  transactionForm.reset();
  typeInput.value = "pemasukan";
  typeButtons.forEach((b) => b.classList.toggle("active", b.dataset.type === "pemasukan"));
  dateInput.valueAsDate = new Date();
  modalOverlay.classList.add("active");
}

function closeModal() {
  modalOverlay.classList.remove("active");
}

btnAdd.addEventListener("click", openModal);
btnCloseModal.addEventListener("click", closeModal);
btnCancel.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

typeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    typeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    typeInput.value = btn.dataset.type;
  });
});

transactionForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTx = {
    id: Date.now().toString(),
    type: typeInput.value,
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    date: dateInput.value,
    category: categoryInput.value,
  };

  if (!newTx.description || newTx.amount <= 0 || !newTx.date) {
    showToast("Lengkapi data transaksi!");
    return;
  }

  transactions.push(newTx);
  saveTransactions();
  closeModal();
  renderAll();
  showToast("Transaksi berhasil ditambahkan ✓");
});

/* ================= HAPUS ================= */
function bindDeleteButtons(container) {
  container.querySelectorAll(".tx-delete").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (!confirm("Hapus transaksi ini?")) return;
      transactions = transactions.filter((t) => t.id !== id);
      saveTransactions();
      renderAll();
      showToast("Transaksi dihapus");
    });
  });
}

/* ================= FILTER ================= */
searchInput.addEventListener("input", renderTransaksi);
filterType.addEventListener("change", renderTransaksi);

/* ================= JALANKAN ================= */
if (isLoggedIn()) {
  showApp();
} else {
  showLogin();
}
