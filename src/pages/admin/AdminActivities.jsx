import { useEffect, useState } from 'react';
import {
  getAllActivities,
  createActivity,
  updateActivity,
  deleteActivity,
  uploadMediaFile,
  getMediaUrl,
} from '../../Services/activitiesService';

const INITIAL_FORM = {
  title: '',
  category: 'Penghijauan',
  location: '',
  activity_date: '',
  status: 'published',
  description: '',
  image_path: '',
};

export default function AdminActivities() {
  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function loadActivities() {
    try {
      setLoading(true);
      const data = await getAllActivities();
      setActivities(data || []);
    } catch (err) {
      setMsg(`Gagal memuat kegiatan: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadActivities();
  }, []);

  function handleEdit(item) {
    setEditingId(item.id);
    setFile(null);
    setForm({
      title: item.title || '',
      category: item.category || 'Penghijauan',
      location: item.location || '',
      activity_date: item.activity_date ? item.activity_date.slice(0, 10) : '',
      status: item.status || 'published',
      description: item.description || '',
      image_path: item.image_path || '',
    });
    setMsg('');
  }

  function resetForm() {
    setEditingId(null);
    setFile(null);
    setForm(INITIAL_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    try {
      let imagePath = form.image_path;
      if (file) {
        imagePath = await uploadMediaFile(file, 'activities');
      }

      const payload = {
        ...form,
        image_path: imagePath || null,
      };

      if (editingId) {
        await updateActivity(editingId, payload);
        setMsg('Kegiatan berhasil diperbarui.');
      } else {
        await createActivity(payload);
        setMsg('Kegiatan baru berhasil ditambahkan.');
      }

      resetForm();
      await loadActivities();
    } catch (err) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Hapus kegiatan "${title}"?`)) return;
    try {
      await deleteActivity(id);
      setMsg('Kegiatan berhasil dihapus.');
      if (editingId === id) resetForm();
      await loadActivities();
    } catch (err) {
      setMsg(`Gagal menghapus: ${err.message}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gelap">
          {editingId ? 'Edit Kegiatan' : 'Tambah Kegiatan Baru'}
        </h2>

        {msg && (
          <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-800">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gelap">Judul Kegiatan</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Contoh: Aksi Bersih Pantai Belawan"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gelap">Kategori</label>
            <input
              type="text"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Penghijauan / Bersih Lingkungan / Edukasi"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gelap">Lokasi</label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Contoh: Taman Cadika, Medan"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-gelap">Tanggal</label>
              <input
                type="date"
                required
                value={form.activity_date}
                onChange={(e) => setForm({ ...form, activity_date: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gelap">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gelap">
              Foto Kegiatan {editingId && '(Kosongkan jika tidak ingin mengganti foto)'}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-1 w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-daun file:text-gelap hover:file:opacity-90"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gelap">Deskripsi Kegiatan</label>
            <textarea
              rows="3"
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Detail agenda dan perlengkapan relawan..."
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex justify-end gap-2">
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-hijau text-white text-sm font-semibold hover:opacity-95 disabled:opacity-60"
            >
              {saving ? 'Mengunggah & Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah Kegiatan'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="font-bold text-gelap">Daftar Kegiatan ({activities.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-krem text-gelap font-semibold">
              <tr>
                <th className="px-4 py-3">Foto</th>
                <th className="px-4 py-3">Kegiatan</th>
                <th className="px-4 py-3">Lokasi & Tanggal</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-4 py-6 text-center text-gray-500">
                    Memuat data kegiatan...
                  </td>
                </tr>
              ) : activities.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-4 py-6 text-center text-gray-500">
                    Belum ada kegiatan.
                  </td>
                </tr>
              ) : (
                activities.map((item) => (
                  <tr key={item.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <img
                        src={getMediaUrl(item.image_path)}
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = '/images/fallback.svg';
                        }}
                        className="w-16 h-12 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-3 font-semibold text-gelap">{item.title}</td>
                    <td className="px-4 py-3 text-gray-600">
                      <div>{item.location}</div>
                      <div className="text-xs text-gray-400">{item.activity_date}</div>
                    </td>
                    <td className="px-4 py-3">{item.category}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          item.status === 'published'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="text-hijau font-semibold hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.title)}
                        className="text-red-600 font-semibold hover:underline"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}