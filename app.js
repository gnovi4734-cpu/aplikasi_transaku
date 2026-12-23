/* ================= AKUN (DEMO, TANPA DATABASE) ================= */
const USERS_KEY = "transaku-users";
const AUTH_KEY = "transaku-auth";

function getUsers() {
  const raw = localStorage.getItem(USERS_KEY);
  if (raw) {
    try { return JSON.parse(raw); } catch { return []; }
  }
  const defaultUsers = [{ username: "admin", password: "admin123" }];
  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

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
const registerForm = document.getElementById("registerForm");
const forgotForm = document.getElementById("forgotForm");

const loginError = document.getElementById("loginError");
const registerError = document.getElementById("registerError");
const forgotError = document.getElementById("forgotError");

const authSub = document.getElementById("authSub");
const loginHint = document.getElementById("loginHint");

const showRegister = document.getElementById("showRegister");
const showForgot = document.getElementById("showForgot");
const backToLogin = document.getElementById("backToLogin");
const backToLogin2 = document.getElementById("backToLogin2");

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
  toast.classList
