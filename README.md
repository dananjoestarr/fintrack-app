# FinTrack

Aplikasi pencatat keuangan elegan bergaya iOS yang dirancang untuk memberikan pengalaman pengguna yang mulus, cepat, dan modern. FinTrack membantu Anda mengelola arus kas bulanan, target tabungan, serta pencatatan utang-piutang.

## ✨ Fitur Utama
- **Dashboard Ringkasan & Analisis**: Pantau arus kas masuk dan keluar secara instan lengkap dengan Donut Chart yang elegan.
- **Manajemen Tabungan**: Tetapkan target tabungan (Wishlist) impian Anda dan simpan progres secara bertahap.
- **Utang & Piutang**: Lacak siapa berhutang kepada siapa. Setiap pelunasan terintegrasi otomatis dengan Saldo Kas Anda.
- **Estetika Apple / iOS**: Animasi mikro (*micro-interactions*), transisi halaman halus, sudut membulat, dan *toast notifications* (Pill Shape) bergaya premium.
- **Mobile-Responsive**: Layar kecil? Tidak masalah. UI akan menyesuaikan diri dengan sistem *Sheet Drawer*.

## 🛠️ Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **UI Components**: Shadcn UI, Recharts, Lucide Icons
- **Database & Auth**: Supabase

## 🚀 Instalasi Lokal (Development)

1. Clone repositori ini ke komputer Anda.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy file `.env.example` menjadi `.env.local` dan isi kredensial Supabase Anda.
   ```bash
   cp .env.example .env.local
   ```
4. Jalankan *development server*:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` di *browser*.

## 🔒 Konfigurasi Supabase
Anda perlu membuat project baru di [Supabase](https://supabase.com/). Buat tabel berikut di menu SQL Editor:
- `transactions` (id, user_id, type, category, amount, note, transaction_date, created_at)
- `wishlists` (id, user_id, item_name, target_amount, saved_amount, target_date, created_at)
- `debts` (id, user_id, type, person_name, amount, note, due_date, status, created_at)

Pastikan mengaktifkan Supabase Email/Password Authentication.
