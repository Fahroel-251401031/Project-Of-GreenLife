import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) =>
    location.pathname === path ? 'text-hijau font-bold' : 'hover:text-green-600';

  return (
    <>
      <header className="bg-white shadow sticky top-0 z-40">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between relative" aria-label="Navigasi utama">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-hijau">
            <img src="/images/LOGO.png" alt="Logo GreenLife" className="h-9 w-9" />
            green<span className="font-normal">life</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl text-hijau px-2 rounded"
            aria-label="Buka menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          <ul
            className={`${
              menuOpen ? 'flex' : 'hidden'
            } md:flex absolute md:static top-full left-0 w-full md:w-auto flex-col md:flex-row md:items-center gap-1 md:gap-6 bg-white p-4 md:p-0 shadow md:shadow-none text-sm font-medium text-gray-700 border-t md:border-none`}
          >
            <li><Link to="/" onClick={() => setMenuOpen(false)} className={`block py-2 ${isActive('/')}`}>Beranda</Link></li>
            <li><Link to="/#tentang" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-green-600">Tentang</Link></li>
            <li><Link to="/program#program" onClick={() => setMenuOpen(false)} className={`block py-2 ${isActive('/program')}`}>Program</Link></li>
            <li><Link to="/program#kegiatan" onClick={() => setMenuOpen(false)} className={`block py-2 ${isActive('/program')}`}>Kegiatan</Link></li>
            <li><Link to="/galeri#galeri" onClick={() => setMenuOpen(false)} className={`block py-2 ${isActive('/galeri')}`}>Galeri</Link></li>
            <li><Link to="/galeri#statistik" onClick={() => setMenuOpen(false)} className={`block py-2 ${isActive('/galeri')}`}>Dampak</Link></li>
            <li><Link to="/gabung#faq" onClick={() => setMenuOpen(false)} className={`block py-2 ${isActive('/gabung')}`}>FAQ</Link></li>
            <li>
              <Link
                to="/gabung#relawan"
                onClick={() => setMenuOpen(false)}
                className="block md:inline-block text-center bg-hijau text-white px-4 py-2 rounded hover:bg-gelap transition"
              >
                Gabung
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="fixed bottom-5 right-5 bg-hijau text-white w-11 h-11 rounded-full shadow-lg text-xl hover:bg-gelap transition z-40"
        >
          ↑
        </button>
      )}
    </>
  );
}