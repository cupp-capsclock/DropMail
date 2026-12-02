# DropMail — by MkdirCup
**Temporary Email. Instantly.**

Platform email sementara full-stack: React + Vite (client) dan Node.js + Express (server) yang terintegrasi dengan scraper `scrape-jultempmail.js`.

## Struktur
```
client/   React + Vite + React Router (CSS di src/styles)
server/   Express REST API
  services/julzScraper.js   scraper asli (logika tidak diubah; hanya guard main() + export)
  services/inboxService.js  adaptor: enkripsi sesi, cache singkat, mapping respons
```

## Instalasi
Butuh Node.js 18+.
```bash
npm run install:all
npm run dev                 # server :4000 + client :5173
```
Buka http://localhost:5173. Untuk build client: `npm run build`.

## API
| Method | Path | Keterangan |
|---|---|---|
| POST | `/api/inbox` | Buat alamat. Body opsional `{ "name": "abc12345" }` (5–16 huruf/angka) |
| GET | `/api/inbox` | Daftar pesan. Header `X-Inbox-Session` |
| GET | `/api/inbox/messages/:id` | Detail pesan (HTML/teks) |
| DELETE | `/api/inbox` | Hapus alamat |
| GET | `/api/health` | Health check |

## Keamanan
- Token inbox tidak pernah dikirim ke browser; browser hanya memegang session key terenkripsi (AES-256-GCM; kunci dibuat otomatis di `server/.secret`).
- Helmet, CORS whitelist (`CLIENT_ORIGIN`), rate limit global 120/menit dan 10 pembuatan alamat/10 menit per IP, validasi input, timeout 15 dtk (scraper).
- Cache 4 dtk + dedupe request agar scraper tidak dibanjiri; polling client 12 dtk, berhenti saat tab tersembunyi.
- HTML email: DOMPurify → CSP tanpa script → iframe `sandbox` tanpa `allow-scripts`.

## Konfigurasi (tanpa .env)
- Server: `server/config/config.js` — isi `clientOrigins` dengan domain frontend.
- Client: `client/src/config.js` — isi `API_URL` dengan URL backend saat production (kosong saat development).

## Deployment
**Frontend (Vercel)**: Root Directory `client`, Framework Vite. Isi `API_URL` di `client/src/config.js` sebelum push. `vercel.json` sudah menangani routing SPA.

**Backend**: butuh server Node yang berjalan terus (Render, Railway, Fly.io, VPS) — *bukan* Vercel serverless. Root Directory `server`, build `npm install`, start `npm start`. Tambahkan domain frontend ke `clientOrigins`. Di hosting yang filesystem-nya sementara, `server/.secret` dibuat ulang saat restart sehingga sesi aktif akan hilang (pengguna cukup generate email baru).

## Catatan
- Layanan bergantung pada penyedia pihak ketiga (julzaexce). Jika endpoint mereka berubah, scraper perlu diperbarui.
- Domain ditentukan penyedia; scraper tidak menyediakan pilihan domain.
- Lampiran belum didukung oleh sumber scraper.

© 2026 MkdirCup — lihat `LICENSE` (Proprietary).
