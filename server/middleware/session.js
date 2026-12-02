module.exports = function requireSession(req, res, next) {
  const key = req.get("x-inbox-session");
  if (!key || key.length > 600 || !/^[A-Za-z0-9_-]+$/.test(key)) {
    return res.status(401).json({ ok: false, error: "Sesi tidak ditemukan. Buat alamat baru." });
  }
  req.sessionKey = key; // hanya milik pemegang key; tidak ada akses lintas pengguna
  next();
};
