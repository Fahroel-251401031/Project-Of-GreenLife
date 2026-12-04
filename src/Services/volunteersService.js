import { supabase } from '../lib/supabaseClient';

export const getVolunteers = async () => {
  const { data: volunteers, error } = await supabase
    .from('volunteer_registrations')
    .select('*')
    .order('id', { ascending: false });

  if (error) throw error;

  // Ambil daftar program & kegiatan secara terpisah agar tidak error jika FK join belum terdaftar
  const [{ data: programs }, { data: activities }] = await Promise.all([
    supabase.from('programs').select('id, title'),
    supabase.from('activities').select('id, title'),
  ]);

  const programMap = Object.fromEntries((programs || []).map((p) => [p.id, p]));
  const activityMap = Object.fromEntries((activities || []).map((a) => [a.id, a]));

  return (volunteers || []).map((v) => ({
    ...v,
    programs: v.program_id ? programMap[v.program_id] || null : null,
    activities: v.activity_id ? activityMap[v.activity_id] || null : null,
  }));
};

export const updateVolunteerStatus = async (id, status) => {
  const { data, error } = await supabase
    .from('volunteer_registrations')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteVolunteer = async (id) => {
  const { error } = await supabase
    .from('volunteer_registrations')
    .delete()
    .eq('id', id);

  if (error) throw error;
};