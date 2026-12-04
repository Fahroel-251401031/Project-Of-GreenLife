import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { getCurrentAdmin } from '../Services/authService';

export default function ProtectedRoute({ children }) {
  // 'loading' | 'allowed' | 'denied'
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;

    async function check() {
      const { isAdmin } = await getCurrentAdmin();
      if (active) setStatus(isAdmin ? 'allowed' : 'denied');
    }

    // Jalan saat halaman dibuka, dan jalan lagi saat login/logout
    const { data } = supabase.auth.onAuthStateChange(() => {
      // setTimeout supaya tidak memanggil Supabase langsung di dalam callback
      setTimeout(check, 0);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  if (status === 'loading') {
    return <p style={{ padding: '2rem' }}>Memeriksa akses...</p>;
  }
  if (status === 'denied') {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}