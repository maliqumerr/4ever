import { createClient } from '@supabase/supabase-js';
import { compressImage, fileToDataUrl } from '../utils/imageCompressor';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-supabase-anon-key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Upload an image file to Supabase Storage bucket `kashmir-media`,
 * or to local website server file storage `/public/uploads/stories/` so it permanently stays on the website.
 */
export async function uploadMediaImage(file, folder = 'travel-stories') {
  if (!file) throw new Error('No file selected.');

  // Automatically compress and optimize client-side before sending
  let processedFile = file;
  try {
    processedFile = await compressImage(file, 1600, 0.85);
  } catch (err) {
    console.warn('Client-side compression fallback:', err);
  }

  // 1. If Supabase is configured, upload to Supabase cloud storage bucket
  if (isSupabaseConfigured && supabase) {
    const ext = processedFile.name.split('.').pop()?.toLowerCase() || 'jpg';
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage
      .from('kashmir-media')
      .upload(fileName, processedFile, { upsert: true });

    if (error) throw error;
    const { data } = supabase.storage.from('kashmir-media').getPublicUrl(fileName);
    return data.publicUrl;
  }

  // 2. Persistent website server file storage via /api/upload
  try {
    const dataUrl = await fileToDataUrl(processedFile);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: processedFile.name, dataUrl }),
    });

    if (res.ok) {
      const json = await res.json();
      if (json && json.url) {
        return json.url; // e.g. /uploads/stories/myphoto-173295821.jpg (Saved permanently on server)
      }
    }
  } catch (err) {
    console.warn('Backend server upload not reachable, using optimized base64 fallback:', err);
  }

  // 3. Fallback: lightweight compressed Data URL
  return await fileToDataUrl(processedFile);
}

