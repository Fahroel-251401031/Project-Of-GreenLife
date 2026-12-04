import { useState, useEffect } from 'react';
import {
  getVolunteers,
  updateVolunteerStatus,
  deleteVolunteer,
} from '../../Services/volunteersService';

export default function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchVolunteers = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getVolunteers();
      setVolunteers(data || []);
    } catch (err) {
      console.error('Gagal memuat data relawan:', err);
      setError('Gagal memuat data relawan. Pastikan policy RLS tabel volunteer_registrations sudah aktif.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      await updateVolunteerStatus(id, newStatus);
      setVolunteers((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      );
    } catch (err) {
      console.error('Gagal memperbarui status:', err);
      alert('Gagal mengubah status relawan.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Hapus data pendaftaran atas nama "${name}"?`)) return;

    try {
      setUpdatingId(id);
      await deleteVolunteer(id);
      setVolunteers((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Gagal menghapus data:', err);
      alert('Gagal menghapus data relawan.');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredVolunteers = volunteers.filter((v) => {
    const nama = (v.full_name || v.name || '').toLowerCase();
    const email = (v.email || '').toLowerCase();
    const matchesSearch =
      nama.includes(searchTerm.toLowerCase()) ||
      email.includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === 'all' || (v.status || 'pending') === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Ringkasan */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Daftar Pendaftar Relawan</h2>
          <p className="text-sm text-gray-500">
            Kelola verifikasi calon relawan yang mendaftar melalui halaman Gabung.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700">
            Total: {volunteers.length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700">
            Pending: {volunteers.filter((v) => (v.status || 'pending') === 'pending').length}
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700">
            Approved: {volunteers.filter((v) => v.status === 'approved').length}
          </span>
        </div>
      </div>

      {/* Filter & Pencarian */}
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'Semua' },
            { key: 'pending', label: 'Pending' },
            { key: 'approved', label: 'Approved' },
            { key: 'rejected', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterStatus(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition ${
                filterStatus === tab.key
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Cari nama atau email relawan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-3.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 md:w-72"
        />
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Tabel Data */}
      {loading ? (
        <div className="text-center py-12 text-gray-500 text-sm">Memuat data relawan...</div>
      ) : filteredVolunteers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200 text-gray-500 text-sm">
          Tidak ada data pendaftar relawan yang sesuai.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                <th className="py-3.5 px-4">Relawan</th>
                <th className="py-3.5 px-4">Kontak</th>
                <th className="py-3.5 px-4">Program & Kegiatan</th>
                <th className="py-3.5 px-4">Motivasi</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredVolunteers.map((item) => {
                const displayName = item.full_name || item.name || 'Tanpa Nama';
                const currentStatus = item.status || 'pending';

                return (
                  <tr key={item.id} className="hover:bg-gray-50/70">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-gray-900">{displayName}</div>
                      <div className="text-xs text-gray-400">
                        {item.created_at
                          ? new Date(item.created_at).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '-'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-gray-800">{item.email || '-'}</div>
                      <div className="text-xs text-gray-500">
                        {item.phone || item.whatsapp || '-'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-emerald-800">
                        {item.programs?.title || (item.program_id ? `Program #${item.program_id}` : '-')}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.activities?.title ||
                          (item.activity_id ? `Kegiatan #${item.activity_id}` : 'Semua kegiatan program')}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="text-gray-600 line-clamp-2 text-xs">
                        {item.motivation || item.reason || item.notes || '-'}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full border capitalize ${getStatusBadge(
                          currentStatus
                        )}`}
                      >
                        {currentStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                      {currentStatus !== 'approved' && (
                        <button
                          disabled={updatingId === item.id}
                          onClick={() => handleStatusChange(item.id, 'approved')}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          Approve
                        </button>
                      )}
                      {currentStatus !== 'rejected' && (
                        <button
                          disabled={updatingId === item.id}
                          onClick={() => handleStatusChange(item.id, 'rejected')}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      )}
                      <button
                        disabled={updatingId === item.id}
                        onClick={() => handleDelete(item.id, displayName)}
                        className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50"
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