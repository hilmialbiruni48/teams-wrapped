# 🚀 Teams Wrapped (Microsoft 365 Meeting Year in Review)

**Teams Wrapped** adalah aplikasi web modern bergaya *Spotify Wrapped* untuk merangkum aktivitas dan statistik meeting di **Microsoft Teams** selama setahun penuh. Aplikasi ini dibangun dengan **Next.js App Router (Serverless Ready)**, siap di-deploy langsung ke **Vercel**, dan dirancang dengan arsitektur **Zero Secret Exposure**.

---

## ✨ Fitur Utama

- 📱 **Spotify-Wrapped Story Deck**: 8 slide animasi interaktif dengan progress bar otomatis, pause saat ditekan, sound feedback synthesizer (Web Audio API), dan navigasi panah/keyboard/klik.
- 🧟‍♂️ **Meeting Persona**: Mengungkap persona unikmu di tempat kerja (misal: *The Chief Meeting Officer*, *The Meeting Zombie*, *The Quick Sync Samurai*, *The Friday Escaper*, *The Deep Work Monk*).
- 👑 **Your Work Bestie**: Menghitung rekan kerja yang paling sering satu room meeting dan total jam kebersamaan virtual.
- ⏱️ **Total Waktu & Maraton**: Total jam meeting, perbandingan film/penerbangan, % tahun kerja yang dihabiskan dalam call, meeting terlama vs sync tercepat.
- 🔥 **Rhythm & Busiest Day**: Visualisasi grafik hari tersibuk mingguan (Senin–Jumat) dan jam paling padat (*peak hour*).
- ☕ **Quirky Fun Facts**: Estimasi gelas kopi yang dibutuhkan, perkiraan jam kamera aktif, dan statistik rapat di hari Jumat sore.
- 🎨 **Shareable Card & Confetti**: Kartu ringkasan akhir yang bisa disalin atau dibagikan ke media sosial / LinkedIn lengkap dengan animasi confetti!
- 🧪 **Interactive Demo Mode**: Siap dicoba seketika dengan data kalender simulasi 1 tahun tanpa harus setup Azure terlebih dahulu.

---

## 🔒 Arsitektur Keamanan & Privasi (Zero-Leakage)

Aplikasi ini dirancang dengan standar keamanan enterprise:

1. **No Client Secret on Client-Side**:
   - `AZURE_CLIENT_SECRET` **hanya** dibaca oleh Serverless Route Handler (`/api/auth/callback`). Tidak ada secret yang dibundel ke browser/frontend.
2. **Prinsip Hak Akses Minimal (Least Privilege)**:
   - Hanya meminta izin Delegated `Calendars.Read` dan `User.Read`.
   - **TIDAK meminta** izin membaca email (`Mail.Read`), pesan chat Teams, maupun izin tingkat Administrator (`Application / Admin Permissions`).
3. **Zero Data Retention (Ephemeral)**:
   - Data jadwal meeting hanya ditarik *in-memory* sesaat saat menghitung agregat statistik, lalu langsung diubah menjadi angka total dan persona. Tidak ada database tempat menyimpan agenda atau data pribadi.
4. **Token Security**:
   - Access token disimpan dalam cookie `HttpOnly; Secure; SameSite=Lax`, terlindung dari serangan script injeksi (XSS).
5. **Git Protection**:
   - File `.env.local` otomatis terdaftar di `.gitignore` sehingga tidak akan pernah ter-push ke repository publik.

---

## 🛠️ Cara Menjalankan Secara Lokal

### 1. Clone & Install Dependensi
```bash
git clone <repo-url>
cd teams-wrapper
npm install
```

### 2. Konfigurasi Environment Variables
Salin template `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```

Isi variabel di `.env.local`:
```env
AZURE_CLIENT_ID=your_client_id_from_azure
AZURE_CLIENT_SECRET=your_client_secret_value
AZURE_TENANT_ID=common
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
*(Catatan: Anda tetap bisa mencoba aplikasi tanpa mengisi kunci di atas menggunakan tombol **Try Interactive Demo**!)*

### 3. Jalankan Dev Server
```bash
npm run dev
```
Buka browser di [http://localhost:3000](http://localhost:3000).

---

## 🌐 Panduan Registrasi Azure Entra ID (Portal Azure)

1. Buka [Microsoft Azure Portal - App Registrations](https://portal.azure.com/#blade/Microsoft_AAD_IAM/ActiveDirectoryMenuBlade/RegisteredApps).
2. Klik **New registration**:
   - **Name**: `Teams Wrapped`
   - **Supported account types**: *Accounts in any organizational directory (Any Microsoft Entra ID tenant - Multitenant) and personal Microsoft accounts*
   - **Redirect URI (Web)**:
     - Lokal: `http://localhost:3000/api/auth/callback`
     - Produksi (Vercel): `https://nama-aplikasi-anda.vercel.app/api/auth/callback`
3. Buka menu **API permissions**:
   - Klik **Add a permission** -> **Microsoft Graph** -> **Delegated permissions**
   - Centang `User.Read` dan `Calendars.Read`
4. Buka menu **Certificates & secrets**:
   - Klik **New client secret**, beri deskripsi dan simpan
   - Salin **Value** (bukan Secret ID) dan tempelkan ke `AZURE_CLIENT_SECRET`.

---

## 🚀 Panduan Deployment ke Vercel (Serverless)

Aplikasi ini 100% kompatibel dengan arsitektur serverless Vercel:

1. Push kode ke repository GitHub / GitLab.
2. Buka [Vercel Dashboard](https://vercel.com) &rarr; **Add New Project** &rarr; Import repository ini.
3. Di bagian **Environment Variables**, tambahkan:
   - `AZURE_CLIENT_ID`: Client ID dari Azure
   - `AZURE_CLIENT_SECRET`: Client Secret dari Azure
   - `AZURE_TENANT_ID`: `common`
   - `NEXT_PUBLIC_APP_URL`: Domain Vercel Anda (misal: `https://teams-wrapped.vercel.app`)
4. Klik **Deploy**!
5. Tambahkan domain Vercel Anda ke **Redirect URIs** di Azure Portal:
   `https://teams-wrapped.vercel.app/api/auth/callback`

---

## 📜 Lisensi
MIT License
