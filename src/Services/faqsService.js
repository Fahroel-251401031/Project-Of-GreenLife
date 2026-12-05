import { supabase } from '../lib/supabaseClient';

export const getFaqs = async () => {
  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const createFaq = async (payload) => {
  const { data, error } = await supabase
    .from('faqs')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateFaq = async (id, updates) => {
  const { data, error } = await supabase
    .from('faqs')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const deleteFaq = async (id) => {
  const { error } = await supabase.from('faqs').delete().eq('id', id);
  if (error) throw error;
};