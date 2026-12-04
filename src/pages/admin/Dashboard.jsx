import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentAdmin, logoutAdmin } from '../../Services/authService';

export default function Dashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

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
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard Admin</h1>
      <p>Halo, {profile?.full_name || 'Admin'}</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}