// ===== AMBIL ELEMEN =====
const form = document.getElementById("formTransaksi");
const inputNama = document.getElementById("nama");
const inputNominal = document.getElementById("nominal");
const inputJenis = document.getElementById("jenis");
const inputTanggal = document.getElementById("tanggal");

const daftarTransaksi = document.getElementById("daftarTransaksi");
const kosong = document.getElementById("kosong");

const saldoEl = document.getElementById("saldo");
const pemasukanEl = document.getElementById("pemasukan");
const pengeluaranEl = document.getElementById("pengeluaran");

// ===== DATA =====
// Ambil data dari localStorage (kalau belum ada, pakai array kosong)
let transaksi = JSON.parse(localStorage.getItem("transaku")) || [];

// ===== FUNGSI SIMPAN =====
function simpanData() {
  localStorage.setItem("transaku", JSON.stringify(transaksi));
}

// ===== FUNGSI FORMAT RUPIAH =====
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// ===== FUNGSI TAMPILKAN =====
function tampilkan() {
  // Kosongkan daftar dulu
  daftarTransaksi.innerHTML = "";

  // Kalau belum ada transaksi
  if (transaksi.length === 0) {
    kosong.style.display = "block";
    return;
  }
  kosong.style.display = "none";

  // Tampilkan tiap transaksi
  transaksi.forEach(function (item, index) {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="info">
        <div class="nama">${item.nama}</div>
        <div class="tanggal">${item.tanggal}</div>
      </div>
      <div class="nominal ${item.jenis}">
        ${item.jenis === "pemasukan" ? "+" : "-"} ${formatRupiah(item.nominal)}
      </div>
      <button onclick="hapusTransaksi(${index})" title="Hapus">🗑</button>
    `;

    daftarTransaksi.appendChild(li);
  });

  hitungTotal();
}

// ===== FUNGSI HITUNG TOTAL =====
function hitungTotal() {
  let totalPemasukan = 0;
  let totalPengeluaran = 0;

  transaksi.forEach(function (item) {
    if (item.jenis === "pemasukan") {
      totalPemasukan += item.nominal;
    } else {
      totalPengeluaran += item.nominal;
    }
  });

  const saldo = totalPemasukan - totalPengeluaran;

  saldoEl.textContent = formatRupiah(saldo);
  pemasukanEl.textContent = formatRupiah(totalPemasukan);
  pengeluaranEl.textContent = formatRupiah(totalPengeluaran);
}

// ===== FUNGSI TAMBAH =====
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const dataBaru = {
    nama: inputNama.value.trim(),
    nominal: Number(inputNominal.value),
    jenis: inputJenis.value,
    tanggal: inputTanggal.value,
  };

  transaksi.push(dataBaru);
  simpanData();
  tampilkan();

  // Reset form
  form.reset();
});

// ===== FUNGSI HAPUS =====
window.hapusTransaksi = function (index) {
  transaksi.splice(index, 1);
  simpanData();
  tampilkan();
};

// ===== JALANKAN SAAT HALAMAN DIBUKA =====
tampilkan();