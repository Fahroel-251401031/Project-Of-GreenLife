import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPublishedActivities, getMediaUrl } from '../Services/activitiesService';

function formatTanggal(dateStr) {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function Kegiatan() {
  const [activities, setActivities] = useState([]);
  const [filterAktif, setFilterAktif] = useState('Semua');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActivities() {
      try {
        setLoading(true);
        const data = await getPublishedActivities();
        setActivities(data || []);
      } catch (err) {
        console.error('Gagal memuat daftar kegiatan:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchActivities();
  }, []);

  const kategoriList = useMemo(() => {
    const unik = new Set(
      activities.map((item) => item.category || item.kategori).filter(Boolean)
    );
    return ['Semua', ...unik];
  }, [activities]);

  const kegiatanTampil =
    filterAktif === 'Semua'
      ? activities
      : activities.filter(
          (item) => (item.category || item.kategori) === filterAktif
        );

  return (
    <section id="kegiatan" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gelap">Kegiatan Terbaru</h2>
        <p className="mt-2 text-gray-600">
          Temukan kegiatan yang sesuai minatmu, lalu bergabung menjadi relawan.
        </p>

        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter kategori kegiatan">
          {kategoriList.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => setFilterAktif(kat)}
              className={`filter-btn px-4 py-2 rounded-full border border-hijau text-sm font-semibold transition ${
                filterAktif === kat
                  ? 'bg-hijau text-white'
                  : 'text-hijau hover:bg-daun hover:text-gelap'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white rounded-lg shadow overflow-hidden animate-pulse"
              >
                <div className="w-full h-44 bg-gray-200" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : kegiatanTampil.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kegiatanTampil.map((item) => {
              const kategori = item.category || item.kategori;
              const lokasi = item.location || item.lokasi;
              const tanggal = item.activity_date
                ? formatTanggal(item.activity_date)
                : item.tanggal;
              const deskripsi = item.description || item.desc;
              const gambar = item.image_path
                ? getMediaUrl(item.image_path)
                : item.img || '/images/fallback.svg';

              return (
                <article
                  key={item.id}
                  className="kegiatan-card bg-white rounded-lg shadow overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={gambar}
                      alt={item.title}
                      className="w-full h-44 object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = '/images/fallback.svg';
                      }}
                    />
                    {kategori && (
                      <span className="absolute top-3 left-3 bg-daun text-gelap text-xs font-bold px-3 py-1 rounded-full">
                        {kategori}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500">
                      📍 {lokasi} | {tanggal}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-gelap">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{deskripsi}</p>
                    <Link
                      to="/gabung#relawan"
                      className="inline-block mt-3 text-sm font-semibold text-hijau hover:underline"
                    >
                      Jadi relawan
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p
            id="pesanKosong"
            className="mt-8 text-center text-gray-500 p-6 border-2 border-dashed rounded-lg bg-krem"
          >
            Belum ada kegiatan yang tersedia dalam kategori ini.
          </p>
        )}
      </div>
    </section>
  );
}