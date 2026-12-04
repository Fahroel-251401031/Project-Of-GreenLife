import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getActivePrograms } from '../Services/programsService';
import { getPublishedActivities } from '../Services/activitiesService';
import Kegiatan from '../components/Kegiatan';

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

export default function Program() {
  const [programs, setPrograms] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [programsData, activitiesData] = await Promise.all([
          getActivePrograms(),
          getPublishedActivities(),
        ]);
        setPrograms(programsData || []);
        setActivities(activitiesData || []);
      } catch (err) {
        console.error('Gagal memuat data Program & Jadwal:', err);
        setErrorMsg('Gagal memuat data dari server. Silakan muat ulang halaman.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <main>
      <section className="bg-gelap text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Program dan Kegiatan</h1>
          <p className="mt-2 text-green-100 max-w-2xl">
            Program utama GreenLife dan berbagai kegiatan yang bisa kamu ikuti.
          </p>
        </div>
      </section>

      {errorMsg && (
        <div className="max-w-6xl mx-auto px-4 pt-6">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {errorMsg}
          </div>
        </div>
      )}

      <section id="program" className="py-16 bg-krem">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gelap">Program Kami</h2>
          <p className="mt-2 text-gray-600">
            Empat jalan untuk ikut merawat bumi. Pilih aksi yang paling dekat denganmu.
          </p>

          {loading ? (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="bg-white rounded-lg shadow p-6 animate-pulse">
                  <div className="w-10 h-10 bg-gray-200 rounded mb-3" />
                  <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-full mb-1" />
                  <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
              ))}
            </div>
          ) : programs.length === 0 ? (
            <p className="mt-8 text-gray-500 text-sm">Belum ada program aktif saat ini.</p>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {programs.map((prog) => (
                <article
                  key={prog.id || prog.name}
                  className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
                >
                  <div className="text-4xl">{prog.icon || '🌱'}</div>
                  <h3 className="mt-3 text-lg font-bold text-gelap">{prog.name}</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    {prog.description || prog.desc}
                  </p>
                  <Link
                    to="/gabung#relawan"
                    className="inline-block mt-4 text-sm font-semibold text-hijau hover:underline"
                  >
                    Ikut program
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Kegiatan />

      <section id="jadwal" className="py-16 bg-krem">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gelap">Jadwal Kegiatan</h2>
          <p className="mt-2 text-gray-600">Agenda kegiatan GreenLife yang terbuka untuk diikuti.</p>
          <div className="mt-6 overflow-x-auto rounded-lg shadow bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-hijau text-white">
                <tr>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3">Kegiatan</th>
                  <th className="px-4 py-3">Lokasi</th>
                  <th className="px-4 py-3">Kategori</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                      Memuat jadwal kegiatan...
                    </td>
                  </tr>
                ) : activities.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                      Belum ada jadwal kegiatan yang dipublikasikan.
                    </td>
                  </tr>
                ) : (
                  activities.map((item) => (
                    <tr
                      key={item.id}
                      className="border-t even:bg-krem hover:bg-[#e7f3c7] transition"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        {item.activity_date ? formatTanggal(item.activity_date) : item.tanggal}
                      </td>
                      <td className="px-4 py-3 font-medium text-gelap">{item.title}</td>
                      <td className="px-4 py-3">{item.location || item.lokasi}</td>
                      <td className="px-4 py-3">{item.category || item.kategori}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}