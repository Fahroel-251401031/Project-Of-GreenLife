# GreenLife

Website komunitas peduli lingkungan **GreenLife** ("Bumi lebih hijau. Mulai dari kita."). Pengunjung dapat melihat program, kegiatan, dan galeri, serta mendaftar sebagai relawan. Admin dapat login dan mengelola seluruh data lewat dashboard.

Proyek ini dikembangkan untuk **UAS Pemrograman Web** dan **UAS Basis Data**. Frontend dibangun dengan React, sedangkan backend (database, autentikasi, dan keamanan data) memakai Supabase.

## Website Online

**https://project-of-greenlife.vercel.app**

Halaman login admin: **https://project-of-greenlife.vercel.app/admin/login**

## Akun Demo Admin

Akun ini khusus untuk demo dan pengujian.

| Email | Password |
| --- | --- |
| `[ISI: email akun demo admin]` | `[ISI: password akun demo admin]` |

> Mohon tidak menghapus data secara sembarangan, karena database dipakai bersama oleh seluruh anggota kelompok.

## Fitur

**Halaman publik**
- Beranda, program, kegiatan (dengan filter kategori), galeri, FAQ, dan statistik dampak
- Statistik jumlah kegiatan dan relawan dihitung dari data di database
- Formulir pendaftaran relawan yang tersimpan ke database

**Area admin** (hanya untuk akun dengan role `admin`)
- Login dan logout memakai Supabase Auth
- Route admin dilindungi dan hanya bisa dibuka setelah login
- Pengelolaan data (tambah, ubah, hapus) untuk program, kegiatan, galeri, pendaftar relawan, partisipasi, dan FAQ

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS |
| Backend | Supabase (PostgreSQL, Auth, Row Level Security) |
| Hosting | Vercel |

## Cara Menjalankan di Komputer

**Prasyarat:** Node.js (versi LTS) dan Git.

1. Clone repository dan masuk ke foldernya:
   ```bash
   git clone https://github.com/Fahroel-251401031/Project-Of-GreenLife.git
   cd Project-Of-GreenLife
   ```

2. Install dependensi:
   ```bash
   npm install
   ```

3. Buat file `.env` dari contoh yang tersedia:
   ```bash
   # Windows
   copy .env.example .env

   # macOS / Linux
   cp .env.example .env
   ```

4. Isi nilai pada `.env` (URL dan anon/publishable key ada di Supabase Dashboard, menu *Project Settings → API*):
   ```env
   VITE_SUPABASE_URL=
   VITE_SUPABASE_ANON_KEY=
   ```

5. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:5173` di browser.

Perintah lain:
```bash
npm run build     # build untuk production
npm run preview   # melihat hasil build secara lokal
npm run lint      # memeriksa kode dengan ESLint
```

> **Keamanan:** file `.env` tidak ikut di-commit. Frontend hanya memakai anon/publishable key. Key `service_role` atau secret **tidak boleh** dipakai di kode React maupun disimpan di repository.

## Struktur Folder

```
├── database/          # skrip SQL: seed data dan query
├── public/            # aset statis (gambar)
└── src/
    ├── components/    # komponen UI (Navbar, Kegiatan, Relawan, ProtectedRoute, dll.)
    ├── lib/           # supabaseClient.js (koneksi ke Supabase)
    ├── pages/         # halaman publik
    │   └── admin/     # halaman login dan dashboard admin
    ├── Services/      # fungsi akses data ke Supabase (satu file per modul)
    ├── App.jsx        # definisi route
    └── main.jsx
```

Komponen tidak membuat koneksi Supabase sendiri. Semua pemanggilan data lewat folder `Services/`, yang memakai satu client dari `src/lib/supabaseClient.js`.

## Database

Skema, data contoh, dan query ada di `database/seed_and_query.sql`. Jalankan melalui **SQL Editor** di Supabase.

Tabel utama: `profiles`, `programs`, `activities`, `volunteer_registrations`, `gallery_items`, beserta tabel pendukung untuk partisipasi dan FAQ.

**Keamanan data (RLS):**
- Pengunjung hanya dapat membaca data publik dan **menambah** pendaftaran relawan.
- Data pendaftar tidak dapat dibaca publik.
- Menambah, mengubah, dan menghapus data hanya untuk admin yang sudah login.

## Anggota Kelompok

| No | Nama | Peran |
| --- | --- | --- |
| 1 | Fahroel Munawar | Setup Supabase, skema database, Auth, dan RLS |
| 2 | Anasti Fitri Ramadhani | Modul relawan (formulir dan pengelolaan pendaftar) |
| 3 | Zwinly Panjaitan | Modul program, kegiatan, dan galeri |
| 4 | Lionel Hiskia Hutabarat | Data dummy, query analisis, dan laporan UAS Basis Data |
| 5 | Montela Beril Saragih | Integrasi frontend, pengujian, deployment, dan dokumentasi |
