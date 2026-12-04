import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Package,
  MapPin,
  BedDouble,
  Inbox,
  Star,
  Plus,
  Pencil,
  Trash2,
  Upload,
  LogOut,
  CheckCircle2,
  RotateCcw,
  MessageCircle,
  Lock,
  KeyRound,
  Camera,
  X,
  ExternalLink,
  Images,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { supabase, isSupabaseConfigured, uploadMediaImage } from '../lib/supabase';
import { slugify } from '../services/dataService';
import { buildWhatsAppUrl, getOwnerPasscode, setOwnerPasscode } from '../config/brand';

const TABS = [
  { id: 'packages', label: 'Tour Packages', icon: Package },
  { id: 'destinations', label: 'Destinations', icon: MapPin },
  { id: 'hotels', label: 'Hotels & Stays', icon: BedDouble },
  { id: 'stories', label: 'Travel Stories', icon: Camera },
  { id: 'enquiries', label: 'Enquiries & Bookings', icon: Inbox },
  { id: 'reviews', label: 'Customer Reviews', icon: Star },
];

const EMPTY_STORY_FORM = {
  id: null,
  tourist_name: '',
  location: 'Srinagar & Gulmarg, Kashmir',
  travel_date: new Date().toISOString().slice(0, 10),
  photos: [],
  photo_url: '',
  experience: '',
};

export default function AdminPage() {
  usePageMeta('Admin Dashboard', 'Secure 4Ever Miles Kashmir Tourism Management Console.');

  const {
    packages,
    destinations,
    hotels,
    enquiries,
    travelStories,
    reviews,
    adminUser,
    setAdminUser,
    saveRecord,
    removeRecord,
    resetPreview,
  } = useData();

  const [isPasscodeUnlocked, setIsPasscodeUnlocked] = useState(() => {
    try {
      return (
        sessionStorage.getItem('4em_owner_session') === 'active' ||
        localStorage.getItem('4em_owner_remembered') === 'true'
      );
    } catch {
      return false;
    }
  });

  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [rememberAdmin, setRememberAdmin] = useState(false);

  // Change Passcode Modal State
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [currCodeInput, setCurrCodeInput] = useState('');
  const [newCodeInput, setNewCodeInput] = useState('');
  const [codeChangeMsg, setCodeChangeMsg] = useState('');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('packages');
  const [statusMsg, setStatusMsg] = useState('');

  // Modal/Form states
  const [editingPkg, setEditingPkg] = useState(null);
  const [editingDest, setEditingDest] = useState(null);
  const [editingHotel, setEditingHotel] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [editingStory, setEditingStory] = useState(null);
  const [storyManualUrl, setStoryManualUrl] = useState('');
  const [storyUploadProgress, setStoryUploadProgress] = useState('');
  const [uploading, setUploading] = useState(false);

  const isAuthenticated = Boolean(adminUser) || isPasscodeUnlocked;

  const notify = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3500);
  };

  const handlePasscodeUnlock = (e) => {
    e.preventDefault();
    const correctCode = getOwnerPasscode();
    if (passcodeInput.trim() === correctCode.trim()) {
      setIsPasscodeUnlocked(true);
      setPasscodeError('');
      try {
        sessionStorage.setItem('4em_owner_session', 'active');
        if (rememberAdmin) {
          localStorage.setItem('4em_owner_remembered', 'true');
        }
      } catch {}
    } else {
      setPasscodeError('Incorrect Owner Passcode. Access Denied.');
    }
  };

  const handleChangePasscode = (e) => {
    e.preventDefault();
    const currentCode = getOwnerPasscode();
    if (currCodeInput.trim() !== currentCode.trim()) {
      setCodeChangeMsg('Current passcode is incorrect.');
      return;
    }
    if (newCodeInput.trim().length < 6) {
      setCodeChangeMsg('New passcode must be at least 6 characters.');
      return;
    }
    setOwnerPasscode(newCodeInput.trim());
    setCodeChangeMsg('Passcode updated successfully!');
    setTimeout(() => {
      setShowPasscodeModal(false);
      setCurrCodeInput('');
      setNewCodeInput('');
      setCodeChangeMsg('');
      notify('Owner passcode changed successfully.');
    }, 1500);
  };

  const handleSupabaseLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: adminRow, error: roleErr } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (roleErr || !adminRow) {
        await supabase.auth.signOut();
        throw new Error('This account is not authorized in admin_users.');
      }
      setAdminUser(data.user);
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
      setAdminUser(null);
    }
    setIsPasscodeUnlocked(false);
    try {
      sessionStorage.removeItem('4em_owner_session');
      localStorage.removeItem('4em_owner_remembered');
    } catch {}
  };

  const handleImageUpload = async (file, folder, onUrl) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadMediaImage(file, folder);
      onUrl(url);
      notify('Image uploaded successfully.');
    } catch (err) {
      alert(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  // Upload multiple photos at once for Travel Stories tab
  const handleStoryMultiUpload = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    const files = Array.from(fileList);
    const newUrls = [];
    try {
      for (let i = 0; i < files.length; i++) {
        setStoryUploadProgress(`Uploading photo ${i + 1} of ${files.length}...`);
        const url = await uploadMediaImage(files[i], 'travel-stories');
        newUrls.push(url);
      }
      setEditingStory((prev) => {
        const base = prev || EMPTY_STORY_FORM;
        const existing = Array.isArray(base.photos) && base.photos.length > 0
          ? base.photos
          : base.photo_url ? [base.photo_url] : [];
        const combined = [...existing, ...newUrls];
        return {
          ...base,
          photos: combined,
          photo_url: combined[0] || '',
        };
      });
      notify(`Uploaded ${files.length} photo(s) for this group.`);
    } catch (err) {
      alert(err.message || 'Error uploading photos.');
    } finally {
      setUploading(false);
      setStoryUploadProgress('');
    }
  };

  // Restricted Access Screen when not logged in
  if (!isAuthenticated) {
    return (
      <div className="min-h-[82vh] bg-[#F6F2EA] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#D8CBB8] shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#1B4332] text-white flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6 text-[#C59B43]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E2321]">
                Owner & Admin Access
              </h1>
              <p className="text-xs text-[#4A5450]">4Ever Miles Tour & Travel · Restricted</p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#EDE6D8] border border-[#D8CBB8] text-xs text-[#1E2321] leading-relaxed">
            This dashboard is private and protected. Only the business owner and authorized staff can access bookings, packages, and tourist stories.
          </div>

          <form onSubmit={handlePasscodeUnlock} className="space-y-4">
            {passcodeError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {passcodeError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                Owner Security Passcode
              </label>
              <input
                type="password"
                required
                autoFocus
                placeholder="Enter secret passcode..."
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="rememberAdminDevice"
                checked={rememberAdmin}
                onChange={(e) => setRememberAdmin(e.target.checked)}
                className="rounded border-[#D8CBB8] text-[#1B4332] focus:ring-0"
              />
              <label htmlFor="rememberAdminDevice" className="text-xs text-[#4A5450] cursor-pointer">
                Remember access on this private device
              </label>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#1B4332] text-white font-bold text-sm hover:bg-[#122D21] transition cursor-pointer"
            >
              Unlock Management Console
            </button>
          </form>

          {isSupabaseConfigured && (
            <div className="pt-4 border-t border-[#EDE6D8]">
              <p className="text-xs font-bold text-[#4A5450] mb-2 uppercase tracking-wider">
                Or Sign In with Supabase Staff Email
              </p>
              <form onSubmit={handleSupabaseLogin} className="space-y-3">
                {authError && (
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs">
                    {authError}
                  </div>
                )}
                <input
                  type="email"
                  placeholder="Staff Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#D8CBB8] text-xs"
                />
                <input
                  type="password"
                  placeholder="Staff Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#D8CBB8] text-xs"
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-xl border border-[#1B4332] text-[#1B4332] font-semibold text-xs hover:bg-[#E9F0EC] transition cursor-pointer"
                >
                  {authLoading ? 'Verifying...' : 'Staff Login'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F2EA] pb-16">
      {/* Admin Top Bar */}
      <div className="bg-[#122D21] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C59B43]">
              <ShieldCheck className="w-4 h-4" />
              Owner Mode Verified
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">
              4Ever Miles Management Console
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPasscodeModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#C59B43]" /> Change Passcode
            </button>
            <Link
              to="/manage-travel-stories-4em-owner"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5 text-[#C59B43]" /> Stories Page
            </Link>
            {!isSupabaseConfigured && (
              <button
                type="button"
                onClick={async () => {
                  await resetPreview();
                  notify('Sample Kashmir data restored.');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Data
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C59B43] text-[#122D21] text-xs font-bold cursor-pointer hover:bg-[#d6ab52] transition"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock & Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Change Passcode Modal */}
      {showPasscodeModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-[#D8CBB8] shadow-2xl space-y-4 animate-fade-up">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-bold text-[#1E2321] flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#1B4332]" />
                Change Owner Passcode
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowPasscodeModal(false);
                  setCodeChangeMsg('');
                }}
                className="p-1 rounded-lg hover:bg-[#F6F2EA] text-[#4A5450] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#4A5450] leading-relaxed">
              Set a new private security passcode for the Admin Dashboard and Stories Manager.
            </p>
            {codeChangeMsg && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  codeChangeMsg.includes('success')
                    ? 'bg-green-50 text-green-800 border border-green-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                {codeChangeMsg}
              </div>
            )}
            <form onSubmit={handleChangePasscode} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                  Current Passcode
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter current passcode..."
                  value={currCodeInput}
                  onChange={(e) => setCurrCodeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                  New Passcode (min 6 characters)
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter your new secret passcode..."
                  value={newCodeInput}
                  onChange={(e) => setNewCodeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div className="flex gap-2.5 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#1B4332] text-white font-bold text-xs hover:bg-[#122D21] transition cursor-pointer"
                >
                  Save New Passcode
                </button>
                <button
                  type="button"
                  onClick={() => setShowPasscodeModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-xs font-semibold text-[#4A5450] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Status Toast */}
      {statusMsg && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-[#E9F0EC] border border-[#1B4332]/30 text-[#1B4332] px-4 py-3 rounded-2xl text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {statusMsg}
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-2 md:grid-cols-6 gap-4">
        {[
          { label: 'Packages', val: packages.length },
          { label: 'Destinations', val: destinations.length },
          { label: 'Hotels', val: hotels.length },
          { label: 'Enquiries', val: enquiries.length },
          { label: 'Travel Stories', val: travelStories.length },
          { label: 'Reviews', val: reviews.length },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl p-4 border border-[#D8CBB8]">
            <div className="text-xs font-semibold text-[#4A5450]">{stat.label}</div>
            <div className="text-2xl font-bold text-[#1B4332] mt-1">{stat.val}</div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-[#D8CBB8]">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#1E2321] hover:bg-[#F6F2EA]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: PACKAGES */}
        {activeTab === 'packages' && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-bold">Manage Kashmir Tour Packages</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingPkg({
                    title: '',
                    category: 'Classic Kashmir',
                    nights: 4,
                    days: 5,
                    starting_price: '',
                    is_sample_price: true,
                    short_description: '',
                    overview: '',
                    destinations_covered: ['Srinagar', 'Gulmarg', 'Pahalgam'],
                    highlights: ['Private cab & airport transfers', 'Dal Lake Shikara ride'],
                    image_url: '/images/hero-dal-lake.jpg',
                    gallery: ['/images/hero-dal-lake.jpg'],
                    itinerary: [{ day: 1, title: 'Arrival in Srinagar', details: 'Airport pickup and Dal Lake houseboat check-in.' }],
                    hotel_details: 'Srinagar Hotel + Dal Lake Houseboat',
                    transport_details: 'Private cab for all transfers & sightseeing',
                    meals_info: 'Daily Breakfast & Dinner',
                    inclusions: ['Accommodation', 'Breakfast & Dinner', 'Private Cab'],
                    exclusions: ['Airfare', 'Gondola Tickets'],
                    important_info: ['Carry valid photo ID.'],
                    is_active: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Tour Package
              </button>
            </div>

            {editingPkg && (
              <PackageEditor
                pkg={editingPkg}
                uploading={uploading}
                onUpload={(file) =>
                  handleImageUpload(file, 'packages', (url) =>
                    setEditingPkg((p) => ({ ...p, image_url: url }))
                  )
                }
                onCancel={() => setEditingPkg(null)}
                onSave={async (data) => {
                  await saveRecord('packages', {
                    ...data,
                    slug: data.slug || slugify(data.title),
                  });
                  setEditingPkg(null);
                  notify('Tour package saved.');
                }}
              />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white rounded-2xl p-4 border border-[#D8CBB8] flex gap-4 items-center"
                >
                  <img
                    src={pkg.image_url}
                    alt={pkg.title}
                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-[#1B4332]">
                      {pkg.category} · {pkg.nights}N/{pkg.days}D
                    </div>
                    <h3 className="font-display text-xl font-bold truncate">{pkg.title}</h3>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-xs text-[#4A5450]">Price (₹):</span>
                      <input
                        type="number"
                        defaultValue={pkg.starting_price ?? ''}
                        placeholder="On Request"
                        onBlur={async (e) => {
                          const val = e.target.value ? Number(e.target.value) : null;
                          if (val !== pkg.starting_price) {
                            await saveRecord('packages', { ...pkg, starting_price: val });
                            notify(`Updated price for ${pkg.title}`);
                          }
                        }}
                        className="w-28 px-2 py-1 rounded-lg border border-[#D8CBB8] text-xs font-semibold"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingPkg(pkg)}
                      className="p-2 rounded-lg bg-[#E9F0EC] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (window.confirm(`Delete "${pkg.title}"?`)) {
                          await removeRecord('packages', pkg.id);
                          notify('Package deleted.');
                        }
                      }}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: DESTINATIONS */}
        {activeTab === 'destinations' && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-bold">Manage Kashmir Destinations</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingDest({
                    name: '',
                    region: 'Central Kashmir',
                    tagline: '',
                    description: '',
                    best_time_to_visit: 'April to October',
                    altitude: '',
                    distance_from_srinagar: '',
                    image_url: '/images/hero-dal-lake.jpg',
                    top_attractions: [],
                    activities: [],
                    nearby_destinations: ['srinagar'],
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Destination
              </button>
            </div>

            {editingDest && (
              <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8] space-y-4">
                <h3 className="font-display text-2xl font-bold">
                  {editingDest.id ? `Edit ${editingDest.name}` : 'New Kashmir Destination'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Destination Name (in J&K)"
                    value={editingDest.name}
                    onChange={(e) => setEditingDest({ ...editingDest, name: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Region (e.g. South Kashmir)"
                    value={editingDest.region}
                    onChange={(e) => setEditingDest({ ...editingDest, region: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Distance from Srinagar"
                    value={editingDest.distance_from_srinagar || ''}
                    onChange={(e) =>
                      setEditingDest({ ...editingDest, distance_from_srinagar: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Tagline"
                  value={editingDest.tagline}
                  onChange={(e) => setEditingDest({ ...editingDest, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <textarea
                  rows="3"
                  placeholder="Description"
                  value={editingDest.description}
                  onChange={(e) => setEditingDest({ ...editingDest, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={editingDest.image_url}
                    onChange={(e) => setEditingDest({ ...editingDest, image_url: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#1B4332] text-sm font-semibold text-[#1B4332] cursor-pointer">
                    <Upload className="w-4 h-4" />
                    {uploading ? 'Uploading...' : 'Upload Destination Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], 'destinations', (url) =>
                          setEditingDest((d) => ({ ...d, image_url: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      await saveRecord('destinations', {
                        ...editingDest,
                        slug: editingDest.slug || slugify(editingDest.name),
                      });
                      setEditingDest(null);
                      notify('Destination saved.');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Destination
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingDest(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {destinations.map((d) => (
                <div
                  key={d.id}
                  className="bg-white rounded-2xl p-4 border border-[#D8CBB8] flex items-center gap-4"
                >
                  <img
                    src={d.image_url}
                    alt={d.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-[#1B4332]">{d.region}</div>
                    <h3 className="font-display text-xl font-bold truncate">{d.name}</h3>
                    <p className="text-xs text-[#4A5450] truncate">{d.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingDest(d)}
                    className="p-2 rounded-lg bg-[#E9F0EC] text-[#1B4332] cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: HOTELS */}
        {activeTab === 'hotels' && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-bold">Manage Kashmir Hotels & Houseboats</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingHotel({
                    name: '',
                    category: 'Luxury Hotels',
                    location: 'Srinagar',
                    description: '',
                    facilities: ['Wi-Fi', 'Heated Rooms', 'Dining'],
                    image_url: '/images/houseboat-luxury.jpg',
                    starting_tariff: '',
                    is_sample_tariff: true,
                    is_active: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Hotel / Houseboat
              </button>
            </div>

            {editingHotel && (
              <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8] space-y-4">
                <h3 className="font-display text-2xl font-bold">
                  {editingHotel.id ? `Edit ${editingHotel.name}` : 'New Kashmir Property'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Property Name"
                    value={editingHotel.name}
                    onChange={(e) => setEditingHotel({ ...editingHotel, name: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <select
                    value={editingHotel.category}
                    onChange={(e) => setEditingHotel({ ...editingHotel, category: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm bg-white"
                  >
                    <option>Luxury Hotels</option>
                    <option>Budget Hotels</option>
                    <option>Houseboats</option>
                    <option>Resorts</option>
                    <option>Homestays</option>
                    <option>Premium Cottages</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Kashmir Location (e.g. Dal Lake, Srinagar)"
                    value={editingHotel.location}
                    onChange={(e) => setEditingHotel({ ...editingHotel, location: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                </div>
                <textarea
                  rows="3"
                  placeholder="Description"
                  value={editingHotel.description}
                  onChange={(e) => setEditingHotel({ ...editingHotel, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <input
                    type="number"
                    placeholder="Nightly Tariff ₹ (blank = Quote)"
                    value={editingHotel.starting_tariff ?? ''}
                    onChange={(e) =>
                      setEditingHotel({
                        ...editingHotel,
                        starting_tariff: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={editingHotel.image_url}
                    onChange={(e) => setEditingHotel({ ...editingHotel, image_url: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#1B4332] text-sm font-semibold text-[#1B4332] cursor-pointer">
                    <Upload className="w-4 h-4" /> Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], 'hotels', (url) =>
                          setEditingHotel((h) => ({ ...h, image_url: url }))
                        )
                      }
                    />
                  </label>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      await saveRecord('hotels', {
                        ...editingHotel,
                        slug: editingHotel.slug || slugify(editingHotel.name),
                      });
                      setEditingHotel(null);
                      notify('Hotel listing saved.');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Property
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingHotel(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hotels.map((h) => (
                <div
                  key={h.id}
                  className="bg-white rounded-2xl p-4 border border-[#D8CBB8] flex items-center gap-4"
                >
                  <img
                    src={h.image_url}
                    alt={h.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-[#1B4332]">{h.category}</div>
                    <h3 className="font-display text-xl font-bold truncate">{h.name}</h3>
                    <p className="text-xs text-[#4A5450] truncate">{h.location}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingHotel(h)}
                      className="p-2 rounded-lg bg-[#E9F0EC] text-[#1B4332] cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (window.confirm(`Delete "${h.name}"?`)) {
                          await removeRecord('hotels', h.id);
                          notify('Hotel deleted.');
                        }
                      }}
                      className="p-2 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TRAVEL STORIES */}
        {activeTab === 'stories' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold">Manage Tourist Travel Stories</h2>
                <p className="text-xs text-[#4A5450] mt-1">
                  Upload multiple photos at once for each tourist group and publish their real Kashmir experience.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingStory(EMPTY_STORY_FORM)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" /> Add Tourist Group Story
              </button>
            </div>

            {editingStory && (
              <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8] space-y-5 animate-fade-up">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold">
                    {editingStory.id ? 'Edit Group Story' : 'New Tourist Group Story'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingStory(null)}
                    className="p-1 rounded-lg hover:bg-[#F6F2EA] text-[#4A5450] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Tourist Group / Guest Name *"
                    value={editingStory.tourist_name || ''}
                    onChange={(e) =>
                      setEditingStory({ ...editingStory, tourist_name: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Location (e.g. Srinagar & Gulmarg)"
                    value={editingStory.location || ''}
                    onChange={(e) =>
                      setEditingStory({ ...editingStory, location: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="date"
                    value={editingStory.travel_date || ''}
                    onChange={(e) =>
                      setEditingStory({ ...editingStory, travel_date: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                </div>

                {/* Multiple Photo Upload Box */}
                <div className="p-4 rounded-2xl bg-[#F6F2EA] border border-[#D8CBB8] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                      Group Photos (Select Multiple at Once) *
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 bg-white rounded-full border border-[#D8CBB8]">
                      {(editingStory.photos || (editingStory.photo_url ? [editingStory.photo_url] : [])).length} Photos
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
                    <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-[#1B4332] bg-white hover:bg-[#E9F0EC] text-[#1B4332] text-xs sm:text-sm font-bold cursor-pointer transition">
                      <Upload className="w-4 h-4 text-[#C59B43]" />
                      {uploading ? (storyUploadProgress || 'Uploading...') : 'Upload Multiple Photos from Device'}
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        disabled={uploading}
                        className="hidden"
                        onChange={(e) => handleStoryMultiUpload(e.target.files)}
                      />
                    </label>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Or paste an image URL..."
                        value={storyManualUrl}
                        onChange={(e) => setStoryManualUrl(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl border border-[#D8CBB8] text-xs bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!storyManualUrl.trim()) return;
                          setEditingStory((prev) => {
                            const cur = Array.isArray(prev.photos) ? prev.photos : [];
                            const combined = [...cur, storyManualUrl.trim()];
                            return { ...prev, photos: combined, photo_url: combined[0] || '' };
                          });
                          setStoryManualUrl('');
                        }}
                        className="px-3 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        Add URL
                      </button>
                    </div>
                  </div>

                  {/* Thumbnail Strip */}
                  {((editingStory.photos || (editingStory.photo_url ? [editingStory.photo_url] : [])).length > 0) && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5 pt-2">
                      {(editingStory.photos || (editingStory.photo_url ? [editingStory.photo_url] : [])).map((url, idx) => (
                        <div
                          key={url + idx}
                          className="relative h-24 rounded-xl overflow-hidden border border-[#D8CBB8] bg-black group"
                        >
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          {idx === 0 && (
                            <span className="absolute top-1 left-1 bg-[#C59B43] text-[#122D21] text-[9px] font-bold px-1 rounded">
                              Cover
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingStory((prev) => {
                                const list = (prev.photos || []).filter((_, i) => i !== idx);
                                return { ...prev, photos: list, photo_url: list[0] || '' };
                              });
                            }}
                            className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full cursor-pointer shadow"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <textarea
                  rows="3"
                  placeholder="Tourist experience & memorable moments..."
                  value={editingStory.experience || ''}
                  onChange={(e) =>
                    setEditingStory({ ...editingStory, experience: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      if (!editingStory.tourist_name?.trim()) {
                        alert('Please enter tourist group name.');
                        return;
                      }
                      const photos = editingStory.photos || (editingStory.photo_url ? [editingStory.photo_url] : []);
                      if (photos.length === 0) {
                        alert('Please upload at least one photo.');
                        return;
                      }
                      await saveRecord('travel_stories', {
                        ...editingStory,
                        photos: photos,
                        photo_url: photos[0] || '',
                        location: editingStory.location || 'Kashmir',
                      });
                      setEditingStory(null);
                      notify('Tourist story saved.');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Story
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingStory(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Stories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {travelStories.map((story) => {
                const photos = Array.isArray(story.photos) && story.photos.length > 0
                  ? story.photos
                  : story.photo_url ? [story.photo_url] : [];
                return (
                  <div
                    key={story.id}
                    className="bg-white rounded-2xl p-4 border border-[#D8CBB8] flex gap-4 items-start"
                  >
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-black">
                      <img
                        src={photos[0] || story.photo_url}
                        alt={story.tourist_name}
                        className="w-full h-full object-cover"
                      />
                      {photos.length > 1 && (
                        <span className="absolute bottom-1 right-1 bg-black/75 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                          {photos.length} photos
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-lg font-bold truncate">
                        {story.tourist_name}
                      </h4>
                      <div className="text-xs text-[#1B4332] font-semibold">{story.location}</div>
                      <p className="text-xs text-[#4A5450] mt-1 line-clamp-2">{story.experience}</p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingStory({
                            ...story,
                            photos: photos,
                            photo_url: photos[0] || '',
                          });
                        }}
                        className="p-2 rounded-lg bg-[#E9F0EC] text-[#1B4332] cursor-pointer"
                        title="Edit story & photos"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (window.confirm(`Delete story from "${story.tourist_name}"?`)) {
                            await removeRecord('travel_stories', story.id);
                            notify('Story deleted.');
                          }
                        }}
                        className="p-2 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                        title="Delete story"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: ENQUIRIES & BOOKINGS */}
        {activeTab === 'enquiries' && (
          <div className="mt-6 space-y-4">
            <h2 className="font-display text-3xl font-bold">
              Customer Enquiries & Booking Requests
            </h2>
            {enquiries.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 border border-[#D8CBB8] text-center text-sm text-[#4A5450]">
                No customer enquiries submitted yet. Any booking request, custom tour plan, or
                contact message submitted on the site will appear here.
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-white rounded-2xl p-5 border border-[#D8CBB8] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-[#1B4332] bg-[#E9F0EC] px-2.5 py-0.5 rounded-full">
                          {enq.ref_code}
                        </span>
                        <span className="uppercase font-semibold text-[#4A5450]">
                          {enq.enquiry_type}
                        </span>
                        <span className="text-[#4A5450]">
                          · {new Date(enq.created_at).toLocaleString()}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                        {enq.full_name} — {enq.package_title || enq.hotel_name || 'Kashmir Enquiry'}
                      </h3>
                      <p className="text-xs text-[#4A5450]">
                        Phone: <strong>{enq.mobile}</strong> · Email: <strong>{enq.email}</strong> ·
                        Date: {enq.travel_date || 'Flexible'} · Guests: {enq.adults}A /{' '}
                        {enq.children}C {enq.budget ? `· Budget: ${enq.budget}` : ''}
                      </p>
                      {enq.preferred_destinations?.length > 0 && (
                        <p className="text-xs text-[#1B4332]">
                          Destinations: {enq.preferred_destinations.join(', ')}
                        </p>
                      )}
                      {enq.message && (
                        <p className="text-sm text-[#1E2321] bg-[#F6F2EA] p-2.5 rounded-xl mt-2">
                          {enq.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={enq.status}
                        onChange={async (e) => {
                          await saveRecord('enquiries', { ...enq, status: e.target.value });
                          notify(`Updated ${enq.ref_code} status.`);
                        }}
                        className="px-3 py-2 rounded-xl border border-[#D8CBB8] text-xs font-semibold bg-white"
                      >
                        <option value="pending_review">Pending Review</option>
                        <option value="contacted">Contacted</option>
                        <option value="quoted">Quote Sent</option>
                        <option value="archived">Archived</option>
                      </select>

                      <a
                        href={buildWhatsAppUrl(
                          `Hello ${enq.full_name}, thank you for contacting 4Ever Miles regarding ${
                            enq.package_title || 'your Kashmir trip'
                          } (Ref: ${enq.ref_code}).`
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#25D366] text-[#0B2214] text-xs font-bold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Reply
                      </a>

                      <button
                        type="button"
                        onClick={async () => {
                          await removeRecord('enquiries', enq.id);
                          notify('Enquiry deleted.');
                        }}
                        className="p-2 rounded-xl bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold">Manage Genuine Customer Reviews</h2>
                <p className="text-xs text-[#4A5450]">
                  Approve guest-submitted reviews or add verified real traveller testimonials.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingReview({
                    customer_name: '',
                    customer_location: '',
                    avatar_url: '',
                    rating: 5,
                    package_title: '5 Nights / 6 Days Kashmir Tour',
                    experience: '',
                    review_date: new Date().toISOString().slice(0, 10),
                    is_verified: true,
                    is_published: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Verified Review
              </button>
            </div>

            {editingReview && (
              <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8] space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Customer Name *"
                    value={editingReview.customer_name}
                    onChange={(e) =>
                      setEditingReview({ ...editingReview, customer_name: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="number"
                    min="1"
                    max="5"
                    placeholder="Rating (1-5)"
                    value={editingReview.rating}
                    onChange={(e) =>
                      setEditingReview({ ...editingReview, rating: Number(e.target.value) })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="date"
                    value={editingReview.review_date}
                    onChange={(e) =>
                      setEditingReview({ ...editingReview, review_date: e.target.value })
                    }
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                </div>
                <textarea
                  rows="3"
                  placeholder="Genuine travel experience *"
                  value={editingReview.experience}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, experience: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      await saveRecord('reviews', editingReview);
                      setEditingReview(null);
                      notify('Review saved.');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Verified Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingReview(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {reviews.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 border border-[#D8CBB8] text-center text-sm text-[#4A5450]">
                No reviews in queue yet. Genuine guest reviews submitted on the site or added above
                will appear here for approval.
              </div>
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-white rounded-2xl p-5 border border-[#D8CBB8] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-[#1E2321]">{rev.customer_name}</span>
                        <span className="text-[#C59B43] font-bold">{rev.rating}★</span>
                        <span className="text-[#4A5450]">· {rev.review_date}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-semibold ${
                            rev.is_published
                              ? 'bg-[#E9F0EC] text-[#1B4332]'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {rev.is_published ? 'Published' : 'Pending Approval'}
                        </span>
                      </div>
                      <p className="text-sm text-[#4A5450] mt-1">{rev.experience}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          await saveRecord('reviews', {
                            ...rev,
                            is_published: !rev.is_published,
                            is_verified: true,
                          });
                          notify(rev.is_published ? 'Review unpublished.' : 'Review published.');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold cursor-pointer"
                      >
                        {rev.is_published ? 'Unpublish' : 'Approve & Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await removeRecord('reviews', rev.id);
                          notify('Review deleted.');
                        }}
                        className="p-2 rounded-xl bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PackageEditor({ pkg, uploading, onUpload, onSave, onCancel }) {
  const [form, setForm] = useState(pkg);
  const [destText, setDestText] = useState((pkg.destinations_covered || []).join(', '));
  const [incText, setIncText] = useState((pkg.inclusions || []).join('\n'));
  const [excText, setExcText] = useState((pkg.exclusions || []).join('\n'));

  const submit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      nights: Number(form.nights || 3),
      days: Number(form.days || 4),
      starting_price: form.starting_price ? Number(form.starting_price) : null,
      destinations_covered: destText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      inclusions: incText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      exclusions: excText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-3xl p-6 border border-[#D8CBB8] space-y-4">
      <h3 className="font-display text-2xl font-bold">
        {form.id ? `Edit ${form.title}` : 'Create New Kashmir Package'}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          required
          placeholder="Package Title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="md:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
        <input
          type="text"
          placeholder="Category (e.g. Honeymoon)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
        <input
          type="number"
          placeholder="Price ₹ (optional)"
          value={form.starting_price ?? ''}
          onChange={(e) => setForm({ ...form, starting_price: e.target.value })}
          className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="number"
          min="1"
          placeholder="Nights"
          value={form.nights}
          onChange={(e) => setForm({ ...form, nights: e.target.value })}
          className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
        <input
          type="number"
          min="1"
          placeholder="Days"
          value={form.days}
          onChange={(e) => setForm({ ...form, days: e.target.value })}
          className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
        <input
          type="text"
          placeholder="Destinations (comma separated)"
          value={destText}
          onChange={(e) => setDestText(e.target.value)}
          className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
      </div>

      <textarea
        rows="2"
        required
        placeholder="Short Description *"
        value={form.short_description}
        onChange={(e) => setForm({ ...form, short_description: e.target.value })}
        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
      />
      <textarea
        rows="3"
        required
        placeholder="Full Overview *"
        value={form.overview}
        onChange={(e) => setForm({ ...form, overview: e.target.value })}
        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea
          rows="3"
          placeholder="Inclusions (one per line)"
          value={incText}
          onChange={(e) => setIncText(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
        <textarea
          rows="3"
          placeholder="Exclusions (one per line)"
          value={excText}
          onChange={(e) => setExcText(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <input
          type="text"
          placeholder="Cover Image URL"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
        />
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#1B4332] text-sm font-semibold text-[#1B4332] cursor-pointer">
          <Upload className="w-4 h-4" />
          {uploading ? 'Uploading...' : 'Upload Package Image'}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onUpload(e.target.files?.[0])}
          />
        </label>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold cursor-pointer"
        >
          Save Package
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
