import { useEffect, useState } from 'react';
import {
  getAllGallery,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../../Services/galleryService';
import {
  getAllActivities,
  uploadMediaFile,
  getMediaUrl,
} from '../../Services/activitiesService';

const INITIAL_FORM = {
  caption: '',
  activity_id: '',
  display_order: 0,
  is_published: true,
  image_path: '',
};

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function loadData() {
    try {
      setLoading(true);
      const [galleryData, activitiesData] = await Promise.all([
        getAllGallery(),
        getAllActivities(),
      ]);
      setItems(galleryData || []);
      setActivities(activitiesData || []);
    } catch (err) {
      setMsg(`Gagal memuat galeri: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleEdit(item) {
    setEditingId(item.id);
    setFile(null);
    setForm({
      caption: item.caption || '',
      activity_id: item.activity_id || '',
      display_order: item.display_order ?? 0,
      is_published: Boolean(item.is_published),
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
    if (!editingId && !file) {
      setMsg('Pilih file foto terlebih dahulu sebelum mengunggah.');
      return;
    }

    setSaving(true);
    setMsg('');

    try {
      let imagePath = form.image_path;
      if (file) {
        imagePath = await uploadMediaFile(file, 'gallery');
      }

      const payload = {
        caption: form.caption,
        activity_id: form.activity_id ? Number(form.activity_id) : null,
        display_order: Number(form.display_order) || 0,
        is_published: form.is_published,
        image_path: imagePath,
      };

      if (editingId) {
        await updateGalleryItem(editingId, payload);
        setMsg('Item galeri berhasil diperbarui.');
      } else {
        await createGalleryItem(payload);
        setMsg('Foto berhasil ditambahkan ke galeri.');
      }

      resetForm();
      await loadData();
    } catch (err) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id, caption) {
    if (!window.confirm(`Hapus foto "${caption}" dari galeri?`)) return;
    try {
      await deleteGalleryItem(id);
      setMsg('Foto galeri berhasil dihapus.');
      if (editingId === id) resetForm();
      await loadData();
    } catch (err) {
      setMsg(`Gagal menghapus: ${err.message}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gelap">
          {editingId ? 'Edit Foto Galeri' : 'Unggah Foto Galeri Baru'}
        </h2>

        {msg && (
          <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-800">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gelap">Keterangan Foto (Caption)</label>
            <input
              type="text"
              required
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              placeholder="Contoh: Penanaman bibit mangrove bersama relawan"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gelap">
              Terkait Kegiatan (Opsional)
            </label>
            <select
              value={form.activity_id}
              onChange={(e) => setForm({ ...form, activity_id: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            >
              <option value="">-- Tidak terikat kegiatan tertentu --</option>
              {activities.map((act) => (
                <option key={act.id} value={act.id}>
                  {act.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gelap">
              File Foto {editingId && '(Kosongkan jika tidak diganti)'}
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-1 w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-daun file:text-gelap hover:file:opacity-90"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gelap">Urutan Tampil</label>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) => setForm({ ...form, display_order: e.target.value })}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-gelap cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="rounded border-gray-300 text-hijau focus:ring-hijau"
              />
              Publikasikan ke halaman Galeri
            </label>

            <div className="flex gap-2">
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
                {saving ? 'Mengunggah...' : editingId ? 'Simpan Perubahan' : 'Unggah ke Galeri'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="font-bold text-gelap">Daftar Foto Galeri ({items.length})</h3>
        </div>

        {loading ? (
          <div className="p-6 text-center text-gray-500 text-sm">Memuat galeri...</div>
        ) : items.length === 0 ? (
          <div className="p-6 text-center text-gray-500 text-sm">Belum ada foto di galeri.</div>
        ) : (
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <div key={item.id} className="border rounded-lg overflow-hidden bg-krem flex flex-col">
                <img
                  src={getMediaUrl(item.image_path)}
                  alt={item.caption}
                  onError={(e) => {
                    e.currentTarget.src = '/images/fallback.svg';
                  }}
                  className="w-full h-40 object-cover"
                />
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gelap line-clamp-2">{item.caption}</p>
                    {item.activities?.title && (
                      <p className="text-xs text-gray-500 mt-1">
                        Kegiatan: {item.activities.title}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold ${
                          item.is_published
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {item.is_published ? 'Published' : 'Hidden'}
                      </span>
                      <span className="text-gray-500">Urutan: {item.display_order}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t flex justify-end gap-3 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="text-hijau hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.caption)}
                      className="text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}