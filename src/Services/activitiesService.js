import { supabase } from '../lib/supabaseClient';

const BUCKET_NAME = 'GREENLIFE-MEDIA';

// Helper buat ambil URL gambar (mendukung path Storage maupun path lama /images/...)
export function getMediaUrl(imagePath) {
  if (!imagePath) return '/images/fallback.svg';
  if (imagePath.startsWith('http') || imagePath.startsWith('/')) {
    return imagePath;
  }
  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(imagePath);
  return data.publicUrl;
}

// Upload foto ke bucket GREENLIFE-MEDIA
export async function uploadMediaFile(file, folder = 'activities') {
  const ext = file.name.split('.').pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file, { upsert: false });

  if (error) throw error;
  return fileName; // Simpan path ini ke kolom image_path
}

// Ambil kegiatan published untuk halaman publik
export async function getPublishedActivities() {
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .eq('status', 'published')
    .order('activity_date', { ascending: true });

  if (error) throw error;
  return data;
}

// Ambil semua kegiatan untuk admin
export async function getAllActivities() {
  const { data, error } = await supabase
    .from('activities')
    .select('*')
    .order('activity_date', { ascending: false });

  if (error) throw error;
  return data;
}

export async function createActivity(activityData) {
  const { data, error } = await supabase
    .from('activities')
    .insert([activityData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateActivity(id, activityData) {
  const { data, error } = await supabase
    .from('activities')
    .update(activityData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteActivity(id) {
  const { error } = await supabase
    .from('activities')
    .delete()
    .eq('id', id);

  if (error) throw error;
}