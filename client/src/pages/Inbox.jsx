import AddressPanel from "../components/AddressPanel.jsx";
import MessageItem from "../components/MessageItem.jsx";
import Icon from "../components/Icon.jsx";
import { useInbox } from "../hooks/useInbox.jsx";

function Skeleton() {
  return (
    <div className="list" aria-busy="true">
      {[0, 1, 2].map((i) => (
        <div className="msg" key={i}>
          <span className="avatar sk" />
          <span className="msg-body"><span className="sk sk-l1" /><span className="sk sk-l2" /><span className="sk sk-l3" /></span>
        </div>
      ))}
    </div>
  );
}

export default function Inbox() {
  const { session, messages, loading, error, online, readIds, unread, refresh } = useInbox();
  return (
    <>
      <div className="page-head">
        <h1>Inbox</h1>
        {session && unread > 0 && <span className="badge-new">{unread} baru</span>}
      </div>
      <AddressPanel />
      {session && (
        <section className="inbox">
          {loading && messages.length === 0 ? <Skeleton />
            : !online && messages.length === 0 ? (
              <div className="state">
                <Icon name="alert" size={28} />
                <h2>Gagal memuat inbox</h2>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={() => refresh({ manual: true })}>Coba lagi</button>
              </div>
            ) : messages.length === 0 ? (
              <div className="state">
                <span className="pulse-ring"><Icon name="mail" size={28} /></span>
                <h2>Menunggu email masuk</h2>
                <p>Kirim email ke alamat di atas. Inbox diperbarui otomatis tiap beberapa detik.</p>
              </div>
            ) : (
              <div className="list">
                {messages.map((m) => <MessageItem key={m.id} m={m} unread={!readIds.has(m.id)} />)}
              </div>
            )}
        </section>
      )}
    </>
  );
}
