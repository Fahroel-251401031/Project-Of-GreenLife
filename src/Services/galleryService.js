import { supabase } from '../lib/supabaseClient';

// Ambil galeri yang published untuk halaman publik
export async function getPublishedGallery() {
  const { data, error } = await supabase
    .from('gallery_items')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

// Ambil semua galeri untuk admin (sekalian join judul kegiatan kalau ada)
export async function getAllGallery() {
  const { data, error } = await supabase
    .from('gallery_items')
    .select('*, activities(title)')
    .order('display_order', { ascending: true })
    .order('id', { ascending: false });

  if (error) throw error;
  return data;
}

export async function createGalleryItem(itemData) {
  const { data, error } = await supabase
    .from('gallery_items')
    .insert([itemData])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateGalleryItem(id, itemData) {
  const { data, error } = await supabase
    .from('gallery_items')
    .update(itemData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteGalleryItem(id) {
  const { error } = await supabase
    .from('gallery_items')
    .delete()
    .eq('id', id);

  if (error) throw error;
}