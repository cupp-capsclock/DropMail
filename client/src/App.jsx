import { useEffect } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import Header, { TabBar } from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Inbox from "./pages/Inbox.jsx";
import Reader from "./pages/Reader.jsx";
import About from "./pages/About.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";

function NotFound() {
  return (
    <div className="state">
      <h2>Halaman tidak ditemukan</h2>
      <p>Alamat yang kamu buka tidak ada.</p>
      <Link className="btn btn-primary" to="/">Ke Beranda</Link>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="app">
      <Header />
      <main className="container page" key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/inbox/:id" element={<Reader />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <TabBar />
    </div>
  );
}
