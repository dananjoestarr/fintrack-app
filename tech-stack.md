# Tech Stack & Guidelines
**Project:** FinTrack (Personal Finance Tracker)

## Core Technologies
*   **Framework:** Next.js (App Router)
*   **Language:** TypeScript (Strict mode enabled)
*   **Styling:** Tailwind CSS
*   **UI Components:** shadcn/ui (Radix UI primitives)
*   **Icons:** Lucide React
*   **Database & Auth:** Supabase (PostgreSQL)

## AI Coding Guidelines (Rules)
1.  **Component Structure:** Selalu gunakan React Functional Components dengan hooks. Jangan gunakan class components.
2.  **Styling:** Gunakan Tailwind utility classes untuk semua styling. Jangan membuat file `.css` terpisah kecuali untuk konfigurasi global.
3.  **UI Library:** Prioritaskan penggunaan komponen `shadcn/ui` untuk elemen interaktif (Buttons, Inputs, Dialogs, Cards, Progress Bars).
4.  **Type Safety:** Definisikan tipe data (Interfaces/Types) di TypeScript untuk setiap objek (misal: Transaction, Wishlist, Debt) sebelum membuat komponen UI.
5.  **State Management:** Gunakan React Context atau Zustand jika dibutuhkan state global (misal: status login user), namun utamakan local state untuk form input.