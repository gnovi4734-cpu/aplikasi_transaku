* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --bg: #f5f7fb;
  --surface: #ffffff;
  --text: #1a1f36;
  --muted: #6b7280;
  --border: #e6e8f0;
  --primary: #4f46e5;
  --primary-dark: #4338ca;
  --income: #10b981;
  --expense: #ef4444;
  --radius: 14px;
  --shadow: 0 4px 20px rgba(26, 31, 54, 0.06);
}

body {
  font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

.hidden { display: none !important; }

/* LOGIN */
.login-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: grid;
  place-items: center;
  padding: 24px;
  overflow: hidden;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a855f7 100%);
}

.login-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.login-bg svg {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.login-bg::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center,
    rgba(79, 70, 229, 0.10) 0%,
    rgba(124, 58, 237, 0.20) 50%,
    rgba(26, 31, 54, 0.35) 100%);
  pointer-events: none;
}

.login-card {
  position: relative;
  z-index: 2;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border-radius: 22px;
  padding: 34px 30px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 30px 80px rgba(26, 31, 54, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.7);
  text-align: center;
}

.login-logo {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--primary), #7c3aed);
  color: #fff;
  font-weight: 800;
  font-size: 24px;
  display: grid;
  place-items: center;
  margin: 0 auto 14px;
  box-shadow: 0 10px 24px rgba(79, 70, 229, 0.35);
}

.login-card h1 { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
.login-sub { color: var(--muted); font-size: 13px; margin: 4px 0 22px; }
.login-card form { text-align: left; }
.login-error { color: var(--expense); font-size: 13px; min-height: 18px; margin-bottom: 8px; }
.login-hint { font-size: 12px; color: var(--muted); margin-top: 14px; }

/* APP */
.app { display: grid; grid-template-columns: 250px 1fr; min-height: 100vh; }

.sidebar {
  background: var(--surface);
  border-right: 1px solid var(--border);
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
}

.brand { display: flex; align-items: center; gap: 12px; margin-bottom: 32px; }

.brand-logo {
  width: 42px; height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--primary), #7c3aed);
  color: #fff; font-weight: 800; font-size: 20px;
  display: grid; place-items: center;
}

.brand h1 { font-size: 18px; font-weight: 800; letter-spacing: -0.3px; }
.brand span { font-size: 12px; color: var(--muted); }

.nav { display: flex; flex-direction: column; gap: 6px; flex: 1; }

.nav-item {
  display: flex; align-items: center; gap: 12px;
  padding: 11px 14px; border-radius: 10px;
  text-decoration: none; color: var(--muted);
  font-weight: 600; font-size: 14px; transition: all 0.2s;
}
.nav-item:hover { background: #f3f4ff; color: var(--primary); }
.nav-item.active { background: #eef0ff; color: var(--primary); }

.btn-logout {
  border: 1px solid var(--border);
  background: transparent; color: var(--muted);
  padding: 10px 14px; border-radius: 10px;
  font-family: inherit; font-weight: 600; font-size: 13px;
  cursor: pointer; transition: all 0.2s;
}
.btn-logout:hover { color: var(--expense); border-color: var(--expense); }

.main { padding: 32px 40px; max-width: 1100px; }

.topbar {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 28px; gap: 16px; flex-wrap: wrap;
}
.topbar h2 { font-size: 26px; font-weight: 800; letter-spacing: -0.5px; }
.subtitle { color: var(--muted); font-size: 14px; margin-top: 2px; }

.btn {
  border: none; padding: 11px 18px; border-radius: 10px;
  font-family: inherit; font-weight: 700; font-size: 14px;
  cursor: pointer; transition: all 0.2s;
  display: inline-flex; align-items: center; gap: 6px;
}
.btn-primary {
  background: var(--primary); color: #fff;
  box-shadow: 0 6px 16px rgba(79, 70, 229, 0.28);
}
.btn-primary:hover { background: var(--primary-dark); transform: translateY(-1px); }
.btn-ghost { background: transparent; color: var(--muted); }
.btn-ghost:hover { background: #f3f4f6; }
.btn-full { width: 100%; justify-content: center; }

.icon-btn {
  background: transparent; border: none;
  font-size: 18px; color: var(--muted);
  cursor: pointer; width: 32px; height: 32px; border-radius: 8px;
}
.icon-btn:hover { background: #f3f4f6; }

.view { display: none; }
.view.active { display: block; animation: fadeIn 0.25s ease; }
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 26px; }
.card {
  background: var(--surface); border-radius: var(--radius);
  padding: 22px; box-shadow: var(--shadow);
  border: 1px solid var(--border);
}
.card-label { font-size: 13px; color: var(--muted); font-weight: 600; margin-bottom: 10px; }
.card-value { font-size: 24px; font-weight: 800; letter-spacing: -0.5px; }
.card-meta { font-size: 12px; color: var(--muted); margin-top: 8px; }

.card-balance {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #fff; border: none;
}
.card-balance .card-label, .card-balance .card-meta { color: rgba(255,255,255,0.8); }
.card-income .card-value { color: var(--income); }
.card-expense .card-value { color: var(--expense); }

.panel {
  background: var(--surface); border-radius: var(--radius);
  padding: 22px; box-shadow: var(--shadow);
  border: 1px solid var(--border);
}
.panel-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 16px; gap: 12px; flex-wrap: wrap;
}
.panel-header h3 { font-size: 16px; font-weight: 700; }
.link { color: var(--primary); font-size: 13px; font-weight: 600; text-decoration: none; }
.filters { display: flex; gap: 10px; flex-wrap: wrap; }

.input {
  font-family: inherit; font-size: 14px;
  padding: 10px 13px; border: 1px solid var(--border);
  border-radius: 10px; background: #fafbff;
  color: var(--text); outline: none;
  transition: all 0.2s; width: 100%;
}
.input:focus {
  border-color: var(--primary);
  background: #fff;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
}
.filters .input { width: auto; min-width: 160px; }

.transaction-list { display: flex; flex-direction: column; gap: 10px; }
.transaction-item {
  display: flex; align-items: center; gap: 14px;
  padding: 13px 14px; border-radius: 12px;
  border: 1px solid var(--border); transition: all 0.2s;
}
.transaction-item:hover { background: #fafbff; border-color: #d9ddf0; }

.tx-icon {
  width: 40px; height: 40px; border-radius: 10px;
  display: grid; place-items: center;
  font-size: 18px; flex-shrink: 0;
}
.tx-icon.pemasukan { background: #e7f9f2; }
.tx-icon.pengeluaran { background: #fdeaea; }

.tx-info { flex: 1; min-width: 0; }
.tx-desc {
  font-weight: 700; font-size: 14px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.tx-meta { font-size: 12px; color: var(--muted); margin-top: 2px; }
.tx-amount { font-weight: 800; font-size: 14px; white-space: nowrap; }
.tx-amount.pemasukan { color: var(--income); }
.tx-amount.pengeluaran { color: var(--expense); }

.tx-delete {
  background: transparent; border: none;
  color: var(--muted); cursor: pointer;
  font-size: 16px; padding: 6px; border-radius: 8px;
  opacity: 0; transition: all 0.2s;
}
.transaction-item:hover .tx-delete { opacity: 1; }
.tx-delete:hover { background: #fdeaea; color: var(--expense); }

.empty-state {
  text-align: center; padding: 40px 20px;
  color: var(--muted); font-size: 14px;
}

.report-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
.report-box {
  background: #fafbff; border: 1px solid var(--border);
  border-radius: 12px; padding: 16px;
}
.report-box h4 { font-size: 13px; color: var(--muted); margin-bottom: 6px; font-weight: 600; }
.report-box p { font-size: 20px; font-weight: 800; }

.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(26, 31, 54, 0.45);
  display: none; align-items: center; justify-content: center;
  padding: 20px; z-index: 100; backdrop-filter: blur(2px);
}
.modal-overlay.active { display: flex; }

.modal {
  background: var(--surface); border-radius: 18px;
  width: 100%; max-width: 460px; padding: 24px;
  box-shadow: 0 20px 60px rgba(26, 31, 54, 0.25);
  animation: modalIn 0.22s ease;
}
@keyframes modalIn {
  from { opacity: 0; transform: scale(0.96) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.modal-header {
  display: flex; justify-content: space-between;
  align-items: center; margin-bottom: 18px;
}
.modal-header h3 { font-size: 18px; font-weight: 800; }
.modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 8px; }

.form-group { margin-bottom: 16px; }
.form-group label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 7px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

.type-toggle {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 8px; background: #f3f4ff;
  padding: 4px; border-radius: 10px;
}
.type-btn {
  border: none; padding: 9px; border-radius: 8px;
  background: transparent; font-family: inherit;
  font-weight: 600; font-size: 13px; color: var(--muted);
  cursor: pointer; transition: all 0.2s;
}
.type-btn.active {
  background: #fff; color: var(--primary);
  box-shadow: 0 2px 8px rgba(26, 31, 54, 0.1);
}

.toast {
  position: fixed; bottom: 24px; right: 24px;
  background: #1a1f36; color: #fff;
  padding: 12px 18px; border-radius: 10px;
  font-size: 14px; font-weight: 600;
  opacity: 0; transform: translateY(10px);
  transition: all 0.3s; pointer-events: none; z-index: 200;
}
.toast.show { opacity: 1; transform: translateY(0); }

@media (max-width: 860px) {
  .app { grid-template-columns: 1fr; }
  .sidebar {
    position: static; height: auto;
    flex-direction: row; align-items: center;
    gap: 12px; padding: 14px 16px;
    border-right: none; border-bottom: 1px solid var(--border);
    overflow-x: auto;
  }
  .brand { margin-bottom: 0; }
  .brand h1 { font-size: 15px; }
  .brand span { display: none; }
  .nav { flex-direction: row; flex: none; }
  .nav-item { white-space: nowrap; }
  .btn-logout { white-space: nowrap; }
  .main { padding: 22px 18px; }
  .cards { grid-template-columns: 1fr; }
  .report-grid { grid-template-columns: 1fr; }
}
@media (max-width: 520px) {
  .login-card { padding: 28px 22px; }
}
