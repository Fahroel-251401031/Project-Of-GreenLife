import { useState, useEffect } from 'react';
import {
  getParticipations,
  getParticipationFormOptions,
  createParticipation,
  updateParticipation,
  deleteParticipation,
} from '../../Services/participationsService';

const INITIAL_FORM = {
  volunteer_id: '',
  activity_id: '',
  status: 'terdaftar',
  contribution_hours: 0,
  trees_planted: 0,
  waste_kg: 0,
};

export default function AdminParticipations() {
  const [items, setItems] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const loadAll = async () => {
    try {
      setLoading(true);
      setError('');
      const [listData, options] = await Promise.all([
        getParticipations(),
        getParticipationFormOptions(),
      ]);
      setItems(listData);
      setVolunteers(options.volunteers);
      setActivities(options.activities);
    } catch (err) {
      console.error('Gagal memuat data partisipasi:', err);
      setError('Gagal memuat data partisipasi. Pastikan tabel participations dan RLS sudah aktif.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setForm({
      volunteer_id: String(item.volunteer_id),
      activity_id: String(item.activity_id),
      status: item.status || 'terdaftar',
      contribution_hours: item.contribution_hours ?? 0,
      trees_planted: item.trees_planted ?? 0,
      waste_kg: item.waste_kg ?? 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.volunteer_id || !form.activity_id) {
      alert('Pilih relawan dan kegiatan terlebih dahulu.');
      return;
    }

    const payload = {
      volunteer_id: Number(form.volunteer_id),
      activity_id: Number(form.activity_id),
      status: form.status,
      contribution_hours: Number(form.contribution_hours) || 0,
      trees_planted: Number(form.trees_planted) || 0,
      waste_kg: Number(form.waste_kg) || 0,
    };

    try {
      setSubmitting(true);
      if (editingId) {
        await updateParticipation(editingId, payload);
      } else {
        await createParticipation(payload);
      }
      setEditingId(null);
      setForm(INITIAL_FORM);
      await loadAll();
    } catch (err) {
      console.error('Gagal menyimpan partisipasi:', err);
      if (err.code === '23505') {
        alert('Relawan tersebut sudah terdaftar pada kegiatan yang sama.');
      } else {
        alert('Gagal menyimpan data partisipasi.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickStatus = async (id, newStatus) => {
    try {
      await updateParticipation(id, { status: newStatus });
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
    } catch (err) {
      console.error('Gagal ubah status:', err);
      alert('Gagal memperbarui status kehadiran.');
    }
  };

  const handleDelete = async (id, label) => {
    if (!window.confirm(`Hapus catatan partisipasi "${label}"?`)) return;
    try {
      await deleteParticipation(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Gagal menghapus:', err);
      alert('Gagal menghapus data partisipasi.');
    }
  };

  const filteredItems = items.filter((item) => {
    const nama = (
      item.volunteer?.full_name ||
      item.volunteer?.name ||
      `Relawan #${item.volunteer_id}`
    ).toLowerCase();
    const kegiatan = (item.activity?.title || `Kegiatan #${item.activity_id}`).toLowerCase();
    const matchesSearch =
      nama.includes(searchTerm.toLowerCase()) ||
      kegiatan.includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const totalPohon = items
    .filter((i) => i.status === 'hadir')
    .reduce((acc, i) => acc + (Number(i.trees_planted) || 0), 0);
  const totalSampah = items
    .filter((i) => i.status === 'hadir')
    .reduce((acc, i) => acc + (Number(i.waste_kg) || 0), 0);

  const getBadgeStyle = (status) => {
    switch (status) {
      case 'hadir':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'batal':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Form Tambah / Edit Partisipasi */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">
            {editingId ? 'Edit Catatan Partisipasi' : 'Tambah Partisipasi Relawan'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="text-xs text-gray-500 hover:text-gray-800 underline"
            >
              Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Relawan (Status Approved)
            </label>
            <select
              value={form.volunteer_id}
              onChange={(e) => setForm({ ...form, volunteer_id: e.target.value })}
              disabled={Boolean(editingId)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-100"
              required
            >
              <option value="">-- Pilih Relawan --</option>
              {volunteers.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.full_name || v.name} ({v.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Kegiatan Lingkungan
            </label>
            <select
              value={form.activity_id}
              onChange={(e) => setForm({ ...form, activity_id: e.target.value })}
              disabled={Boolean(editingId)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-100"
              required
            >
              <option value="">-- Pilih Kegiatan --</option>
              {activities.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="terdaftar">Terdaftar</option>
              <option value="hadir">Hadir</option>
              <option value="batal">Batal</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Jam Kontribusi
            </label>
            <input
              type="number"
              step="0.5"
              min="0"
              value={form.contribution_hours}
              onChange={(e) => setForm({ ...form, contribution_hours: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Pohon Ditanam
            </label>
            <input
              type="number"
              min="0"
              value={form.trees_planted}
              onChange={(e) => setForm({ ...form, trees_planted: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Sampah (kg)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              value={form.waste_kg}
              onChange={(e) => setForm({ ...form, waste_kg: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 rounded-lg bg-hijau text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {submitting
              ? 'Menyimpan...'
              : editingId
              ? 'Simpan Perubahan'
              : 'Tambah Partisipasi'}
          </button>
        </div>
      </form>

      {/* Ringkasan & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700">
            Total Catatan: {items.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800">
            Total Pohon (Hadir): {totalPohon.toLocaleString('id-ID')}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800">
            Total Sampah (Hadir): {totalSampah.toLocaleString('id-ID')} kg
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', 'terdaftar', 'hadir', 'batal'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterStatus(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                filterStatus === tab
                  ? 'bg-hijau text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tab === 'all' ? 'Semua' : tab}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        placeholder="Cari nama relawan atau judul kegiatan..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full md:w-80 px-3.5 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
      />

      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Tabel Data */}
      {loading ? (
        <div className="text-center py-12 text-gray-500 text-sm">Memuat data partisipasi...</div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200 text-gray-500 text-sm">
          Belum ada catatan partisipasi yang sesuai.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                <th className="py-3.5 px-4">Relawan</th>
                <th className="py-3.5 px-4">Kegiatan</th>
                <th className="py-3.5 px-4">Kontribusi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredItems.map((item) => {
                const namaRelawan =
                  item.volunteer?.full_name ||
                  item.volunteer?.name ||
                  `Relawan #${item.volunteer_id}`;
                const judulKegiatan =
                  item.activity?.title || `Kegiatan #${item.activity_id}`;

                return (
                  <tr key={item.id} className="hover:bg-gray-50/70">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-900">{namaRelawan}</div>
                      <div className="text-xs text-gray-400">
                        {item.volunteer?.email || '-'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-emerald-800">{judulKegiatan}</div>
                      <div className="text-xs text-gray-400">
                        {item.registered_at
                          ? new Date(item.registered_at).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '-'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-gray-700 space-y-0.5">
                      <div>
                        Jam: <strong>{item.contribution_hours ?? 0}</strong> jam
                      </div>
                      <div>
                        Pohon: <strong>{item.trees_planted ?? 0}</strong> • Sampah:{' '}
                        <strong>{item.waste_kg ?? 0}</strong> kg
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full border capitalize ${getBadgeStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                      {item.status !== 'hadir' && (
                        <button
                          type="button"
                          onClick={() => handleQuickStatus(item.id, 'hadir')}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                          Hadir
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleEditClick(item)}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, `${namaRelawan} - ${judulKegiatan}`)}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}