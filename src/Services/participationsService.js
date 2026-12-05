import { supabase } from '../lib/supabaseClient';

export const getParticipations = async () => {
  const { data: participations, error } = await supabase
    .from('participations')
    .select('*')
    .order('id', { ascending: false });

  if (error) throw error;

  const [{ data: volunteers }, { data: activities }] = await Promise.all([
    supabase.from('volunteer_registrations').select('*'),
    supabase.from('activities').select('id, title'),
  ]);

  const volunteerMap = Object.fromEntries((volunteers || []).map((v) => [v.id, v]));
  const activityMap = Object.fromEntries((activities || []).map((a) => [a.id, a]));

  return (participations || []).map((p) => ({
    ...p,
    volunteer: volunteerMap[p.volunteer_id] || null,
    activity: activityMap[p.activity_id] || null,
  }));
};

export const getParticipationFormOptions = async () => {
  const [{ data: volunteers, error: volErr }, { data: activities, error: actErr }] =
    await Promise.all([
      supabase
        .from('volunteer_registrations')
        .select('*')
        .eq('status', 'approved')
        .order('id', { ascending: false }),
      supabase.from('activities').select('id, title').order('id', { ascending: true }),
    ]);

  if (volErr) throw volErr;
  if (actErr) throw actErr;

  return {
    volunteers: volunteers || [],
    activities: activities || [],
  };
};

export const createParticipation = async (payload) => {
  const { data, error } = await supabase
    .from('participations')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateParticipation = async (id, updates) => {
  const { data, error } = await supabase
    .from('participations')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteParticipation = async (id) => {
  const { error } = await supabase.from('participations').delete().eq('id', id);
  if (error) throw error;
};