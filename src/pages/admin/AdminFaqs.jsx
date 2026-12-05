import { useState, useEffect } from 'react';
import { getFaqs, createFaq, updateFaq, deleteFaq } from '../../Services/faqsService';

const INITIAL_FORM = {
  question: '',
  answer: '',
  sort_order: 1,
};

export default function AdminFaqs() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadFaqs = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getFaqs();
      setItems(data);
      if (!editingId) {
        setForm((prev) => ({ ...prev, sort_order: data.length + 1 }));
      }
    } catch (err) {
      console.error('Gagal memuat FAQ:', err);
      setError('Gagal memuat data FAQ. Pastikan tabel faqs dan RLS sudah aktif.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setForm({
      question: item.question || '',
      answer: item.answer || '',
      sort_order: item.sort_order ?? 1,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ question: '', answer: '', sort_order: items.length + 1 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) return;

    const payload = {
      question: form.question.trim(),
      answer: form.answer.trim(),
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      setSubmitting(true);
      if (editingId) {
        await updateFaq(editingId, payload);
      } else {
        await createFaq(payload);
      }
      setEditingId(null);
      await loadFaqs();
    } catch (err) {
      console.error('Gagal menyimpan FAQ:', err);
      alert('Gagal menyimpan data FAQ.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, question) => {
    if (!window.confirm(`Hapus pertanyaan "${question}"?`)) return;
    try {
      await deleteFaq(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Gagal menghapus FAQ:', err);
      alert('Gagal menghapus data FAQ.');
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">
            {editingId ? 'Edit Pertanyaan FAQ' : 'Tambah Pertanyaan FAQ'}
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

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Pertanyaan
            </label>
            <input
              type="text"
              placeholder="Contoh: Bagaimana cara mendaftar jadi relawan?"
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Urutan Tampil
            </label>
            <input
              type="number"
              min="1"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Jawaban</label>
          <textarea
            rows="3"
            placeholder="Tulis jawaban lengkap untuk pengunjung..."
            value={form.answer}
            onChange={(e) => setForm({ ...form, answer: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            required
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 rounded-lg bg-hijau text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Tambah FAQ'}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-10 text-gray-500 text-sm">Memuat daftar FAQ...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-xl border border-gray-200 text-gray-500 text-sm">
          Belum ada data FAQ.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-semibold rounded bg-emerald-50 text-emerald-800">
                    #{item.sort_order}
                  </span>
                  <h3 className="font-semibold text-gray-900">{item.question}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.answer}</p>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => handleEditClick(item)}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.question)}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-red-50 text-red-600 hover:bg-red-100"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}