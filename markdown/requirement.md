# Requirements — UI Prototype Sambal Setan


Dokumen ini menjabarkan kebutuhan visual, halaman, interaksi, dan batasan implementasi prototype. Semua requirement harus mengikuti PRD.


## 1. Requirement Teknis

- REQ-TECH-01: Gunakan HTML5, CSS3, dan vanilla JavaScript saja.
- REQ-TECH-02: Jangan gunakan React, Vue, Angular, Svelte, jQuery, utility CSS framework, Bootstrap, atau build tool kecuali pengguna menyetujui perubahan scope.
- REQ-TECH-03: Prototype berjalan sebagai website statis di browser.
- REQ-TECH-04: Pisahkan markup, stylesheet, dan JavaScript ke file yang jelas dan terorganisir.
- REQ-TECH-05: Gunakan data contoh lokal JavaScript; jangan membuat backend, API, database, atau integrasi layanan.
- REQ-TECH-06: Jangan menambahkan dependency hanya untuk hal yang bisa dibuat sederhana dengan vanilla JS/CSS.
- REQ-TECH-07: Pastikan kode dapat dijalankan tanpa proses build khusus.

## 2. Responsive Requirements

- REQ-RESP-01: Desain mobile-first; smartphone adalah target utama.
- REQ-RESP-02: Optimalkan tampilan pada lebar 360, 375, 390, dan 430 px.
- REQ-RESP-03: Jangan membuat desktop-first layout, sidebar desktop, atau navbar desktop sebagai fokus utama.
- REQ-RESP-04: Pada layar lebih lebar, konten boleh dibatasi lebar maksimal dan tetap nyaman, tetapi jangan mengubah prototype menjadi dashboard desktop.
- REQ-RESP-05: Semua target sentuh (button, chips, quantity controls) cukup besar dan memiliki jarak yang nyaman.
- REQ-RESP-06: Hindari horizontal overflow pada viewport smartphone, kecuali strip kategori yang memang dapat digulir horizontal.

## 3. Design System Requirements

- REQ-DS-01: Gunakan primary red `#B92C22`.
- REQ-DS-02: Gunakan deep red `#8F1D17`.
- REQ-DS-03: Gunakan warm cream `#FFF4E8` sebagai background utama.
- REQ-DS-04: Gunakan dark text `#272321`.
- REQ-DS-05: Gunakan muted text `#85766D`.
- REQ-DS-06: Gunakan gold accent `#E8A63E` secara hemat.
- REQ-DS-07: Gunakan font sans-serif modern; prefer Poppins atau Plus Jakarta Sans dengan fallback lokal.
- REQ-DS-08: Tetapkan token CSS variables untuk warna, spacing, radius, shadow, dan typography.
- REQ-DS-09: Komponen seperti button, card, chip, modal, form control, dan navigation harus memiliki style konsisten.
- REQ-DS-10: Visual harus food-centric, menggunakan foto makanan realistis berkualitas dan layout yang tidak terlalu ramai.
- REQ-DS-11: Gunakan ikon sederhana dan konsisten; jangan mengganti ikon dengan emoji di setiap tombol.

## 4. Halaman dan Fitur

### 4.1 Home / Menu
- REQ-HOME-01: Tampilkan identitas Sambal Setan dan greeting singkat.
- REQ-HOME-02: Tampilkan nomor meja contoh, default `Meja 08`.
- REQ-HOME-03: Tampilkan cart indicator beserta jumlah item.
- REQ-HOME-04: Tampilkan hero/promotional banner dengan foto makanan dan headline `Pedasnya Bikin Nagih!`.
- REQ-HOME-05: Tampilkan search input dengan placeholder `Cari makanan favoritmu...`.
- REQ-HOME-06: Tampilkan kategori horizontal: Semua, Ayam, Ikan, Bebek, Minuman, Tambahan.
- REQ-HOME-07: Kategori aktif memiliki tampilan selected yang jelas.
- REQ-HOME-08: Tampilkan daftar menu dalam grid 2 kolom pada smartphone, card tidak terlalu sempit.
- REQ-HOME-09: Menu card mencakup foto, nama, deskripsi singkat, harga Rupiah, dan add button.
- REQ-HOME-10: Menu contoh sekurangnya mencakup Ayam Geprek Sambal Setan (Rp18.000), Ayam Goreng Sambal Bawang (Rp17.000), Lele Goreng Sambal Setan (Rp15.000), Bebek Goreng Pedas (Rp25.000), Nasi Goreng Setan (Rp20.000), dan Es Teh Manis (Rp5.000).
- REQ-HOME-11: Search memfilter menu berdasarkan nama atau deskripsi.
- REQ-HOME-12: Filter kategori bekerja dan dapat dikombinasikan secara wajar dengan search.
- REQ-HOME-13: Add action menambahkan menu ke cart dan memberikan feedback visual.
- REQ-HOME-14: Tampilkan sticky cart summary ketika cart memiliki item, dengan jumlah item, subtotal, dan CTA `Lihat Keranjang`.
- REQ-HOME-15: Bottom navigation mobile memiliki Beranda, Menu, Pesanan, dan Akun. Akun hanya berupa placeholder informatif jika tidak ada fitur akun dalam scope; jangan membuat autentikasi.

### 4.2 Food Detail
- REQ-DETAIL-01: Tampilkan foto besar, nama menu, harga, deskripsi, dan tombol kembali.
- REQ-DETAIL-02: Untuk makanan pedas, sediakan pilihan tingkat pedas: Tidak pedas, Sedang, Pedas, Extra pedas.
- REQ-DETAIL-03: Tampilkan quantity selector (minus/plus) dengan jumlah minimum 1.
- REQ-DETAIL-04: Sediakan input catatan item, contoh placeholder `Contoh: sambal dipisah, jangan terlalu matang`.
- REQ-DETAIL-05: CTA `Tambah ke Keranjang` memasukkan item, opsi, jumlah, dan catatan ke state cart.
- REQ-DETAIL-06: Pilihan tingkat pedas boleh disembunyikan atau diganti opsi yang relevan untuk minuman/menu non-pedas.

### 4.3 Cart
- REQ-CART-01: Tampilkan item yang dipilih beserta thumbnail, nama, opsi tingkat pedas, catatan item, harga, dan quantity.
- REQ-CART-02: Pengguna dapat menambah/mengurangi quantity.
- REQ-CART-03: Pengguna dapat menghapus item.
- REQ-CART-04: Subtotal dihitung ulang secara langsung.
- REQ-CART-05: Cart empty state menyediakan CTA kembali ke menu.
- REQ-CART-06: CTA checkout hanya aktif ketika cart berisi item.

### 4.4 Checkout
- REQ-CHECKOUT-01: Tampilkan nomor meja contoh `Meja 08`.
- REQ-CHECKOUT-02: Tampilkan ringkasan item, quantity, subtotal, dan total.
- REQ-CHECKOUT-03: Sediakan catatan pesanan umum.
- REQ-CHECKOUT-04: Tampilkan informasi `Pembayaran dilakukan di kasir.`
- REQ-CHECKOUT-05: CTA `Konfirmasi Pesanan` menghasilkan pesanan simulasi, bukan transaksi nyata.
- REQ-CHECKOUT-06: Jangan tampilkan payment gateway, kartu kredit, transfer online, atau pembayaran digital.

### 4.5 Order Status
- REQ-STATUS-01: Setelah checkout, tampilkan nomor pesanan contoh yang dihasilkan saat runtime (misalnya format `SS-024`).
- REQ-STATUS-02: Tampilkan nomor meja, item, dan total pesanan.
- REQ-STATUS-03: Tampilkan timeline status: Pesanan diterima → Sedang disiapkan → Siap disajikan → Pesanan selesai.
- REQ-STATUS-04: Status dapat disimulasikan melalui kontrol UI atau tombol demonstrasi yang jelas; jangan mengklaim terhubung ke dapur sungguhan.
- REQ-STATUS-05: Tampilkan empty state jika belum ada pesanan yang dibuat.

## 5. Navigasi dan Interaksi Global

- REQ-NAV-01: Navigasi antar-screen berjalan tanpa reload yang mengganggu (boleh menggunakan state sederhana atau hash routing vanilla JS).
- REQ-NAV-02: Tombol back pada detail/cart/checkout/status mengarah ke screen sebelumnya atau jalur yang masuk akal.
- REQ-NAV-03: Bottom navigation bekerja untuk screen yang tersedia; screen Pesanan menampilkan status/riwayat simulasi.
- REQ-NAV-04: Akun boleh menampilkan halaman placeholder yang menjelaskan fitur akun tidak termasuk prototype; jangan membuat login/register.
- REQ-NAV-05: Gunakan toast, badge, atau feedback kecil untuk add/remove/update/confirm.
- REQ-NAV-06: Jangan meninggalkan tombol tanpa aksi; bila fitur tidak termasuk scope, tampilkan dengan jelas sebagai placeholder/nonaktif.

## 6. Accessibility dan Usability

- REQ-A11Y-01: Gunakan label atau accessible name untuk input dan tombol ikon.
- REQ-A11Y-02: Kontras teks dan tombol harus memadai.
- REQ-A11Y-03: Jangan mengandalkan warna saja untuk menunjukkan state.
- REQ-A11Y-04: Form input dapat digunakan dengan keyboard.
- REQ-A11Y-05: Sediakan focus state yang terlihat.
- REQ-A11Y-06: Gambar menu memiliki alt text yang relevan.
- REQ-A11Y-07: Hormati `prefers-reduced-motion` dan hindari animasi yang mengganggu.

## 7. Data Contoh dan Perhitungan

- REQ-DATA-01: Buat struktur data menu terpusat dalam JavaScript, bukan menulis data berulang di banyak tempat.
- REQ-DATA-02: Format harga menggunakan Rupiah (`Rp`) dan pemisah ribuan Indonesia.
- REQ-DATA-03: Subtotal/total dihitung dari harga × quantity; tidak ada pajak, biaya layanan, atau biaya tambahan yang tidak ditentukan dalam scope.
- REQ-DATA-04: Data menu, order number, dan status adalah data simulasi.
- REQ-DATA-05: Gunakan foto makanan yang sesuai. Jika memakai remote image, sediakan fallback ketika gambar gagal dimuat.

## 8. Content Tone

- Bahasa UI: Bahasa Indonesia.
- Copywriting pendek, natural, ramah, dan sesuai restoran lokal.
- Hindari lorem ipsum.
- Jangan menambah klaim promosi, harga, menu, atau kebijakan yang tidak ada di requirements tanpa menjadikannya data contoh yang mudah diganti.

## 9. Batas Scope yang Wajib Dipatuhi

Prototype ini hanya frontend visual/interaktif pelanggan. Jangan mengembangkan dashboard admin, dashboard dapur, backend, database, API, authentication, pembayaran online, atau fitur sistem produksi. Jangan mengubah stack HTML/CSS/JavaScript vanilla tanpa persetujuan pengguna.
