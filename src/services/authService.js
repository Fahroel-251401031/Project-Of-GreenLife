import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function loginAdmin(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();

  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password,
  });

  if (authError || !authData?.user) {
    return {
      user: null,
      profile: null,
      error: authError?.message || 'Email atau password salah.',
    };
  }

  const user = authData.user;

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, full_name, role')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    await supabase.auth.signOut();
    return {
      user: null,
      profile: null,
      error: 'Profil akun tidak ditemukan di database.',
    };
  }

  if (profile.role !== 'admin') {
    await supabase.auth.signOut();
    return {
      user: null,
      profile: null,
      error: 'Akun ini tidak memiliki akses admin.',
    };
  }

  return { user, profile, error: null };
}

export async function logoutAdmin() {
  const { error } = await supabase.auth.signOut();
  return { error: error ? error.message : null };
}

export async function getCurrentAdmin() {
  const { data: sessionData, error } = await supabase.auth.getSession();
  const user = sessionData?.session?.user;

  if (error || !user) {
    return { user: null, profile: null, isAdmin: false, error: error?.message || null };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, full_name, role')
    .eq('id', user.id)
    .single();

  if (profileError || profile?.role !== 'admin') {
    return { user: null, profile: null, isAdmin: false, error: null };
  }

  return { user, profile, isAdmin: true, error: null };
}