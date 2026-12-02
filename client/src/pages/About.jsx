import Doc from "../components/Doc.jsx";
import Logo from "../components/Logo.jsx";

export default function About() {
  return (
    <Doc title="Tentang DropMail">
      <Logo size={56} />
      <p className="lead">DropMail adalah layanan email sementara gratis. Buat alamat instan, terima pesan, dan baca dari dashboard yang modern — tanpa pendaftaran.</p>
      <h2>Dikembangkan oleh MkdirCup</h2>
      <p>DropMail dibuat dan dikelola secara resmi oleh <b>MkdirCup</b>. Identitas visualnya hitam-putih minimalis dengan ikon amplop dan elemen waktu, mewakili email yang datang cepat dan berlaku sementara.</p>
      <h2>Cara kerja</h2>
      <ul>
        <li>Backend Node.js menghubungi penyedia email sementara dan menjaga kredensial inbox tetap di server.</li>
        <li>Frontend React memperbarui inbox otomatis tanpa reload.</li>
        <li>Isi email disanitasi dan ditampilkan dalam sandbox terisolasi.</li>
      </ul>
      <h2>Catatan</h2>
      <p>Alamat bersifat sementara dan akan kedaluwarsa. Jangan dipakai untuk akun penting atau data sensitif.</p>
      <p className="muted">© 2026 MkdirCup. Seluruh hak dilindungi. Lihat <a href="/terms">Ketentuan</a> dan <a href="/privacy">Privasi</a>.</p>
    </Doc>
  );
}
