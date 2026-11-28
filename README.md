# Sambal Setan: UI Prototype

## Menjalankan

Jalankan server static dari folder proyek:

```bash
python3 -m http.server 8000
```

Buka `http://127.0.0.1:8000`.

Pilih `UI User` atau `UI Operational` dari halaman utama. Keduanya berjalan
sebagai prototype lokal dengan data simulasi.

## Struktur

- `index.html`: entry point pemilihan UI.
- `user/`: UI pelanggan yang sudah selesai.
- `user/index.html`: markup UI User.
- `user/css/styles.css`: design tokens dan komponen UI User.
- `user/js/data.js`: data menu simulasi.
- `user/js/app.js`: state, render screen, dan interaksi UI User.
- `user/assets/placeholder.svg`: fallback gambar.
- `operational/`: UI Dashboard, Pesanan, Dapur, Kasir, dan Riwayat.
- `markdown/`: PRD, requirements, dan task list.

Data pesanan hanya hidup selama halaman terbuka. Prototype tidak memakai
backend, API, database, autentikasi, payment gateway, atau layanan produksi.

## Arah UI Operational

- Deep red sidebar membedakan area kerja staf dari UI pelanggan.
- Cream workspace menjaga tabel dan status tetap mudah dibaca.
- Statistik ditempatkan di atas karena staf perlu membaca beban kerja lebih dulu.
- Tabel pesanan dipakai karena nomor order, meja, waktu, total, dan status perlu dibandingkan.
- Grafik batang menunjukkan distribusi status tanpa menambah dashboard dekoratif.
- Navigasi mobile berubah menjadi strip horizontal agar semua modul tetap mudah dijangkau.
