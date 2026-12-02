import logo from "../assets/logo.webp";
import AddressPanel from "../components/AddressPanel.jsx";
import Icon from "../components/Icon.jsx";
import { useInbox } from "../hooks/useInbox.jsx";

const FEATURES = [
  ["bolt", "Instan", "Alamat email siap dalam hitungan detik, tanpa daftar."],
  ["mail", "Inbox otomatis", "Pesan masuk muncul sendiri tanpa reload halaman."],
  ["shield", "Aman dibaca", "Isi email disanitasi dan dijalankan dalam sandbox."],
];

export default function Home() {
  const { session } = useInbox();
  return (
    <>
      <section className="hero">
        <img className="hero-logo" src={logo} width="96" height="96" alt="Logo DropMail" />
        <h1>Temporary Email.<br />Instantly.</h1>
        <p className="lead">Buat alamat email sementara gratis, terima pesan, dan baca langsung dari dashboard.</p>
      </section>
      <AddressPanel showOpen={!!session} />
      <section className="features">
        {FEATURES.map(([ic, t, d]) => (
          <div className="card feature" key={t}>
            <span className="feature-ic"><Icon name={ic} size={20} /></span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </section>
    </>
  );
}
