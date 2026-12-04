
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Relawan() {
  const [formData, setFormData] = useState({
    nama: '',
    usia: '',
    email: '',
    program: '',
  });

  const [programList, setProgramList] = useState([]);
  const [loadingProgram, setLoadingProgram] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({});
  const [statusForm, setStatusForm] = useState({
    tipe: '',
    teks: '',
  });

  // Mengambil daftar program dari Supabase
  useEffect(() => {
    const fetchPrograms = async () => {
      setLoadingProgram(true);

      const { data, error } = await supabase
        .from('programs')
        .select('id, name')
        .eq('is_active', true)
        .order('name');

      if (error) {
        console.error('Gagal mengambil program:', error);

        setStatusForm({
          tipe: 'error',
          teks: 'Daftar program gagal dimuat. Silakan coba kembali.',
        });
      } else {
        setProgramList(data || []);
      }

      setLoadingProgram(false);
    };

    fetchPrograms();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    setStatusForm({ tipe: '', teks: '' });
  };

  // Validasi formulir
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

  // Menyimpan pendaftaran ke Supabase
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validasiForm()) {
      setStatusForm({
        tipe: 'error',
        teks: 'Mohon periksa kembali kolom yang ditandai merah.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusForm({ tipe: '', teks: '' });

    try {
      const dataPendaftaran = {
        full_name: formData.nama.trim(),
        age: Number(formData.usia),
        email: formData.email.trim(),
        program_id: Number(formData.program),
        status: 'pending',
      };

      const { error } = await supabase
        .from('volunteer_registrations')
        .insert([dataPendaftaran]);

      if (error) {
        throw error;
      }

      setStatusForm({
        tipe: 'sukses',
        teks: `Pendaftaran berhasil! Terima kasih, ${formData.nama.trim()}. Selamat bergabung dengan GreenLife.`,
      });

      setFormData({
        nama: '',
        usia: '',
        email: '',
        program: '',
      });

      setErrors({});
    } catch (error) {
      console.error('Gagal menyimpan pendaftaran:', error);

      setStatusForm({
        tipe: 'error',
        teks: `Pendaftaran gagal disimpan: ${error.message}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="relawan" className="py-16">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        <div>
          <h2 className="text-3xl font-bold text-gelap">
            Bumi butuh aksimu.
          </h2>

          <p className="mt-4 text-gray-600">
            Tak perlu jadi ahli untuk mulai peduli. Daftar sebagai relawan
            dan temukan kegiatan yang ingin kamu dukung.
          </p>

          <ul className="mt-6 space-y-2 text-gray-600 list-disc list-inside">
            <li>Gratis dan terbuka untuk umum</li>
            <li>Pilih program sesuai minatmu</li>
            <li>Info kegiatan dikirim lewat email</li>
          </ul>
        </div>

        <div
          id="kartuForm"
          className="bg-white rounded-lg shadow-lg border border-t-4 border-t-hijau p-6"
        >
          <h3 className="text-xl font-bold text-gelap">
            Daftar sebagai relawan
          </h3>

          <form
            id="formRelawan"
            onSubmit={handleSubmit}
            className="mt-4 space-y-4"
            noValidate
          >

            <div>
              <label htmlFor="nama" className="block text-sm font-semibold text-gelap mb-1">
                Nama lengkap
              </label>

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

              <p className="text-red-600 text-sm mt-1 min-h-[1.25rem]">
                {errors.nama}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="usia" className="block text-sm font-semibold text-gelap mb-1">
                  Usia
                </label>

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

                <p className="text-red-600 text-sm mt-1 min-h-[1.25rem]">
                  {errors.usia}
                </p>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gelap mb-1">
                  Email
                </label>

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

                <p className="text-red-600 text-sm mt-1 min-h-[1.25rem]">
                  {errors.email}
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="program" className="block text-sm font-semibold text-gelap mb-1">
                Program yang diminati
              </label>

              <select
                id="program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                disabled={loadingProgram || programList.length === 0}
                className={`w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                  errors.program ? 'input-error' : ''
                }`}
              >
                <option value="">
                  {loadingProgram
                    ? 'Memuat program...'
                    : programList.length === 0
                    ? 'Program belum tersedia'
                    : 'Pilih program'}
                </option>

                {programList.map((program) => (
                  <option key={program.id} value={program.id}>
                    {program.name}
                  </option>
                ))}
              </select>

              <p className="text-red-600 text-sm mt-1 min-h-[1.25rem]">
                {errors.program}
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || loadingProgram || programList.length === 0}
              className="w-full bg-hijau text-white font-bold py-3 rounded hover:bg-gelap transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Menyimpan...' : 'Kirim pendaftaran'}
            </button>

            {statusForm.teks && (
              <p
                id="pesanForm"
                role="status"
                className={`text-sm font-semibold p-3 rounded bg-krem border-l-4 border-current ${
                  statusForm.tipe === 'sukses'
                    ? 'text-green-700'
                    : 'text-red-600'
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