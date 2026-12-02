const crypto = require("crypto");
const cfg = require("../config/config");
const scraper = require("./julzScraper");

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

/* Token inbox (kredensial scraper) TIDAK pernah dikirim ke browser.
 * Browser hanya memegang "session key" = token terenkripsi AES-256-GCM. */
const KEY = crypto.createHash("sha256").update(cfg.sessionSecret).digest();

function seal(token) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", KEY, iv);
  const ct = Buffer.concat([c.update(token, "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64url");
}

function unseal(sealed) {
  try {
    const b = Buffer.from(sealed, "base64url");
    if (b.length < 29) throw new Error("short");
    const d = crypto.createDecipheriv("aes-256-gcm", KEY, b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8");
  } catch {
    throw new HttpError(401, "Sesi tidak valid. Buat alamat baru.");
  }
}

function wrap(e) {
  if (e instanceof HttpError) return e;
  if (e && e.status === 404) return new HttpError(404, "Alamat sudah kedaluwarsa atau dihapus.");
  if (e && e.status === 409) return new HttpError(409, "Nama email sudah dipakai, pilih nama lain.");
  if (e && e.status >= 400 && e.status < 500) return new HttpError(400, e.message);
  const msg = (e && e.message) || "Server email sementara tidak merespons.";
  return new HttpError(/timeout|batas waktu/i.test(msg) ? 504 : 502, msg);
}

/* Cache singkat + dedupe request paralel agar scraper tidak dibanjiri */
const cache = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of cache) if (now - v.at > 60000) cache.delete(k);
}, 60000).unref();

function load(token) {
  const hit = cache.get(token);
  if (hit && Date.now() - hit.at < cfg.inboxCacheMs) return hit.promise;
  const promise = scraper.getInbox(token)
    .then(({ raw }) => ({ raw, norm: scraper.normalizeInboxResponse(raw) }))
    .catch((e) => { cache.delete(token); throw wrap(e); });
  cache.set(token, { at: Date.now(), promise });
  return promise;
}

const listItem = (m) => ({
  id: String(m.id),
  from: { name: m.from.name, address: m.from.address, raw: m.from.raw },
  subject: m.subject || "(Tanpa subjek)",
  receivedAt: m.receivedAt ? m.receivedAt.iso : null,
  snippet: m.snippet,
  hasHtml: !!m.htmlBody.available,
});

const byNewest = (a, b) => String(b.receivedAt || "").localeCompare(String(a.receivedAt || ""));

async function create(name) {
  let res;
  try { res = await scraper.createInbox(name); } catch (e) { throw wrap(e); }
  if (!res.address || !res.token) throw new HttpError(502, "Server email sementara memberi respons tidak valid.");
  return {
    session: seal(res.token),
    inbox: { address: res.address, domain: res.domain, expiresAt: res.expiresAt, permanent: !res.expiresAt },
  };
}

async function list(sealed) {
  const { norm } = await load(unseal(sealed));
  return {
    inbox: norm.inbox,
    messageCount: norm.messageCount,
    messages: norm.messages.map(listItem).sort(byNewest),
  };
}

async function read(sealed, id) {
  const { raw, norm } = await load(unseal(sealed));
  const m = norm.messages.find((x) => String(x.id) === id);
  if (!m) throw new HttpError(404, "Pesan tidak ditemukan.");
  const rawMsg = (raw.messages || []).find((x) => String(x.id) === id) || {};
  return {
    id: String(m.id),
    from: { name: m.from.name, address: m.from.address, raw: m.from.raw },
    to: norm.inbox.address,
    subject: m.subject || "(Tanpa subjek)",
    receivedAt: m.receivedAt ? m.receivedAt.iso : null,
    textBody: m.textBody,
    htmlBody: typeof rawMsg.html_body === "string" && rawMsg.html_body ? rawMsg.html_body : null,
    attachments: m.attachments,
  };
}

async function remove(sealed) {
  const token = unseal(sealed);
  try { await scraper.deleteInbox(token); } catch (e) { if (!(e && e.status === 404)) throw wrap(e); }
  cache.delete(token);
}

module.exports = { create, list, read, remove, HttpError };
