const USERS = [{ username: "admin", password: "admin123" }];
const AUTH_KEY = "transaku-auth";

function isLoggedIn() {
  return localStorage.getItem(AUTH_KEY) === "1";
}

const TX_KEY = "transaku-transactions";
let transactions = JSON.parse(localStorage.getItem(TX_KEY)) || [];

function saveTransactions() {
  localStorage.setItem(TX_KEY, JSON.stringify(transactions));
}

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
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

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

function getTotals() {
  let income = 0, expense = 0;
  transactions.forEach((t) => {
    if (t.type === "pemasukan") income += Number(t.amount);
    else expense += Number(t.amount);
  });
  return { income, expense, balance: income - expense };
}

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
 
