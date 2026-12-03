import { useState } from 'react';

export default function Relawan() {
  const [formData, setFormData] = useState({ nama: '', usia: '', email: '', program: '' });
  const [errors, setErrors] = useState({});
  const [statusForm, setStatusForm] = useState({ tipe: '', teks: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validasiForm = () => {
    const nama = formData.nama.trim();
    const usia = Number(formData.usia);
    const email = formData.email.trim();
    const program = formData.program;
    const newErrors = {};

    if (nama === '') {
      newErrors.nama = 'Nama wajib diisi.';
    } else if (nama.length < 3) {
      newErrors.nama = 'Nama minimal 3 karakter.';
    }

    if (formData.usia.trim() === '' || usia === 0 || isNaN(usia)) {
      newErrors.usia = 'Usia wajib diisi dengan angka.';
    } else if (usia < 10 || usia > 100 || !Number.isInteger(usia)) {
      newErrors.usia = 'Usia harus bilangan bulat 10 sampai 100.';
    }

    const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
      newErrors.email = 'Email wajib diisi.';
    } else if (!pola.test(email)) {
      newErrors.email = 'Format email belum benar, contoh: nama@email.com';
    }

    if (program === '') {
      newErrors.program = 'Pilih salah satu program.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validasiForm()) {
      const nama = formData.nama.trim();
      setStatusForm({
        tipe: 'sukses',
        teks: `Pendaftaran berhasil! Terima kasih, ${nama}. Selamat bergabung dengan GreenLife.`,
      });
      setFormData({ nama: '', usia: '', email: '', program: '' });
      setErrors({});
    } else {
      setStatusForm({
        tipe: 'error',
        teks: 'Mohon periksa kembali kolom yang ditandai merah.',
      });
    }
  };

  return (
    <section id="relawan" className="py-16">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl font-bold text-gelap">Bumi butuh aksimu.</h2>
          <p className="mt-4 text-gray-600">
            Tak perlu jadi ahli untuk mulai peduli. Daftar sebagai relawan dan temukan kegiatan yang ingin kamu dukung.
          </p>
          <ul className="mt-6 space-y-2 text-gray-600 list-disc list-inside">
            <li>Gratis dan terbuka untuk umum</li>
            <li>Pilih program sesuai minatmu</li>
            <li>Info kegiatan dikirim lewat email</li>
          </ul>
        </div>

        <div id="kartuForm" className="bg-white rounded-lg shadow-lg border border-t-4 border-t-hijau p-6">
          <h3 className="text-xl font-bold text-gelap">Daftar sebagai relawan</h3>
          <form id="formRelawan" onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
            <div>
              <label htmlFor="nama" className="block text-sm font-semibold text-gelap mb-1">Nama lengkap</label>
              <input
                id="nama"
                name="nama"
                type="text"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Nama lengkap kamu"
                className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                  errors.nama ? 'input-error' : ''
                }`}
              />
              <p id="errNama" className="text-red-600 text-sm mt-1 min-h-[1.25rem]">{errors.nama}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="usia" className="block text-sm font-semibold text-gelap mb-1">Usia</label>
                <input
                  id="usia"
                  name="usia"
                  type="number"
                  value={formData.usia}
                  onChange={handleChange}
                  placeholder="Contoh: 20"
                  className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                    errors.usia ? 'input-error' : ''
                  }`}
                />
                <p id="errUsia" className="text-red-600 text-sm mt-1 min-h-[1.25rem]">{errors.usia}</p>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gelap mb-1">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@email.com"
                  className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                    errors.email ? 'input-error' : ''
                  }`}
                />
                <p id="errEmail" className="text-red-600 text-sm mt-1 min-h-[1.25rem]">{errors.email}</p>
              </div>
            </div>

            <div>
              <label htmlFor="program" className="block text-sm font-semibold text-gelap mb-1">Program yang diminati</label>
              <select
                id="program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                  errors.program ? 'input-error' : ''
                }`}
              >
                <option value="">Pilih program</option>
                <option value="Penanaman Pohon">Penanaman Pohon</option>
                <option value="Bank Sampah">Bank Sampah</option>
                <option value="Clean Up Day">Clean Up Day</option>
                <option value="Edukasi">Edukasi</option>
              </select>
              <p id="errProgram" className="text-red-600 text-sm mt-1 min-h-[1.25rem]">{errors.program}</p>
            </div>

            <button type="submit" className="w-full bg-hijau text-white font-bold py-3 rounded hover:bg-gelap transition">
              Kirim pendaftaran
            </button>

            {statusForm.teks && (
              <p
                id="pesanForm"
                role="status"
                className={`text-sm font-semibold p-3 rounded bg-krem border-l-4 border-current ${
                  statusForm.tipe === 'sukses' ? 'text-green-700' : 'text-red-600'
                }`}
              >
                {statusForm.teks}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}