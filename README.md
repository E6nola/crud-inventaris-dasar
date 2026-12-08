# CRUD Inventaris Dasar — Warehouse SKU Asset Manager

Sistem manajemen inventaris barang dan aset SKU alat tulis kantor (ATK) yang menyediakan **Static Live Demo** interaktif untuk GitHub Pages serta tetap menyimpan implementasi lengkap **PHP Native + MySQL (`inventaris.sql`)** beserta aset foto di folder `upload/`.

## Live Demo

- **GitHub Pages**: https://e6nola.github.io/crud-inventaris-dasar/

### Fitur Static Live Demo (`index.html`, `demo.css`, `demo.js`)

- **20 Dataset SKU Asli**: Terisi awal berdasarkan data tabel `barang` di `inventaris.sql` lengkap dengan foto produk pada direktori `upload/`.
- **CRUD SKU & Penyesuaian Stok Langsung**: Tambah, edit, hapus item SKU, serta tombol cepat `+/-` pergerakan stok per baris dengan penyimpanan `localStorage` dan tombol **Reset Demo**.
- **Pencarian & Filter Kesehatan Stok**: Pencarian instan kode/nama SKU, filter kategori, serta status stok (`In Stock`, `Low Stock`, `Out of Stock`).
- **Ringkasan KPI & Ekspor CSV**: Total SKU, total unit, valuasi modal & potensi jual, indikator stok menipis/habis, serta unduhan laporan **CSV**.

## Arsitektur Backend PHP & MySQL

Seluruh berkas backend PHP, skema database, dan direktori unggahan tetap dipertahankan tanpa modifikasi:

- `index.php` — Dashboard tabel inventaris dan pencarian langsung.
- `tambah.php`, `edit.php`, `hapus.php` — Operasi CRUD barang dengan *prepared statement* dan unggah foto ke `upload/`.
- `config.php` — Koneksi MySQLi.
- `inventaris.sql` — Struktur tabel `barang` dan 20 data awal.
- `style.css` — Stylesheet asli untuk versi PHP.

### Menjalankan Versi PHP Secara Lokal

1. Salin repositori ke folder `htdocs` (XAMPP/Laragon).
2. Buat database `inventaris` di MySQL lalu import `inventaris.sql`.
3. Akses melalui `http://localhost/crud-inventaris-dasar/index.php`.
