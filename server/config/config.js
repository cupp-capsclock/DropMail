/* Semua pengaturan DropMail ada di file ini — tanpa .env.
 * Edit nilai di bawah sesuai kebutuhan. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const settings = {
  port: 4000,                                  // hosting seperti Render/Railway otomatis memakai port miliknya
  clientOrigins: [
    "http://localhost:5173",                   // development
    // "https://dropmail-kamu.vercel.app",     // <- isi domain frontend (Vercel) saat deploy
  ],
  inboxCacheMs: 4000,                          // cache singkat agar scraper tidak dibanjiri
};

/* Kunci enkripsi sesi dibuat otomatis sekali, disimpan di server/.secret.
 * Tidak ada rahasia yang tertulis di source code / repository. */
function loadSecret() {
  const file = path.join(__dirname, "..", ".secret");
  try { return fs.readFileSync(file, "utf8").trim(); } catch { /* belum ada */ }
  const s = crypto.randomBytes(32).toString("hex");
  try { fs.writeFileSync(file, s, { mode: 0o600 }); }
  catch { console.warn("[config] Tidak bisa menyimpan .secret; sesi akan hilang saat server restart."); }
  return s;
}

module.exports = {
  port: Number(process.env.PORT) || settings.port,
  clientOrigins: settings.clientOrigins.map((s) => s.replace(/\/$/, "")),
  inboxCacheMs: settings.inboxCacheMs,
  sessionSecret: loadSecret(),
};
