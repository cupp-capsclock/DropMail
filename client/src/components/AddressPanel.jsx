import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import useNow from "../hooks/useNow.js";
import { useInbox } from "../hooks/useInbox.jsx";
import { formatRemaining } from "../services/format.js";

export default function AddressPanel({ showOpen = false }) {
  const { session, inbox, messages, creating, refreshing, online, error, generate, refresh, destroy } = useInbox();
  const [name, setName] = useState("");
  const [formErr, setFormErr] = useState("");
  const [copied, setCopied] = useState(false);
  useNow(30000);

  async function onCreate(e) {
    e.preventDefault();
    const n = name.trim();
    if (n && !/^[a-zA-Z0-9]{5,16}$/.test(n)) { setFormErr("Nama harus 5–16 karakter, huruf dan angka saja."); return; }
    setFormErr("");
    if (await generate(n || undefined)) setName("");
  }

  async function copy() {
    try { await navigator.clipboard.writeText(session.address); }
    catch {
      const t = document.createElement("textarea");
      t.value = session.address; document.body.appendChild(t); t.select();
      document.execCommand("copy"); t.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  }

  async function onDelete() {
    if (window.confirm("Hapus alamat ini beserta seluruh pesannya?")) await destroy();
  }

  if (!session) {
    return (
      <section className="panel">
        <form onSubmit={onCreate} className="create">
          <label htmlFor="nm" className="label">Nama kustom (opsional)</label>
          <input id="nm" className="input" value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Kosongkan untuk nama acak" maxLength={16} autoComplete="off" autoCapitalize="none" spellCheck="false" />
          {(formErr || error) && <p className="err"><Icon name="alert" size={14} /> {formErr || error}</p>}
          <button className="btn btn-primary btn-lg" disabled={creating}>
            <Icon name="bolt" /> {creating ? "Membuat alamat…" : "Generate Email"}
          </button>
        </form>
      </section>
    );
  }

  const expired = inbox?.status === "kedaluwarsa";
  const status = !online ? "Terputus" : expired ? "Kedaluwarsa" : refreshing ? "Menyinkronkan" : "Terhubung";

  return (
    <section className="panel">
      <p className="label">Alamat email aktif</p>
      <p className="address" data-testid="address">{session.address}</p>
      <div className="stats">
        <div><span>Pesan</span><b>{messages.length}</b></div>
        <div><span>Status</span><b className={online && !expired ? "ok" : "off"}><i className="pulse" />{status}</b></div>
        <div><span>Berlaku</span><b>{formatRemaining(inbox?.expiresAt ?? session.expiresAt)}</b></div>
      </div>
      {error && <p className="err"><Icon name="alert" size={14} /> {error}</p>}
      <div className="actions">
        <button className="btn btn-primary" onClick={copy}><Icon name={copied ? "check" : "copy"} />{copied ? "Tersalin" : "Salin"}</button>
        <button className="btn" onClick={() => refresh({ manual: true })} disabled={refreshing}><Icon name="refresh" />Refresh</button>
        <button className="btn" onClick={() => generate()} disabled={creating}><Icon name="plus" />{creating ? "Membuat…" : "Baru"}</button>
        <button className="btn btn-ghost" onClick={onDelete} aria-label="Hapus alamat"><Icon name="trash" /></button>
      </div>
      {showOpen && <Link to="/inbox" className="btn btn-lg open-inbox"><Icon name="mail" />Buka Inbox</Link>}
    </section>
  );
}
