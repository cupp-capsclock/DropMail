import { Link } from "react-router-dom";
import { formatRelative } from "../services/format.js";

export default function MessageItem({ m, unread }) {
  const name = m.from.name || m.from.address || m.from.raw || "Tidak diketahui";
  return (
    <Link to={`/inbox/${encodeURIComponent(m.id)}`} className={`msg${unread ? " unread" : ""}`}>
      <span className="avatar">{name.trim().charAt(0).toUpperCase()}</span>
      <span className="msg-body">
        <span className="msg-top">
          <span className="msg-from">{name}</span>
          <span className="msg-time">{formatRelative(m.receivedAt)}</span>
        </span>
        {m.from.name && m.from.address && <span className="msg-addr">{m.from.address}</span>}
        <span className="msg-subject">{m.subject}</span>
        <span className="msg-snippet">{m.snippet || "(Tidak ada pratinjau)"}</span>
      </span>
      {unread && <span className="badge-new">Baru</span>}
    </Link>
  );
}
