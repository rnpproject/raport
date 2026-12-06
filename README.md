# Aplikasi Raport PAUD — Next.js + Vercel + Supabase

Versi cloud dari **Aplikasi Raport PAUD (Kurikulum Merdeka)** yang siap di-deploy ke **Vercel** dengan database **Supabase (PostgreSQL)**.

## Fitur Utama
- **Login NPSN + PIN tanpa halaman pendaftaran**:
  - Jika NPSN belum ada di database Supabase, ruang kerja sekolah **dibuat otomatis** menggunakan PIN yang dimasukkan.
  - Jika NPSN sudah ada, sistem memverifikasi PIN (`scrypt` + salt acak + `timingSafeEqual`) dan memuat data sekolah dari Supabase.
  - Sesi disimpan dengan cookie `HttpOnly` bertanda tangan HMAC-SHA256 (`raport_session`).
- **Mode Demo Tanpa Login**:
  - Tombol **"Coba Mode Demo (Tanpa Login)"** langsung memuat data contoh siap pakai (`PAUD AN-NURHIKMAH`, `KHUSNUL KHOTIMAH`, 264 Bank Kalimat) yang tersimpan lokal di browser tanpa perlu akun Supabase.
- **27 Penilaian Lengkap & 264 Bank Kalimat**:
  - 12 Lingkup Intrakurikuler (3 Elemen), 8 Dimensi Profil Lulusan, dan 7 Kebiasaan Murid Indonesia Hebat.
- **7 Halaman A4 Siap Cetak**:
  - Pratinjau langsung, Cetak/Simpan PDF (1 anak atau semua), dan Ekspor Word (`.doc`).

---

## 1. Setup Database Supabase
1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor -> New Query**, lalu jalankan isi file `supabase/schema.sql`.
3. Buka **Project Settings -> API**, lalu catat:
   - `Project URL` (`SUPABASE_URL`)
   - `service_role` secret key (`SUPABASE_SERVICE_ROLE_KEY`)

## 2. Jalankan di Komputer Lokal
```bash
cd web-nextjs
cp .env.example .env.local
# Isi SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, dan SESSION_SECRET di .env.local
npm install
npm run dev
```
Buka `http://localhost:3000`.
*(Jika `.env.local` belum diisi, Anda tetap bisa langsung mencoba Mode Demo tanpa login.)*

## 3. Deploy ke Vercel
1. Push folder `web-nextjs` ke GitHub (atau pilih **Root Directory: `web-nextjs`** saat import di Vercel).
2. Tambahkan **Environment Variables** di Vercel Project Settings:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SESSION_SECRET` (string acak minimal 32 karakter)
3. Klik **Deploy**.
