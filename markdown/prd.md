# PRD — UI Prototype Pemesanan Makanan Sambal Setan

## 1. Ringkasan Produk

Proyek ini adalah pembuatan **frontend UI prototype** untuk website pemesanan makanan Warung Makan Sambal Setan. Prototype dibuat menggunakan OpenCode dengan HTML, CSS, dan JavaScript murni (vanilla), untuk memperlihatkan alur dan tampilan yang direncanakan bagi pelanggan yang memesan melalui QR Code di meja.

Prototype ini **bukan sistem produksi dan bukan implementasi backend**. Anggota kelompok lain akan mengembangkan sistem sesungguhnya. Hasil prototype menjadi referensi visual, alur interaksi, komponen, dan perilaku UI yang dapat mereka gunakan saat implementasi.

## 2. Latar Belakang

Pemesanan melalui QR Code membutuhkan antarmuka yang mudah digunakan dari smartphone. Pelanggan harus dapat melihat menu, mencari atau menyaring makanan, memilih item, menyesuaikan pesanan, meninjau keranjang, mengonfirmasi pesanan, dan melihat simulasi status pesanan tanpa proses yang membingungkan.

## 3. Tujuan

- Membuat prototype UI pelanggan yang modern, konsisten, dan mobile-first.
- Menunjukkan alur pemesanan makanan dari menu hingga status pesanan.
- Menjadi acuan visual dan UX bagi anggota kelompok yang mengimplementasikan sistem sebenarnya.
- Menghasilkan kode yang sederhana, terstruktur, mudah dibaca, dan dapat dijalankan secara lokal di browser.

## 4. Target Pengguna

Pelanggan Warung Makan Sambal Setan yang menggunakan smartphone dan membuka website setelah memindai QR Code yang tersedia di meja.

## 5. Platform dan Teknologi

- Platform: website mobile-first, berjalan di browser.
- Bahasa: HTML5, CSS3, JavaScript vanilla.
- Tidak menggunakan framework UI atau framework JavaScript.
- Tidak menggunakan backend, API, database, autentikasi, atau layanan eksternal.
- Data menu dan state interaksi prototype menggunakan data contoh di JavaScript.
- Prototype dapat dijalankan secara lokal melalui browser atau server statis sederhana.

## 6. Ruang Lingkup

### Termasuk

1. Halaman beranda/menu.
2. Pencarian menu dan filter kategori.
3. Detail makanan.
4. Pemilihan tingkat pedas (jika relevan), kuantitas, dan catatan item.
5. Keranjang belanja.
6. Checkout/konfirmasi pesanan dengan nomor meja contoh.
7. Halaman/status pesanan dengan tahapan status simulasi.
8. Navigasi mobile dan feedback interaksi (toast, badge jumlah item, empty state, dan sebagainya).
9. Responsive behavior, dengan prioritas smartphone.

### Tidak termasuk

- Backend, API, database, atau integrasi dengan sistem yang sedang dibuat anggota lain.
- Login, register, profil akun, dan manajemen akun.
- Dashboard admin, kasir, atau dapur.
- Pembayaran online, payment gateway, atau proses transaksi uang nyata. Informasi pembayaran cukup menyatakan pembayaran dilakukan di kasir.
- Pengiriman/delivery, kurir, atau pelacakan lokasi.
- Pengiriman pesanan atau notifikasi sungguhan.
- Penyimpanan data pesanan secara permanen. State cukup selama prototype berjalan; refresh boleh mengembalikan data awal.

## 7. Alur Pengguna Utama

1. Pelanggan membuka prototype (anggap berasal dari QR Code meja).
2. Beranda menampilkan identitas restoran, nomor meja contoh, banner, pencarian, kategori, dan menu.
3. Pelanggan mencari menu atau memilih kategori.
4. Pelanggan membuka detail item, memilih opsi yang tersedia, jumlah, dan catatan.
5. Pelanggan menambahkan item ke keranjang.
6. Pelanggan meninjau keranjang, mengubah jumlah atau menghapus item.
7. Pelanggan melanjutkan ke checkout, meninjau ringkasan, nomor meja, catatan, dan total.
8. Pelanggan menekan konfirmasi. Prototype membuat nomor pesanan contoh dan menampilkan status pesanan.
9. Pelanggan melihat status melalui timeline yang dapat diperbarui secara simulasi/interaksi.

## 8. Prinsip UX

- Mobile-first dan nyaman digunakan dengan satu tangan.
- Prioritaskan foto makanan dan informasi harga.
- Pemesanan harus ringkas dan mudah dipahami.
- CTA utama jelas dan konsisten.
- Hindari halaman terlalu padat, teks panjang, atau dekorasi berlebihan.
- Berikan feedback setelah aksi penting.
- Gunakan empty state yang jelas, misalnya saat keranjang kosong.
- Jangan membuat kontrol yang terlihat aktif tetapi tidak memiliki interaksi.

## 9. Identitas Visual

Karakter brand: modern street-food Indonesia, berani, pedas, fun, menggugah selera, tetapi tetap bersih dan profesional.

Palet awal:
- Primary red: `#B92C22`
- Deep red: `#8F1D17`
- Warm cream/background: `#FFF4E8`
- Dark text: `#272321`
- Muted text: `#85766D`
- Accent gold: `#E8A63E`
- White: `#FFFFFF`

Gunakan tipografi sans-serif modern seperti Poppins atau Plus Jakarta Sans. Jika font eksternal tidak tersedia, gunakan fallback sans-serif. Gunakan rounded corners secara konsisten, bayangan ringan, dan foto makanan realistis yang sesuai. Hindari penggunaan emoji berlebihan sebagai pengganti ikon UI.

## 10. Kriteria Keberhasilan

Prototype dianggap selesai jika:
- Seluruh layar utama pelanggan tersedia dan saling terhubung.
- Alur menu → detail → keranjang → checkout → status pesanan dapat dicoba tanpa backend.
- Search, filter kategori, kuantitas, add-to-cart, edit cart, dan konfirmasi pesanan bekerja secara lokal.
- UI terbaca dan usable pada viewport smartphone 360–430 px.
- Tidak ada tombol utama yang inert atau dead-end.
- Tampilan konsisten dengan identitas Sambal Setan.
- Kode hanya menggunakan HTML, CSS, dan JavaScript vanilla, serta mudah dipahami anggota kelompok.
