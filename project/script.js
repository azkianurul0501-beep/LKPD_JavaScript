// 1. INPUT DATA TRANSAKSI (Menggunakan prompt dan konversi tipe data Number)
const namaInput = prompt("Masukkan Nama Pelanggan:", "  Azkia  ");
const kelasPelanggan = prompt("Masukkan Kelas Pelanggan:", "X PPLG 2");
const nomorUrut = prompt("Masukkan Nomor Urut Transaksi (contoh: 001):", "001");
const jenisVoucherInput = prompt("Masukkan Jenis Voucher (contoh: 1 Hari):", "1 Hari");
const hargaVoucher = Number(prompt("Masukkan Harga Voucher (angka saja, contoh: 10000):", "10000"));
const jumlahVoucher = Number(prompt("Masukkan Jumlah Voucher:", "3"));
const uangPembayaran = Number(prompt("Masukkan Uang Pembayaran:", "50000"));

// 2. MANIPULASI STRING & PENGGABUNGAN STRING
const namaBersih = namaInput.trim();
const namaKapital = namaBersih.toUpperCase();
const panjangNama = namaBersih.length;
const jenisVoucherKecil = jenisVoucherInput.toLowerCase();
const kodeTransaksi = "SV-" + nomorUrut.trim();

// (Misi Tambahan Level 2: Inisial nama + kelas & rata-rata harga voucher)
const inisialNama = namaKapital.slice(0, 2);
const kodeLengkap = kodeTransaksi + "-" + inisialNama + "-" + kelasPelanggan.replaceAll(" ", "");
const rataRataHarga = (2000 + 5000 + 10000 + 25000 + 75000) / 5;

// 3. PERHITUNGAN TRANSAKSI (OPERATOR ARITMATIKA)
const biayaAdmin = 1000;
const persenDiskon = 0.05; // 5%

const subtotal = hargaVoucher * jumlahVoucher;
const diskon = subtotal * persenDiskon;
const totalPembayaran = subtotal - diskon + biayaAdmin;
const uangKembalian = uangPembayaran - totalPembayaran;

// 4. CEK TIPE DATA (typeof) & OUTPUT KE CONSOLE
console.log("=== PENGECEKAN TIPE DATA (typeof) ===");
console.log("Tipe data namaKapital:", typeof namaKapital);
console.log("Tipe data hargaVoucher:", typeof hargaVoucher);
console.log("Tipe data jumlahVoucher:", typeof jumlahVoucher);

const strukConsole = `
=========================================
      STRUK SMART VOUCHER MINI ISP
=========================================
Kode Transaksi    : ${kodeTransaksi}
Kode Lengkap      : ${kodeLengkap}
Nama Pelanggan    : ${namaKapital} (${panjangNama} karakter)
Kelas             : ${kelasPelanggan}
Voucher           : ${jenisVoucherKecil}
Harga Voucher     : Rp${hargaVoucher}
Jumlah            : ${jumlahVoucher}
-----------------------------------------
Subtotal          : Rp${subtotal}
Diskon 5%         : Rp${diskon}
Biaya Admin       : Rp${biayaAdmin}
Total Pembayaran  : Rp${totalPembayaran}
Uang Pembayaran   : Rp${uangPembayaran}
Uang Kembalian    : Rp${uangKembalian}
=========================================
Info: Rata-rata harga paket ISP = Rp${rataRataHarga}
`;

console.log(strukConsole);

// 5. OUTPUT KE HALAMAN HTML
document.getElementById("struk-output").innerHTML = `
  <div class="receipt-row"><span>Kode Transaksi</span><strong>${kodeTransaksi}</strong></div>
  <div class="receipt-row"><span>Kode Lengkap</span><span>${kodeLengkap}</span></div>
  <div class="receipt-row"><span>Nama Pelanggan</span><strong>${namaKapital}</strong></div>
  <div class="receipt-row"><span>Panjang Karakter</span><span>${panjangNama} karakter</span></div>
  <div class="receipt-row"><span>Kelas</span><span>${kelasPelanggan}</span></div>
  <div class="receipt-row"><span>Voucher</span><span>${jenisVoucherKecil}</span></div>
  <div class="receipt-row"><span>Harga Voucher</span><span>Rp${hargaVoucher}</span></div>
  <div class="receipt-row"><span>Jumlah</span><span>${jumlahVoucher}</span></div>
  <hr style="margin: 8px 0; border-top: 1px dashed #cbd5e1;">
  <div class="receipt-row"><span>Subtotal</span><span>Rp${subtotal}</span></div>
  <div class="receipt-row"><span>Diskon 5%</span><span>- Rp${diskon}</span></div>
  <div class="receipt-row"><span>Biaya Admin</span><span>+ Rp${biayaAdmin}</span></div>
  <div class="receipt-row receipt-total"><span>Total Pembayaran</span><span>Rp${totalPembayaran}</span></div>
  <div class="receipt-row"><span>Uang Pembayaran</span><span>Rp${uangPembayaran}</span></div>
  <div class="receipt-row"><span>Uang Kembalian</span><strong>Rp${uangKembalian}</strong></div>
`;