# Product Requirements Document (PRD)
**Project Name:** FinTrack (Nama Sementara)
**Platform:** Web Application (Responsive/Mobile-Friendly)

## 1. Project Overview
Aplikasi pencatatan keuangan pribadi yang all-in-one. Berbeda dengan aplikasi pencatat kas biasa, aplikasi ini tidak hanya melacak uang masuk dan keluar, tetapi juga membantu user mencapai target tabungan (wishlist) dan memonitor utang-piutang dengan orang lain agar tidak ada yang terlewat.

## 2. Target User
Individu umum yang ingin mengelola keuangan pribadi dengan lebih rapi, merencanakan pembelian barang impian, dan melacak riwayat utang-piutang personal tanpa harus menggunakan aplikasi yang terlalu kompleks.

## 3. Core Features (MVP)

### A. Manajemen Transaksi (Income & Expense)
*   User dapat mencatat **Pemasukan** (Gaji, Bonus, dll).
*   User dapat mencatat **Pengeluaran** (Makan, Transportasi, Tagihan, dll).
*   Form input mencakup: Tanggal, Kategori, Nominal, dan Catatan opsional.
*   Dashboard utama menampilkan total saldo saat ini, total pemasukan, dan total pengeluaran bulan ini.

### B. Tabungan Target (Wishlist & Goals)
*   User dapat membuat target tabungan baru (misal: "Beli Laptop", "Liburan ke Bali").
*   Input mencakup: Nama Target, Nominal Target (Goal), dan Tenggat Waktu (Opsional).
*   User dapat menambahkan riwayat setoran (top-up) ke dalam target tabungan tertentu.
*   UI menampilkan *progress bar* persentase uang yang sudah terkumpul.

### C. Manajemen Utang Piutang (Debts & Loans)
*   **Utang (Payables):** Catatan uang yang user pinjam dari orang lain (User berutang).
*   **Piutang (Receivables):** Catatan uang yang dipinjam orang lain (Orang berutang ke user).
*   Input mencakup: Nama Orang, Tipe (Utang/Piutang), Nominal, Tanggal, dan Status (Belum Lunas / Lunas).
*   Tombol aksi cepat untuk menandai "Lunas" (Mark as Paid).

## 4. User Flow Utama
1. **Homepage/Dashboard:** User melihat ringkasan keuangan (Saldo, Ringkasan Pemasukan/Pengeluaran).
2. **Navigasi Bawah/Samping:** Terdapat tab/menu untuk "Transaksi", "Tabungan", dan "Utang Piutang".
3. **Tambah Data (Floating Action Button):** Tombol global (+) untuk secara cepat menambah Transaksi Baru, Tabungan Baru, atau Catatan Utang Baru.

## 5. Phase 1 Implementation Plan (Untuk AI Prompting)
*   **Step 1:** Inisialisasi project dan setup routing dasar (Dashboard, Halaman Transaksi, Halaman Tabungan, Halaman Utang).
*   **Step 2:** Pembuatan UI komponen statis (Card saldo, List transaksi, Progress bar tabungan).
*   **Step 3:** Setup Database dan integrasi API untuk operasi CRUD Transaksi.
*   **Step 4:** Integrasi fitur Tabungan (Wishlist).
*   **Step 5:** Integrasi fitur Utang Piutang.