import { useEffect, useState } from 'react';
import {
  getAllPrograms,
  createProgram,
  updateProgram,
  deleteProgram,
} from '../../Services/programsService';

const INITIAL_FORM = {
  name: '',
  icon: '🌱',
  description: '',
  is_active: true,
};

export default function AdminPrograms() {
  const [programs, setPrograms] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function loadPrograms() {
    try {
      setLoading(true);
      const data = await getAllPrograms();
      setPrograms(data || []);
    } catch (err) {
      setMsg(`Gagal memuat program: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPrograms();
  }, []);

  function handleEdit(prog) {
    setEditingId(prog.id);
    setForm({
      name: prog.name || '',
      icon: prog.icon || '🌱',
      description: prog.description || '',
      is_active: Boolean(prog.is_active),
    });
    setMsg('');
  }

  function resetForm() {
    setEditingId(null);
    setForm(INITIAL_FORM);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    try {
      if (editingId) {
        await updateProgram(editingId, form);
        setMsg('Program berhasil diperbarui.');
      } else {
        await createProgram(form);
        setMsg('Program baru berhasil ditambahkan.');
      }
      resetForm();
      await loadPrograms();
    } catch (err) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Hapus program "${name}"?`)) return;
    try {
      await deleteProgram(id);
      setMsg('Program berhasil dihapus.');
      if (editingId === id) resetForm();
      await loadPrograms();
    } catch (err) {
      setMsg(`Gagal menghapus: ${err.message}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-bold text-gelap">
          {editingId ? 'Edit Program' : 'Tambah Program Baru'}
        </h2>

        {msg && (
          <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-800">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gelap">Nama Program</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Tanam 1000 Pohon"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gelap">Ikon (Emoji)</label>
            <input
              type="text"
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              placeholder="🌱"
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gelap">Deskripsi</label>
            <textarea
              rows="3"
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Jelaskan tujuan dan cakupan program..."
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-hijau focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex items-center justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-gelap cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                className="rounded border-gray-300 text-hijau focus:ring-hijau"
              />
              Tampilkan di halaman publik (Aktif)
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
                {saving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah Program'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="font-bold text-gelap">Daftar Program ({programs.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-krem text-gelap font-semibold">
              <tr>
                <th className="px-4 py-3">Ikon</th>
                <th className="px-4 py-3">Nama Program</th>
                <th className="px-4 py-3">Deskripsi</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                    Memuat data program...
                  </td>
                </tr>
              ) : programs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                    Belum ada data program.
                  </td>
                </tr>
              ) : (
                programs.map((prog) => (
                  <tr key={prog.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 text-2xl">{prog.icon || '🌱'}</td>
                    <td className="px-4 py-3 font-semibold text-gelap">{prog.name}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-md">{prog.description}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          prog.is_active
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {prog.is_active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleEdit(prog)}
                        className="text-hijau font-semibold hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(prog.id, prog.name)}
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