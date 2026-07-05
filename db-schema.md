# Database Schema (Supabase / PostgreSQL)
**Project:** FinTrack

## General Rules
*   Semua tabel menggunakan `id` dengan tipe `UUID` sebagai Primary Key.
*   Semua tabel memiliki kolom `user_id` (UUID) yang merujuk pada `auth.users` bawaan Supabase untuk mengisolasi data per pengguna (Row Level Security).
*   Gunakan tipe data `DECIMAL` atau `NUMERIC` untuk nilai uang (amount).

## 1. Table: `transactions`
Menyimpan riwayat pemasukan dan pengeluaran harian.
*   `id` (uuid, primary key)
*   `user_id` (uuid, foreign key ke auth.users)
*   `type` (varchar) -> Value: 'INCOME' atau 'EXPENSE'
*   `amount` (numeric) -> Nominal uang
*   `category` (varchar) -> Contoh: 'Makanan', 'Gaji', 'Transportasi'
*   `transaction_date` (date) -> Tanggal transaksi terjadi
*   `note` (text, nullable) -> Catatan tambahan
*   `created_at` (timestamp) -> Default: now()

## 2. Table: `wishlists`
Menyimpan daftar target tabungan (wishlist).
*   `id` (uuid, primary key)
*   `user_id` (uuid, foreign key ke auth.users)
*   `target_name` (varchar) -> Nama barang/tujuan (Contoh: "Beli Laptop")
*   `target_amount` (numeric) -> Target uang yang ingin dicapai
*   `saved_amount` (numeric) -> Total uang yang sudah terkumpul (Default: 0)
*   `target_date` (date, nullable) -> Tenggat waktu target
*   `status` (varchar) -> Value: 'ONGOING' atau 'ACHIEVED' (Default: 'ONGOING')
*   `created_at` (timestamp) -> Default: now()

## 3. Table: `debts`
Menyimpan catatan utang (kita pinjam) dan piutang (orang pinjam).
*   `id` (uuid, primary key)
*   `user_id` (uuid, foreign key ke auth.users)
*   `person_name` (varchar) -> Nama orang yang bersangkutan
*   `type` (varchar) -> Value: 'PAYABLE' (Saya utang) atau 'RECEIVABLE' (Orang utang ke saya)
*   `amount` (numeric) -> Nominal uang
*   `status` (varchar) -> Value: 'UNPAID' atau 'PAID' (Default: 'UNPAID')
*   `due_date` (date, nullable) -> Tanggal jatuh tempo
*   `created_at` (timestamp) -> Default: now()
*   `note` (text, nullable) -> Catatan tambahan