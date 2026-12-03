import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KEGIATAN_LIST, KATEGORI_FILTER } from '../data/kegiatan';

export default function Kegiatan() {
  const [filterAktif, setFilterAktif] = useState('Semua');

  const kegiatanTampil =
    filterAktif === 'Semua'
      ? KEGIATAN_LIST
      : KEGIATAN_LIST.filter((item) => item.kategori === filterAktif);

  return (
    <section id="kegiatan" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gelap">Kegiatan Terbaru</h2>
        <p className="mt-2 text-gray-600">Temukan kegiatan yang sesuai minatmu, lalu bergabung menjadi relawan.</p>

        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter kategori kegiatan">
          {KATEGORI_FILTER.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => setFilterAktif(kat)}
              className={`filter-btn px-4 py-2 rounded-full border border-hijau text-sm font-semibold transition ${
                filterAktif === kat ? 'bg-hijau text-white' : 'text-hijau hover:bg-daun hover:text-gelap'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        {kegiatanTampil.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kegiatanTampil.map((item) => (
              <article key={item.id} className="kegiatan-card bg-white rounded-lg shadow overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-44 object-cover"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = '/images/fallback.svg'; }}
                  />
                  <span className="absolute top-3 left-3 bg-daun text-gelap text-xs font-bold px-3 py-1 rounded-full">
                    {item.kategori}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500">📍 {item.lokasi} | {item.tanggal}</p>
                  <h3 className="mt-1 text-lg font-bold text-gelap">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
                  <Link to="/gabung#relawan" className="inline-block mt-3 text-sm font-semibold text-hijau hover:underline">
                    Jadi relawan
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p id="pesanKosong" className="mt-8 text-center text-gray-500 p-6 border-2 border-dashed rounded-lg bg-krem">
            Tidak ada kegiatan dalam kategori ini.
          </p>
        )}
      </div>
    </section>
  );
}