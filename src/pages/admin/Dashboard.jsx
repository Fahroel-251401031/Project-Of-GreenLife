import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentAdmin, logoutAdmin } from '../../Services/authService';
import AdminPrograms from './AdminPrograms';
import AdminActivities from './AdminActivities';
import AdminGallery from './AdminGallery';
import AdminVolunteers from './AdminVolunteers';
import AdminParticipations from './AdminParticipations';
import AdminFaqs from './AdminFaqs';

const TABS = [
  { id: 'programs', label: 'Program' },
  { id: 'activities', label: 'Kegiatan' },
  { id: 'gallery', label: 'Galeri' },
  { id: 'volunteers', label: 'Relawan' },
  { id: 'participations', label: 'Partisipasi' },
  { id: 'faqs', label: 'FAQ' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('programs');

  useEffect(() => {
    let active = true;

    async function load() {
      const { profile } = await getCurrentAdmin();
      if (active) setProfile(profile);
    }
    load();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    await logoutAdmin();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-krem">
      <header className="bg-gelap text-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Dashboard Admin GreenLife</h1>
            <p className="text-xs text-green-200">
              Halo, {profile?.full_name || 'Admin'} — Kelola konten Program, Kegiatan, Galeri, dan Relawan
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg bg-white/10 text-sm hover:bg-white/20 transition"
            >
              Lihat Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-1.5 rounded-lg bg-red-600 text-sm font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-hijau text-white shadow'
                  : 'bg-white text-gelap hover:bg-daun'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'programs' && <AdminPrograms />}
        {activeTab === 'activities' && <AdminActivities />}
        {activeTab === 'gallery' && <AdminGallery />}
        {activeTab === 'volunteers' && <AdminVolunteers />}
        {activeTab === 'participations' && <AdminParticipations />}
        {activeTab === 'faqs' && <AdminFaqs />}
      </main>
    </div>
  );
}