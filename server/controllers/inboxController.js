const svc = require("../services/inboxService");

exports.create = async (req, res) => {
  const data = await svc.create(req.body.name);
  res.status(201).json({ ok: true, ...data });
};
exports.list = async (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ ok: true, ...(await svc.list(req.sessionKey)) });
};
exports.read = async (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ ok: true, message: await svc.read(req.sessionKey, req.params.id) });
};
exports.remove = async (req, res) => {
  await svc.remove(req.sessionKey);
  res.json({ ok: true });
};
