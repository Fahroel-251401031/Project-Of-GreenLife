import { Link } from 'react-router-dom';
import { PROGRAM_LIST } from '../data/program';
import { KEGIATAN_LIST } from '../data/kegiatan';
import Kegiatan from '../components/Kegiatan';

export default function Program() {
  return (
    <main>
      <section className="bg-gelap text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Program dan Kegiatan</h1>
          <p className="mt-2 text-green-100 max-w-2xl">Empat program utama GreenLife dan delapan kegiatan yang bisa kamu ikuti.</p>
        </div>
      </section>

      <section id="program" className="py-16 bg-krem">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gelap">Program Kami</h2>
          <p className="mt-2 text-gray-600">Empat jalan untuk ikut merawat bumi. Pilih aksi yang paling dekat denganmu.</p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROGRAM_LIST.map((prog) => (
              <article key={prog.title} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                <div className="text-4xl">{prog.icon}</div>
                <h3 className="mt-3 text-lg font-bold text-gelap">{prog.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{prog.desc}</p>
                <Link to="/gabung#relawan" className="inline-block mt-4 text-sm font-semibold text-hijau hover:underline">
                  Ikut program
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Kegiatan />

      <section id="jadwal" className="py-16 bg-krem">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gelap">Jadwal Kegiatan</h2>
          <p className="mt-2 text-gray-600">Agenda Oktober sampai November 2026.</p>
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
                {KEGIATAN_LIST.map((item) => (
                  <tr key={item.id} className="border-t even:bg-krem hover:bg-[#e7f3c7] transition">
                    <td className="px-4 py-3 whitespace-nowrap">{item.tanggal}</td>
                    <td className="px-4 py-3 font-medium text-gelap">{item.title}</td>
                    <td className="px-4 py-3">{item.lokasi}</td>
                    <td className="px-4 py-3">{item.kategori}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}