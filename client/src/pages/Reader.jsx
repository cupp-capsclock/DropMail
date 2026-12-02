import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmailFrame from "../components/EmailFrame.jsx";
import Icon from "../components/Icon.jsx";
import { api } from "../services/api.js";
import { useInbox } from "../hooks/useInbox.jsx";
import { formatDateTime } from "../services/format.js";

export default function Reader() {
  const { id } = useParams();
  const { session, markRead } = useInbox();
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!session) return undefined;
    let alive = true;
    setMsg(null); setErr(null);
    api.getMessage(session.key, id)
      .then((d) => { if (alive) { setMsg(d.message); markRead(d.message.id); } })
      .catch((e) => alive && setErr(e.message));
    return () => { alive = false; };
  }, [session?.key, id, markRead]);

  const back = <Link to="/inbox" className="btn back"><Icon name="back" />Kembali ke inbox</Link>;

  if (!session) return <div className="state"><h2>Belum ada alamat aktif</h2><p>Buat alamat email dulu.</p><Link className="btn btn-primary" to="/">Generate Email</Link></div>;
  if (err) return <>{back}<div className="state"><Icon name="alert" size={28} /><h2>Pesan tidak dapat dibuka</h2><p>{err}</p></div></>;
  if (!msg) return <>{back}<div className="card" aria-busy="true"><span className="sk sk-l1" /><span className="sk sk-l2" /><span className="sk sk-block" /></div></>;

  const from = msg.from.name ? `${msg.from.name} <${msg.from.address || "?"}>` : msg.from.address || msg.from.raw || "Tidak diketahui";
  return (
    <>
      {back}
      <article className="reader">
        <h1 className="reader-subject">{msg.subject}</h1>
        <dl className="meta">
          <div><dt>Dari</dt><dd>{from}</dd></div>
          <div><dt>Kepada</dt><dd>{msg.to}</dd></div>
          <div><dt>Tanggal</dt><dd>{formatDateTime(msg.receivedAt)}</dd></div>
        </dl>
        {msg.htmlBody ? <EmailFrame html={msg.htmlBody} />
          : <pre className="plain">{msg.textBody || "(Pesan kosong)"}</pre>}
        {msg.attachments?.available && <p className="muted">Email ini memiliki {msg.attachments.count} lampiran (belum didukung).</p>}
      </article>
    </>
  );
}
