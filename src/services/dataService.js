import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  INITIAL_PACKAGES,
  INITIAL_DESTINATIONS,
  INITIAL_HOTELS,
  INITIAL_ACTIVITIES,
  INITIAL_REVIEWS,
  INITIAL_ENQUIRIES,
} from '../data/kashmirData';
import INITIAL_TRAVEL_STORIES from '../data/travel_stories.json';

const STORAGE_KEYS = {
  packages: '4em_packages_v1',
  destinations: '4em_destinations_v1',
  hotels: '4em_hotels_v1',
  activities: '4em_activities_v1',
  reviews: '4em_reviews_v1',
  enquiries: '4em_enquiries_v1',
  travel_stories: '4em_travel_stories_v1',
};

const SEED_MAP = {
  packages: INITIAL_PACKAGES,
  destinations: INITIAL_DESTINATIONS,
  hotels: INITIAL_HOTELS,
  activities: INITIAL_ACTIVITIES,
  reviews: INITIAL_REVIEWS,
  enquiries: INITIAL_ENQUIRIES,
  travel_stories: INITIAL_TRAVEL_STORIES || [],
};

function getLocalCollection(key) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS[key]);
    if (!raw) {
      const seeded = SEED_MAP[key] || [];
      localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_MAP[key] || [];
  }
}

function setLocalCollection(key, items) {
  try {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(items));
  } catch (err) {
    console.error('LocalStorage write failed:', err);
  }
  return items;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateRefCode() {
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `4EM-${datePart}-${rand}`;
}

export async function loadCollection(table) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      if (data.length === 0 && SEED_MAP[table]?.length > 0) {
        // Fallback to seed data if Supabase tables haven't been seeded yet
        return SEED_MAP[table];
      }
      return data;
    }
    console.warn(`Supabase fetch fallback for ${table}:`, error?.message);
  }

  // Persistent server file API for travel stories so anyone visiting the website sees them permanently
  if (table === 'travel_stories') {
    try {
      const res = await fetch('/api/stories', { cache: 'no-cache' });
      if (res.ok) {
        const stories = await res.json();
        if (Array.isArray(stories) && stories.length > 0) {
          setLocalCollection('travel_stories', stories);
          return stories;
        }
      }
    } catch {
      // Fall through to local/seed
    }
  }

  return getLocalCollection(table);
}

export async function upsertItem(table, item) {
  const cleanItem = { ...item };
  if (!cleanItem.id) {
    cleanItem.id =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${table}-${Date.now()}`;
  }
  if (!cleanItem.created_at) {
    cleanItem.created_at = new Date().toISOString();
  }

  // For travel stories: persist directly to server disk file
  if (table === 'travel_stories') {
    try {
      await fetch('/api/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ item: cleanItem }),
      });
    } catch (err) {
      console.warn('Server sync for travel_stories skipped:', err);
    }
  }

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from(table)
      .upsert(cleanItem, { onConflict: 'id' })
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const existing = getLocalCollection(table);
  const idx = existing.findIndex((x) => x.id === cleanItem.id);
  const updated =
    idx >= 0
      ? existing.map((x, i) => (i === idx ? cleanItem : x))
      : [cleanItem, ...existing];
  setLocalCollection(table, updated);
  return cleanItem;
}

export async function deleteItem(table, id) {
  // For travel stories: delete from server disk file
  if (table === 'travel_stories') {
    try {
      await fetch(`/api/stories/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.warn('Server delete for travel_stories skipped:', err);
    }
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const existing = getLocalCollection(table);
  setLocalCollection(
    table,
    existing.filter((x) => x.id !== id)
  );
  return true;
}

export async function submitEnquiry(payload) {
  const record = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `enq-${Date.now()}`,
    ref_code: generateRefCode(),
    enquiry_type: payload.enquiry_type || 'general',
    package_slug: payload.package_slug || null,
    package_title: payload.package_title || null,
    hotel_name: payload.hotel_name || null,
    full_name: payload.full_name.trim(),
    mobile: payload.mobile.trim(),
    email: payload.email.trim(),
    travel_date: payload.travel_date || null,
    adults: Number(payload.adults || 2),
    children: Number(payload.children || 0),
    days: payload.days ? Number(payload.days) : null,
    budget: payload.budget || null,
    preferred_destinations: payload.preferred_destinations || [],
    hotel_category: payload.hotel_category || null,
    message: payload.message?.trim() || '',
    status: 'pending_review',
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('enquiries')
      .insert(record)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const existing = getLocalCollection('enquiries');
  setLocalCollection('enquiries', [record, ...existing]);
  return record;
}

export async function submitGuestReview(payload) {
  const record = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `rev-${Date.now()}`,
    customer_name: payload.customer_name.trim(),
    customer_location: payload.customer_location?.trim() || 'Verified Traveller',
    avatar_url: payload.avatar_url?.trim() || '',
    rating: Number(payload.rating || 5),
    package_title: payload.package_title || 'Kashmir Tour',
    experience: payload.experience.trim(),
    review_date: payload.review_date || new Date().toISOString().slice(0, 10),
    is_verified: false,
    is_published: false, // Requires admin verification before public display
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('reviews')
      .insert(record)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  const existing = getLocalCollection('reviews');
  setLocalCollection('reviews', [record, ...existing]);
  return record;
}

export function resetLocalDemoData() {
  Object.keys(STORAGE_KEYS).forEach((key) => {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(SEED_MAP[key]));
  });
}
