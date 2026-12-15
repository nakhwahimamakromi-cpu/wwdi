// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function () {
  menu.classList.toggle("tampil");
});
// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total (hanya di halaman pesan.html) =====
const form = document.getElementById("formPesan");

if (form) {
  const kue = document.getElementById("kue");
  const jumlah = document.getElementById("jumlah");
  const total = document.getElementById("total");

  function hitungTotal() {
    const harga = parseInt(kue.value);
    const qty = parseInt(jumlah.value) || 0;
    const hasil = harga * qty;
    total.textContent = formatRupiah(hasil);
    return hasil;
  }

  kue.addEventListener("change", hitungTotal);
  jumlah.addEventListener("input", hitungTotal);

  // (Langkah 6 ditulis di sini, sebelum kurung tutup if)
}