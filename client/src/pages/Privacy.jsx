import Doc from "../components/Doc.jsx";

export default function Privacy() {
  return (
    <Doc title="Kebijakan Privasi" updated="3 Desember 2026">
      <p>DropMail by MkdirCup dirancang untuk menyimpan sesedikit mungkin data.</p>
      <h2>Yang kami simpan</h2>
      <ul>
        <li><b>Di browser kamu:</b> kunci sesi (token inbox terenkripsi), alamat aktif, dan daftar ID pesan yang sudah dibuka.</li>
        <li><b>Di server DropMail:</b> tidak ada database. Isi email hanya ada di memori beberapa detik sebagai cache dan tidak ditulis ke disk.</li>
      </ul>
      <h2>Pihak ketiga</h2>
      <p>Penerimaan email dilakukan oleh penyedia layanan email sementara pihak ketiga. Pesan yang masuk melewati infrastruktur mereka, sehingga jangan gunakan DropMail untuk informasi sensitif.</p>
      <h2>Konten email</h2>
      <p>Email dapat memuat gambar dari server pengirim. Gambar tersebut bisa dipakai pengirim untuk mengetahui bahwa pesan dibuka. Skrip dalam email tidak dijalankan.</p>
      <h2>Penghapusan</h2>
      <p>Kamu dapat menghapus alamat kapan saja lewat tombol hapus. Alamat juga kedaluwarsa otomatis. Menghapus data situs di browser akan menghapus kunci sesi lokal.</p>
      <h2>Kontak</h2>
      <p>Pertanyaan privasi dapat disampaikan kepada MkdirCup.</p>
    </Doc>
  );
}
