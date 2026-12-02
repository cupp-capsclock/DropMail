exports.notFound = (req, res) => res.status(404).json({ ok: false, error: "Route tidak ditemukan" });

// eslint-disable-next-line no-unused-vars
exports.errorHandler = (err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ ok: false, error: "Format permintaan tidak valid." });
  const status = err.status >= 400 && err.status < 600 ? err.status : 500;
  if (status >= 500) console.error("[error]", err.message);
  res.status(status).json({ ok: false, error: status === 500 ? "Terjadi kesalahan pada server." : err.message });
};
