import { supabase } from '../lib/supabaseClient';

// Ambil program aktif untuk halaman publik
export async function getActivePrograms() {
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .eq('is_active', true)
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

// Ambil semua program untuk halaman admin
export async function getAllPrograms() {
  const { data, error } = await supabase
    .from('programs')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

export async function createProgram(programData) {
  const { data, error } = await supabase
    .from('programs')
    .insert([programData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateProgram(id, programData) {
  const { data, error } = await supabase
    .from('programs')
    .update(programData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteProgram(id) {
  const { error } = await supabase
    .from('programs')
    .delete()
    .eq('id', id);

  if (error) throw error;
}