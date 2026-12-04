import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  loadCollection,
  upsertItem,
  deleteItem,
  submitEnquiry,
  submitGuestReview,
  resetLocalDemoData,
} from '../services/dataService';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [activities, setActivities] = useState([]);
  const [travelStories, setTravelStories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminUser, setAdminUser] = useState(null);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    try {
      const [pkgs, dests, hots, acts, stories, revs, enqs] = await Promise.all([
        loadCollection('packages'),
        loadCollection('destinations'),
        loadCollection('hotels'),
        loadCollection('activities'),
        loadCollection('travel_stories'),
        loadCollection('reviews'),
        loadCollection('enquiries'),
      ]);
      setPackages(pkgs);
      setDestinations(dests);
      setHotels(hots);
      setActivities(acts);
      setTravelStories(stories);
      setReviews(revs);
      setEnquiries(enqs);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setAdminUser(data?.session?.user || null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAdminUser(session?.user || null);
    });
    return () => listener?.subscription?.unsubscribe();
  }, []);

  const saveRecord = async (table, item) => {
    const saved = await upsertItem(table, item);
    await refreshAll();
    return saved;
  };

  const removeRecord = async (table, id) => {
    await deleteItem(table, id);
    await refreshAll();
  };

  const createEnquiry = async (payload) => {
    const created = await submitEnquiry(payload);
    setEnquiries((prev) => [created, ...prev]);
    return created;
  };

  const createReview = async (payload) => {
    const created = await submitGuestReview(payload);
    setReviews((prev) => [created, ...prev]);
    return created;
  };

  const resetPreview = async () => {
    resetLocalDemoData();
    await refreshAll();
  };

  return (
    <DataContext.Provider
      value={{
        packages,
        destinations,
        hotels,
        activities,
        travelStories,
        reviews,
        enquiries,
        loading,
        isSupabaseConfigured,
        adminUser,
        setAdminUser,
        refreshAll,
        saveRecord,
        removeRecord,
        createEnquiry,
        createReview,
        resetPreview,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title
      ? `${title} | 4Ever Miles Tour and Travel — Kashmir`
      : '4Ever Miles Tour and Travel | Discover the Paradise on Earth';
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);
}
