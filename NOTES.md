# Agats Studio — Project Notes & Roadmap

Catatan progres pengembangan website **Agats Studio**, daftar fitur yang sudah selesai, rencana pengembangan lanjutan, dan checklist saat nanti sudah membeli domain.

---

## 1. Yang Sudah Ditambahkan (Done)

### Backend & Database
- [x] Konfigurasi Next.js 15 full-stack (lepas `output: "export"` di `next.config.mjs`).
- [x] Skema PostgreSQL + Drizzle ORM (`src/db/schema.ts`) untuk tabel:
  - `admin_users` (akun admin/editor)
  - `posts` (Berita & Artikel bilingual EN/ID dengan blok konten terstruktur)
  - `inquiries` (pesan masuk dari halaman Contact)
- [x] Dual-mode repository (`src/lib/posts-repository.ts`, `src/lib/inquiries-repository.ts`):
  - Otomatis pakai **PostgreSQL** saat `DATABASE_URL` diisi.
  - Otomatis pakai **file JSON lokal** (`.local-data/`) saat `DATABASE_URL` kosong (bisa langsung jalan lokal tanpa setup DB dulu).
- [x] Script seed database (`npm run db:seed`) untuk admin default & migrasi artikel awal.
- [x] Validasi input memakai **Zod** (`src/lib/validation.ts`).

### Autentikasi & Keamanan
- [x] Login admin berbasis JWT `httpOnly` cookie (`src/lib/auth.ts`, `src/lib/auth-server.ts`) & password hashing `scrypt` (`src/lib/password.ts`).
- [x] Proteksi otomatis via `src/middleware.ts` untuk seluruh rute `/admin/*` dan `/api/admin/*`.

### API Routes
- [x] Auth API: `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`.
- [x] Public API: `GET /api/posts`, `GET /api/posts/[slug]`, `POST /api/contact` (simpan ke DB + opsional notifikasi email Resend).
- [x] Admin API: CRUD `/api/admin/posts`, `/api/admin/posts/[id]`, `/api/admin/inquiries`, `/api/admin/inquiries/[id]`.
- [x] Media Upload API: `POST /api/admin/upload` (otomatis ke **Vercel Blob** di production, atau `public/uploads/` di lokal, max 5MB).

### Admin Panel (`/admin/`)
- [x] Pemisahan route group `src/app/(site)/` (publik) dan `src/app/(admin)/` (admin tanpa preloader & custom cursor).
- [x] Halaman Login (`/admin/login/`).
- [x] Dashboard ringkasan statistik (`/admin/`).
- [x] Manajemen Berita & Artikel (`/admin/posts/`) — filter tipe, filter status, search, quick toggle Publish/Draft, hapus.
- [x] Editor Berita & Artikel (`/admin/posts/new/`, `/admin/posts/[id]/`) — tab bilingual **ID / EN**, visual block editor (`Heading`, `Paragraph`, `List`, `Quote`, `Callout`, `Stat`), upload cover image, kategori, palette warna, sumber/referensi.
- [x] Inbox Pesan Contact (`/admin/inquiries/`) — filter & ubah status (`Baru` / `Dibalas` / `Arsip`).

### Halaman Publik & SEO Dasar
- [x] Halaman `/`, `/blog/`, dan `/blog/[slug]/` terhubung langsung ke backend (Server Components + `revalidatePath`).
- [x] Tambahan filter **All / Articles / News** + search bar di `/blog/`.
- [x] Form `/contact/` terhubung langsung ke `POST /api/contact`.
- [x] Dynamic `sitemap.xml` (`src/app/sitemap.ts`) & `robots.txt` (`src/app/robots.ts`).
- [x] Dynamic OpenGraph & metadata per artikel di `/blog/[slug]/`.

---

## 2. Yang Masih Perlu / Bisa Ditambahkan (Next To-Do)

### A. Infrastruktur Production (Sebelum Go Live)
- [ ] Buat database PostgreSQL di **Neon** atau **Supabase** (bisa lewat Vercel Marketplace), lalu isi `DATABASE_URL`.
- [ ] Jalankan `npm run db:push` dan `npm run db:seed` ke database production.
- [ ] Aktifkan **Vercel Blob** (`BLOB_READ_WRITE_TOKEN`) agar gambar yang di-upload di production tersimpan permanen.
- [ ] Set `AUTH_SECRET` (string acak panjang min 32 karakter), `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` yang kuat di Vercel Environment Variables.
- [ ] *(Opsional)* Buat akun **Resend** dan isi `RESEND_API_KEY` + `CONTACT_NOTIFY_EMAIL` agar setiap pesan Contact langsung masuk ke email tim.

### B. SEO Lanjutan
- [ ] Tambahkan **JSON-LD Structured Data** (`Organization`, `Article`, `NewsArticle`) untuk peluang rich result di Google.
- [ ] Tambahkan **Canonical URL** di metadata setiap halaman.
- [ ] Tambahkan **Auto OpenGraph Image** (`opengraph-image.tsx`) untuk artikel yang tidak memakai gambar cover.
- [ ] Tambahkan metadata title & description khusus untuk halaman `/about`, `/work`, dan `/contact`.

### C. Fitur Website & Admin Tambahan
- [ ] Manajemen **Portfolio / Featured Work (`/work`)** dari Admin Panel (agar tidak perlu edit kode tiap ada proyek baru).
- [ ] Manajemen **Testimonials** dari Admin Panel.
- [ ] Anti-spam di form `/contact` dan `/admin/login` (mis. **Cloudflare Turnstile** atau **Vercel BotID**).
- [ ] Halaman custom `not-found.tsx` (404) dan `error.tsx` (500) sesuai desain brand Agats.
- [ ] Pasang **Vercel Web Analytics** & **Speed Insights** (atau GA4 yang terhubung dengan `CookieConsentBanner`).
- [ ] Tambah fitur manajemen akun admin/editor (ganti password & tambah editor dari dashboard).
- [ ] Pecah `src/lib/content.ts` (73 KB) per domain (`src/data/brand.ts`, `services.ts`, `projects.ts`) supaya kode makin bersih.

---

## 3. Checklist Saat Nanti Sudah Beli Domain

Kalau nanti kamu sudah beli domain (misal `agats.studio` atau `agatsstudio.com`), tinggal ikuti urutan ini:

1. **Hubungkan Domain ke Vercel:**
   - Masuk ke Vercel Dashboard → Project → **Settings → Domains** → tambahkan domain utama (dan redirect `www.` ke non-`www`, atau sebaliknya).
   - Arahkan DNS record (`A` / `CNAME`) di registrar domain sesuai instruksi Vercel hingga SSL (HTTPS) aktif.
2. **Update Environment Variable di Vercel:**
   - Ubah `NEXT_PUBLIC_SITE_URL` menjadi URL domain resmimu (mis. `https://agats.studio`), lalu **Redeploy** agar `sitemap.xml`, `robots.txt`, dan OpenGraph memakai domain baru.
3. **Verifikasi Domain Email (jika pakai Resend):**
   - Tambahkan DNS record SPF/DKIM dari Resend agar notifikasi email bisa dikirim dari `hello@domainmu.com` (tidak masuk spam).
4. **Daftarkan ke Google Search Console:**
   - Buka [Google Search Console](https://search.google.com/search-console) → tambahkan properti domain.
   - Verifikasi via DNS TXT record.
   - Masuk ke menu **Sitemaps** → submit `https://domainmu.com/sitemap.xml`.
5. **Cek Preview Share Link:**
   - Tes share link homepage & salah satu artikel ke WhatsApp / LinkedIn untuk memastikan judul, deskripsi, dan gambar thumbnail tampil rapi.
