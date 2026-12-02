import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>© 2026 MkdirCup. Created by MkdirCup.</span>
        <span className="footer-links">
          <Link to="/about">Tentang</Link>
          <Link to="/privacy">Privasi</Link>
          <Link to="/terms">Ketentuan</Link>
        </span>
      </div>
    </footer>
  );
}
