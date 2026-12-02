const bad = (res, msg) => res.status(400).json({ ok: false, error: msg });

exports.validateCreate = (req, res, next) => {
  const name = req.body && req.body.name;
  if (name === undefined || name === null || name === "") { req.body = {}; return next(); }
  if (typeof name !== "string" || !/^[a-zA-Z0-9]{5,16}$/.test(name.trim())) {
    return bad(res, "Nama harus 5–16 karakter, huruf dan angka saja.");
  }
  req.body = { name: name.trim().toLowerCase() };
  next();
};

exports.validateMessageId = (req, res, next) => {
  if (!/^[\w.:-]{1,128}$/.test(req.params.id)) return bad(res, "ID pesan tidak valid.");
  next();
};
