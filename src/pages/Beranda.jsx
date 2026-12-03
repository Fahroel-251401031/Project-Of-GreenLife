import { Link } from 'react-router-dom';
import Cta from '../components/Cta';

export default function Beranda() {
  return (
    <main>
      <section id="home" className="hero text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 md:py-36">
          <p className="inline-block bg-green-900/70 border border-green-600 text-sm px-3 py-1 rounded-full mb-5">
            Komunitas peduli lingkungan
          </p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-2xl">
            Bumi lebih hijau.<br /><span className="text-daun">Mulai dari kita.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-green-50">
            Karena perubahan besar dimulai dari langkah kecil. Tanam harapan, kurangi sampah, dan bergerak bersama untuk masa depan bumi.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Cta />
            <Link to="/program#program" className="font-semibold underline underline-offset-4 hover:text-daun">
              Kenali program kami
            </Link>
          </div>
        </div>
      </section>

      <section id="tentang" className="py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="/images/nanam.jpg"
            alt="Tangan menanam tunas pohon"
            className="rounded-lg shadow-lg w-full h-80 object-cover"
            loading="lazy"
            onError={(e) => { e.currentTarget.src = '/images/fallback.svg'; }}
          />
          <div>
            <h2 className="text-3xl font-bold text-gelap">Peduli bumi itu lebih seru bersama.</h2>
            <p className="mt-4 text-gray-600">
              GreenLife adalah komunitas lingkungan yang mengajak pelajar, mahasiswa, dan masyarakat umum ikut menjaga bumi lewat aksi nyata.
            </p>
            <p className="mt-3 text-gray-600">
              Dari menanam pohon, memilah sampah, membersihkan lingkungan, hingga belajar gaya hidup berkelanjutan, semua orang bisa mengambil bagian.
            </p>
            <Link to="/program#kegiatan" className="inline-block mt-5 font-semibold text-hijau border-b-2 border-hijau hover:text-green-600">
              Lihat aksi kami
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}