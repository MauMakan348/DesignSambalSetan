# Tasks — OpenCode UI Prototype Sambal Setan


OpenCode harus menyelesaikan pekerjaan secara bertahap, memeriksa hasil setiap tahap, dan menjaga scope hanya sebagai frontend prototype pelanggan. Baca `prd.md` dan `requirement.md` sebelum memulai. Jangan mengerjakan backend atau fitur di luar dokumen tersebut.


## Cara Kerja Agent

1. Periksa struktur folder proyek yang sudah ada sebelum membuat atau mengubah file.
2. Jangan menghapus file pengguna atau mengubah konfigurasi proyek yang tidak berkaitan.
3. Jika folder proyek masih kosong, buat struktur file minimal yang rapi.
4. Implementasikan hanya HTML, CSS, dan JavaScript vanilla.
5. Gunakan data contoh lokal dan state runtime; tidak ada API atau backend.
6. Kerjakan tasks dalam urutan. Setelah setiap task, cek hasil, perbaiki error, lalu lanjut.
7. Jangan berhenti pada wireframe. Buat UI yang polished dengan konten dan interaksi nyata.
8. Jangan mengubah requirement, warna utama, scope, atau menambahkan framework tanpa persetujuan pengguna.
9. Jika ada keputusan visual yang tidak dijelaskan, pilih solusi yang sederhana, konsisten, dan sesuai brand; catat keputusan tersebut.
10. Setelah selesai, laporkan file yang dibuat, fitur yang sudah berjalan, cara menjalankan, dan hal yang belum dikerjakan.

## Task 0 — Inspect Project

- [x] Periksa direktori kerja dan file yang sudah tersedia.
- [x] Identifikasi apakah terdapat prototype atau assets yang harus dipertahankan.
- [x] Hindari menimpa file existing tanpa memeriksa isinya.
- [x] Baca `markdown/prd.md` dan `markdown/requirement.md` sebagai sumber spesifikasi.


## Task 1 — Setup Struktur

- [x] Buat struktur sederhana, contoh:
  - `index.html`
  - `css/styles.css`
  - `js/app.js`
  - `js/data.js` (untuk data menu jika diperlukan)
  - `assets/` (gambar lokal jika tersedia)
- [x] Pastikan file HTML memuat CSS dan JS dengan path yang benar.
- [x] Jangan membuat package.json atau build setup jika tidak diperlukan.
- [x] Pastikan prototype bisa dijalankan sebagai static website.


## Task 2 — Design Foundation

- [x] Implementasikan CSS custom properties untuk warna, typography, spacing, radius, shadow, dan ukuran.
- [x] Terapkan palette dari requirement.
- [x] Buat reusable style untuk button, card, chips, form input, modal/sheet, toast, bottom navigation, dan empty state.
- [x] Tentukan typography scale dan spacing konsisten.
- [x] Pastikan desain bersih, modern, food-centric, dan mobile-first.


## Task 3 — Home / Menu

- [x] Buat header brand Sambal Setan, greeting, table label `Meja 08`, dan cart indicator.
- [x] Buat hero/promotional banner dengan headline `Pedasnya Bikin Nagih!`.
- [x] Buat search input yang berfungsi.
- [x] Buat kategori horizontal: Semua, Ayam, Ikan, Bebek, Minuman, Tambahan.
- [x] Buat menu grid dua kolom dengan foto, nama, deskripsi, harga, dan add control.
- [x] Implementasikan search dan category filter.
- [x] Implementasikan add-to-cart dan feedback.
- [x] Buat sticky cart summary ketika item sudah ditambahkan.
- [x] Buat bottom navigation mobile.
- [x] Tambahkan loading/empty/no-result states bila relevan.


## Task 4 — Food Detail

- [x] Buat screen detail makanan dengan foto besar, nama, harga, deskripsi, dan back button.
- [x] Implementasikan pilihan tingkat pedas untuk item yang sesuai.
- [x] Implementasikan quantity control dengan minimum 1.
- [x] Implementasikan input catatan.
- [x] Implementasikan add-to-cart agar pilihan item tersimpan ke state prototype.


## Task 5 — Cart

- [x] Tampilkan item cart, opsi, catatan, harga, dan quantity.
- [x] Implementasikan tambah/kurang quantity.
- [x] Implementasikan hapus item.
- [x] Hitung subtotal secara dinamis.
- [x] Buat empty cart state.
- [x] Implementasikan CTA menuju checkout.


## Task 6 — Checkout

- [x] Tampilkan table number `Meja 08`.
- [x] Tampilkan order summary dan total.
- [x] Buat input catatan pesanan.
- [x] Tampilkan informasi pembayaran di kasir.
- [x] Implementasikan tombol konfirmasi untuk membuat order simulasi.
- [x] Pastikan checkout tidak mengarah ke payment gateway atau pembayaran online.


## Task 7 — Order Status

- [x] Buat order number simulasi.
- [x] Tampilkan detail order dan meja.
- [x] Buat timeline empat status sesuai requirements.
- [x] Implementasikan perubahan status untuk demo, dengan label bahwa status adalah simulasi.
- [x] Buat state ketika belum ada order.


## Task 8 — Navigation and States

- [x] Implementasikan navigasi screen yang konsisten.
- [x] Pastikan back navigation berfungsi.
- [x] Pastikan bottom navigation mengarah ke screen yang sesuai.
- [x] Buat halaman Pesanan untuk melihat order simulasi yang telah dibuat.
- [x] Buat halaman Akun placeholder; jangan membuat login/register.
- [x] Pastikan semua tombol dan icon action memiliki fungsi.
- [x] Tambahkan toast/feedback untuk aksi utama.


## Task 9 — Responsive and Accessibility Pass

- [x] Periksa layout pada 360px, 375px, 390px, dan 430px.
- [x] Pastikan tidak ada horizontal overflow yang tidak disengaja.
- [x] Periksa tap target, contrast, focus states, label input, dan alt text.
- [x] Pastikan layout tetap nyaman pada layar yang lebih tinggi/rendah.
- [x] Periksa reduced-motion preference.
- [x] Pastikan strip kategori dapat digulir secara horizontal tanpa mengganggu page scroll.


## Task 10 — Functional QA

- [x] Search menu bekerja.
- [x] Filter kategori bekerja.
- [x] Add item bekerja.
- [x] Detail item menyimpan pilihan dan catatan.
- [x] Quantity control bekerja dan tidak kurang dari satu pada detail.
- [x] Cart quantity, delete, dan subtotal bekerja.
- [x] Checkout hanya dapat dilanjutkan jika cart tidak kosong.
- [x] Confirm order menghasilkan order simulasi.
- [x] Order status dapat ditampilkan dan diperbarui dalam demo.
- [x] Empty states ditampilkan dengan benar.
- [x] Tidak ada console error atau link/button dead-end.
- [x] Image fallback bekerja jika foto gagal dimuat.


## Task 11 — Final Review and Handoff

- [x] Pastikan semua halaman mengikuti design system.
- [x] Pastikan scope tetap customer-only prototype.
- [x] Pastikan hanya HTML, CSS, dan JavaScript vanilla yang digunakan.
- [x] Rapikan struktur dan nama class/variable agar mudah dipahami.
- [x] Hapus kode, style, atau asset yang tidak digunakan.
- [x] Buat README singkat jika diperlukan, berisi cara menjalankan prototype dan penjelasan bahwa data bersifat simulasi.
- [x] Berikan ringkasan hasil: halaman, interaksi, file utama, cara menjalankan, dan known limitations.

## Task 12 — Project Structure & UI Navigation

- [x] Buat halaman utama `index.html` sebagai entry point untuk memilih UI User atau UI Operational.
- [x] Pisahkan UI User ke folder `/user` dan pertahankan seluruh desain, fitur, interaksi, serta asset yang sudah selesai.
- [x] Buat folder `/operational` untuk UI gabungan Kasir dan Dapur.
- [x] Siapkan struktur dasar UI Operational berupa `index.html`, `css/style.css`, `js/script.js`, dan `assets/` tanpa membuat desain UI terlebih dahulu.
- [x] Pastikan halaman utama memiliki navigasi menuju UI User (`/user/index.html`) dan UI Operational (`/operational/index.html`).
- [x] Pastikan seluruh path CSS, JavaScript, gambar, font, dan asset tetap berfungsi setelah pemisahan folder.
- [x] Pastikan UI User tidak mengalami perubahan desain maupun fungsi akibat restrukturisasi.
- [x] Pastikan UI User dan UI Operational memiliki struktur file dan asset yang terpisah agar tidak saling mengganggu.
- [x] Gunakan HTML, CSS, dan JavaScript vanilla tanpa menambahkan framework, backend, database, atau API.
- [x] Pastikan navigasi dari `index.html` menuju kedua UI berjalan dengan baik.
- [x] Periksa seluruh halaman dan interaksi yang sudah ada untuk memastikan tidak ada error setelah perubahan struktur.
- [x] Jangan memulai desain atau pengembangan UI Operational sebelum mendapatkan konfirmasi.
- [x] Setelah selesai, berikan ringkasan perubahan struktur folder, file yang dibuat atau dipindahkan, hasil pengecekan, serta kendala jika ada.

## Task 13 — UI Operational: Layout & Dashboard

- [x] Pelajari kembali PRD, requirement, tasks, dan design system yang sudah ada sebelum memulai desain.
- [x] Periksa struktur folder `/operational` dan pastikan tidak mengubah UI User yang sudah selesai.
- [x] Buat layout utama UI Operational dengan struktur dashboard yang rapi, modern, dan profesional.
- [x] Terapkan desain yang konsisten dengan branding Warung Makan Sambal Setan, meliputi warna, typography, spacing, komponen, dan style button.
- [x] Buat sidebar navigasi untuk mengakses Dashboard, Pesanan, Antrean Dapur, Pembayaran, dan Riwayat Transaksi.
- [x] Buat header dashboard yang menampilkan nama halaman, informasi waktu, dan elemen pendukung operasional yang relevan.
- [x] Buat ringkasan statistik berupa total pesanan masuk, pesanan sedang diproses, pesanan siap disajikan, dan pesanan selesai.
- [x] Buat section ringkasan aktivitas pesanan terbaru dengan informasi nomor pesanan, meja, waktu, total pembayaran, dan status.
- [x] Buat section visual ringkasan aktivitas operasional yang relevan, tanpa menambahkan elemen dashboard yang tidak memiliki fungsi jelas.
- [x] Gunakan data dummy untuk seluruh informasi dashboard.
- [x] Pastikan layout responsif dan nyaman digunakan pada desktop maupun tablet.
- [x] Gunakan HTML, CSS, dan JavaScript vanilla tanpa framework, backend, database, maupun API.
- [x] Pastikan struktur kode, komponen, dan asset tersusun rapi serta mudah dikembangkan pada task berikutnya.
- [x] Jangan mengimplementasikan fitur pengelolaan pesanan, proses dapur, pembayaran, maupun riwayat transaksi secara penuh pada task ini.
- [x] Jangan mengubah desain, fitur, struktur, maupun asset UI User yang sudah selesai.
- [x] Lakukan pengecekan layout, navigasi, responsivitas, dan seluruh interaksi yang telah dibuat.
- [x] Setelah selesai, berikan ringkasan hasil pengerjaan, file yang dibuat atau diubah, hasil pengecekan, serta kendala jika ada.

## Task 14 — UI Operational: Manajemen Pesanan

- [x] Pelajari struktur UI Operational dan hasil pengerjaan Task 13 sebelum memulai.
- [x] Pertahankan layout, sidebar, header, design system, dan komponen dashboard yang sudah dibuat.
- [x] Buat halaman atau section Manajemen Pesanan yang terintegrasi dengan layout utama UI Operational.
- [x] Buat tampilan daftar pesanan yang rapi, informatif, dan mudah digunakan oleh staf.
- [x] Tampilkan informasi pesanan berupa nomor pesanan, nomor meja, waktu pemesanan, daftar item, jumlah item, total harga, dan status pesanan.
- [x] Buat kategori atau filter pesanan berdasarkan status, seperti Semua Pesanan, Menunggu, Diproses, Siap Disajikan, dan Selesai.
- [x] Buat fitur pencarian pesanan berdasarkan nomor pesanan atau nomor meja.
- [x] Buat detail pesanan yang dapat dibuka untuk melihat item makanan, jumlah, harga, catatan pelanggan, dan total pesanan.
- [x] Buat interaksi untuk menerima pesanan dan mengubah status pesanan sesuai alur operasional.
- [x] Buat indikator visual yang jelas untuk membedakan setiap status pesanan.
- [x] Gunakan data dummy dengan struktur yang konsisten agar dapat digunakan pada Task 15, Task 16, dan Task 17.
- [x] Pastikan daftar pesanan, detail pesanan, filter, pencarian, dan tombol aksi berfungsi menggunakan JavaScript.
- [x] Gunakan HTML, CSS, dan JavaScript vanilla tanpa framework, backend, database, maupun API.
- [x] Pastikan tampilan responsif dan tetap nyaman digunakan pada desktop maupun tablet.
- [x] Jangan mengubah UI User maupun merusak layout dan komponen UI Operational yang sudah dibuat pada Task 13.
- [x] Lakukan pengecekan seluruh fitur, navigasi, filter, pencarian, detail, dan perubahan status pesanan.
- [x] Setelah selesai, berikan ringkasan hasil pengerjaan, file yang dibuat atau diubah, hasil pengecekan, serta kendala jika ada.

## Task 15 — UI Operational: Antrean & Operasional Dapur

- [x] Pelajari hasil Task 13 dan Task 14, termasuk layout, design system, dan struktur data pesanan yang sudah dibuat.
- [x] Pertahankan layout utama UI Operational dan konsistensi seluruh komponen yang sudah tersedia.
- [x] Buat halaman atau section Antrean Dapur yang terintegrasi dengan UI Operational.
- [x] Buat tampilan antrean dapur yang memudahkan staf melihat dan mengelola pesanan yang perlu disiapkan.
- [x] Kelompokkan pesanan berdasarkan status pengerjaan, seperti Menunggu, Sedang Dimasak, dan Siap Disajikan.
- [x] Tampilkan informasi nomor pesanan, nomor meja, waktu pesanan, item makanan, jumlah, catatan khusus, dan status pengerjaan.
- [x] Buat tampilan kartu atau daftar pesanan dengan hierarki informasi yang jelas agar mudah dibaca saat operasional berlangsung.
- [x] Buat indikator waktu tunggu atau durasi pengerjaan untuk membantu staf memprioritaskan pesanan.
- [x] Buat interaksi untuk memulai pengerjaan pesanan, menyelesaikan proses memasak, dan mengubah status menjadi Siap Disajikan.
- [x] Pastikan perubahan status pesanan pada Antrean Dapur tersinkronisasi dengan Manajemen Pesanan dan Dashboard menggunakan data dummy yang sama.
- [x] Buat penanda visual untuk pesanan yang memiliki catatan khusus, seperti tingkat kepedasan, permintaan tambahan, atau catatan pelanggan.
- [x] Pastikan tombol aksi, perubahan status, dan navigasi berfungsi menggunakan JavaScript.
- [x] Gunakan HTML, CSS, dan JavaScript vanilla tanpa framework, backend, database, maupun API.
- [x] Pastikan tampilan responsif dan nyaman digunakan pada desktop maupun tablet.
- [x] Jangan mengubah UI User maupun merusak layout, data, dan fitur UI Operational yang telah dibuat sebelumnya.
- [x] Lakukan pengecekan alur antrean, perubahan status, sinkronisasi data dummy, navigasi, dan seluruh interaksi.
- [x] Setelah selesai, berikan ringkasan hasil pengerjaan, file yang dibuat atau diubah, hasil pengecekan, serta kendala jika ada.

## Task 16 — UI Operational: Kasir & Pembayaran

- [x] Pelajari hasil Task 13, Task 14, dan Task 15 sebelum memulai pengerjaan.
- [x] Pertahankan layout utama, design system, navigasi, dan struktur data pesanan UI Operational yang sudah dibuat.
- [x] Buat halaman atau section Kasir & Pembayaran yang terintegrasi dengan UI Operational.
- [x] Buat tampilan daftar pesanan yang membutuhkan pembayaran dan memudahkan kasir memilih transaksi.
- [x] Tampilkan informasi nomor pesanan, nomor meja, daftar item, jumlah, harga per item, subtotal, dan total pembayaran.
- [x] Buat detail tagihan yang rapi dan mudah dibaca oleh kasir.
- [x] Buat simulasi pemilihan metode pembayaran, seperti tunai atau metode pembayaran lainnya yang relevan dengan kebutuhan prototype.
- [x] Buat simulasi input nominal uang yang diterima kasir dan perhitungan uang kembalian untuk pembayaran tunai.
- [x] Buat interaksi konfirmasi pembayaran dengan validasi nominal dan status pembayaran.
- [x] Buat indikator visual yang membedakan pesanan Belum Dibayar dan Sudah Dibayar.
- [x] Pastikan pesanan yang telah dibayar diperbarui pada Dashboard dan Manajemen Pesanan menggunakan data dummy yang sama.
- [x] Pastikan transaksi yang berhasil dibayar dapat diteruskan ke Riwayat Transaksi pada Task 17.
- [x] Gunakan JavaScript untuk simulasi perhitungan, pemilihan metode pembayaran, validasi, dan perubahan status pembayaran.
- [x] Gunakan HTML, CSS, dan JavaScript vanilla tanpa framework, backend, database, maupun API.
- [x] Pastikan tampilan responsif dan nyaman digunakan pada desktop maupun tablet.
- [x] Jangan mengubah UI User maupun merusak fitur, layout, dan data UI Operational yang telah dibuat sebelumnya.
- [x] Lakukan pengecekan seluruh alur pembayaran, validasi nominal, perubahan status, sinkronisasi data, dan navigasi.
- [x] Setelah selesai, berikan ringkasan hasil pengerjaan, file yang dibuat atau diubah, hasil pengecekan, serta kendala jika ada.

## Task 17 — UI Operational: Riwayat Transaksi

- [x] Pelajari hasil Task 13 hingga Task 16, termasuk layout, design system, dan struktur data transaksi.
- [x] Pertahankan layout utama UI Operational dan konsistensi komponen yang sudah dibuat.
- [x] Buat halaman atau section Riwayat Transaksi yang terintegrasi dengan UI Operational.
- [x] Buat tampilan daftar transaksi yang sudah selesai dan memiliki informasi pembayaran.
- [x] Tampilkan informasi transaksi berupa nomor transaksi, nomor pesanan, nomor meja, tanggal, waktu, total pembayaran, metode pembayaran, dan status transaksi.
- [x] Buat fitur pencarian berdasarkan nomor transaksi, nomor pesanan, atau nomor meja.
- [x] Buat filter transaksi berdasarkan tanggal, metode pembayaran, dan status transaksi jika relevan.
- [x] Buat detail transaksi yang dapat dibuka untuk melihat rincian item, jumlah, harga, subtotal, total, metode pembayaran, dan informasi pembayaran.
- [x] Buat ringkasan transaksi yang menampilkan jumlah transaksi dan total pendapatan dari data dummy.
- [x] Buat interaksi untuk membuka detail transaksi dan menavigasi kembali ke daftar riwayat.
- [x] Pastikan transaksi yang telah diselesaikan pada Task 16 muncul secara konsisten pada Riwayat Transaksi.
- [x] Gunakan data dummy dengan struktur konsisten dan JavaScript untuk seluruh pencarian, filter, ringkasan, dan interaksi.
- [x] Gunakan HTML, CSS, dan JavaScript vanilla tanpa framework, backend, database, maupun API.
- [x] Pastikan tampilan responsif dan nyaman digunakan pada desktop maupun tablet.
- [x] Jangan mengubah UI User maupun merusak fitur, layout, dan data UI Operational yang telah dibuat sebelumnya.
- [x] Lakukan pengecekan seluruh fitur, pencarian, filter, detail transaksi, ringkasan, navigasi, dan konsistensi data.
- [x] Setelah selesai, berikan ringkasan hasil pengerjaan, file yang dibuat atau diubah, hasil pengecekan, serta kendala jika ada.

## Task 18 — Final Review & Penyempurnaan UI Operational

- [x] Periksa keseluruhan UI Operational dari Task 13 hingga Task 17.
- [x] Pastikan Dashboard, Manajemen Pesanan, Antrean Dapur, Kasir & Pembayaran, dan Riwayat Transaksi telah terintegrasi dalam satu UI.
- [x] Pastikan seluruh halaman menggunakan design system yang konsisten, meliputi warna, typography, spacing, komponen, button, card, modal, dan status badge.
- [x] Periksa kembali layout, hierarki informasi, keterbacaan, alignment, spacing, dan kenyamanan penggunaan.
- [x] Pastikan navigasi sidebar, header, perpindahan halaman, modal, dropdown, filter, pencarian, dan seluruh tombol berfungsi.
- [x] Pastikan perubahan status pesanan tersinkronisasi pada Dashboard, Manajemen Pesanan, dan Antrean Dapur.
- [x] Pastikan alur pembayaran memperbarui status pembayaran dan meneruskan transaksi ke Riwayat Transaksi.
- [x] Pastikan seluruh data dummy memiliki struktur konsisten dan tidak menimbulkan konflik antarhalaman.
- [x] Periksa responsivitas UI pada berbagai ukuran layar desktop dan tablet.
- [x] Perbaiki bug, tampilan yang tidak konsisten, interaksi yang tidak berfungsi, dan komponen yang bermasalah.
- [x] Rapikan struktur file, nama class, variable, fungsi, dan asset agar mudah dipahami serta dikembangkan.
- [x] Hapus kode, style, fungsi, maupun asset yang tidak digunakan jika aman untuk dilakukan.
- [x] Pastikan seluruh prototype tetap menggunakan HTML, CSS, dan JavaScript vanilla tanpa framework, backend, database, maupun API.
- [x] Jangan mengubah, merusak, atau melakukan redesign terhadap UI User yang sudah selesai.
- [x] Pastikan seluruh UI Operational dapat dijalankan dan digunakan sebagai prototype secara utuh.
- [x] Setelah selesai, berikan ringkasan final berupa halaman, fitur, interaksi, struktur file, cara menjalankan prototype, hasil pengecekan, dan known limitations.

## Definition of Done

Prototype selesai jika semua screen pelanggan (Home/Menu, Detail, Cart, Checkout, Order Status) telah dibuat, navigasi dan interaksi utama berfungsi menggunakan data simulasi, layout mobile-first telah diperiksa, tidak ada error kritis, serta seluruh batas scope dalam PRD dan requirement dipatuhi.
