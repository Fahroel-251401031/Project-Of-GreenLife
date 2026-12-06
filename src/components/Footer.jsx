import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gelap text-gray-200 mt-0">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
            <img src="/images/LOGO.png" alt="Logo GreenLife" className="h-9 w-9" />
            green<span className="font-normal">life</span>
          </Link>
          <p className="mt-3 text-sm">Gerakan kecil untuk bumi yang lebih baik. Mari tumbuh dan bergerak bersama.</p>
        </div>
        <div>
          <h3 className="font-bold text-white mb-3">Jelajahi</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/#tentang" className="hover:text-daun">Tentang</Link></li>
            <li><Link to="/program#program" className="hover:text-daun">Program Kami</Link></li>
            <li><Link to="/program#kegiatan" className="hover:text-daun">Kegiatan</Link></li>
            <li><Link to="/galeri#galeri" className="hover:text-daun">Galeri</Link></li>
            <li><Link to="/gabung#faq" className="hover:text-daun">FAQ</Link></li>
            <li><Link to="/gabung#relawan" className="hover:text-daun">Jadi Relawan</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white mb-3">Hubungi</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:hello@greenlife.example" className="hover:text-daun">zwinlypanjaitan@gmail.com</a></li>
            <li><a href="https://wa.me/6281200000000" target="_blank" rel="noopener noreferrer" className="hover:text-daun">WhatsApp: +62 822-7635-6297</a></li>
            <li>Fakultas Ilmu Komputer dan Teknologi Informasi USU, Medan</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-white mb-3">Ikuti Gerakan</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-daun">Instagram</a></li>
            <li><a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="hover:text-daun">YouTube</a></li>
            <li><a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" className="hover:text-daun">TikTok</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-green-800 text-center text-xs py-4 px-4">
        © 2026 GreenLife. Dibuat oleh Kelompok Green Forest • Ilmu Komputer USU
      </div>
    </footer>
  );
}