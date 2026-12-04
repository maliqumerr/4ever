import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  Upload,
  Plus,
  Trash2,
  Pencil,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Calendar,
  X,
  Lock,
  Star,
  ShieldCheck,
  Image as ImageIcon,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { uploadMediaImage } from '../lib/supabase';
import { getOwnerPasscode } from '../config/brand';

const EMPTY_FORM = {
  id: null,
  tourist_name: '',
  location: 'Srinagar & Gulmarg, Kashmir',
  travel_date: new Date().toISOString().slice(0, 10),
  photos: [],
  photo_url: '',
  experience: '',
};

export default function OwnerStoriesManagerPage() {
  usePageMeta(
    'Manage Travel Stories (Owner)',
    'Private owner portal for uploading tourist photos and travel experiences.'
  );

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      try {
        document.head.removeChild(meta);
      } catch {}
    };
  }, []);

  const { travelStories, saveRecord, removeRecord, adminUser } = useData();

  // Authentication check: session storage or supabase adminUser
  const [isUnlocked, setIsUnlocked] = useState(() => {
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
  const [rememberMe, setRememberMe] = useState(false);

  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [manualUrl, setManualUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleUnlock = (e) => {
    e.preventDefault();
    const correctCode = getOwnerPasscode();
    if (passcodeInput.trim() === correctCode.trim()) {
      setIsUnlocked(true);
      setPasscodeError('');
      try {
        sessionStorage.setItem('4em_owner_session', 'active');
        if (rememberMe) {
          localStorage.setItem('4em_owner_remembered', 'true');
        }
      } catch {}
    } else {
      setPasscodeError('Invalid Owner Passcode. Access Denied.');
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    try {
      sessionStorage.removeItem('4em_owner_session');
      localStorage.removeItem('4em_owner_remembered');
    } catch {}
  };

  // Upload multiple photos at once
  const handleMultiplePhotosUpload = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    setError('');
    const files = Array.from(fileList);
    const newUrls = [];

    try {
      for (let i = 0; i < files.length; i++) {
        setUploadProgress(`Uploading photo ${i + 1} of ${files.length}...`);
        const url = await uploadMediaImage(files[i], 'travel-stories');
        newUrls.push(url);
      }

      setForm((prev) => {
        const existing = Array.isArray(prev.photos) && prev.photos.length > 0
          ? prev.photos
          : prev.photo_url ? [prev.photo_url] : [];
        const combined = [...existing, ...newUrls];
        return {
          ...prev,
          photos: combined,
          photo_url: combined[0] || '',
        };
      });
      setNotice(`Successfully uploaded ${files.length} photo${files.length > 1 ? 's' : ''}!`);
      setTimeout(() => setNotice(''), 3500);
    } catch (err) {
      setError(err.message || 'Could not upload some photos.');
    } finally {
      setUploading(false);
      setUploadProgress('');
    }
  };

  const handleAddManualUrl = () => {
    if (!manualUrl.trim()) return;
    const url = manualUrl.trim();
    setForm((prev) => {
      const existing = Array.isArray(prev.photos) && prev.photos.length > 0
        ? prev.photos
        : prev.photo_url ? [prev.photo_url] : [];
      const combined = [...existing, url];
      return {
        ...prev,
        photos: combined,
        photo_url: combined[0] || '',
      };
    });
    setManualUrl('');
  };

  const handleRemovePhoto = (indexToRemove) => {
    setForm((prev) => {
      const updated = (prev.photos || []).filter((_, i) => i !== indexToRemove);
      return {
        ...prev,
        photos: updated,
        photo_url: updated[0] || '',
      };
    });
  };

  const handleSetCoverPhoto = (index) => {
    setForm((prev) => {
      const list = [...(prev.photos || [])];
      if (index > 0 && index < list.length) {
        const [chosen] = list.splice(index, 1);
        list.unshift(chosen);
      }
      return {
        ...prev,
        photos: list,
        photo_url: list[0] || '',
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.tourist_name.trim()) {
      setError('Please enter the tourist group or guest name.');
      return;
    }
    const allPhotos = Array.isArray(form.photos) && form.photos.length > 0
      ? form.photos
      : form.photo_url ? [form.photo_url] : [];

    if (allPhotos.length === 0) {
      setError('Please upload at least one photo for this tourist group.');
      return;
    }
    if (!form.experience.trim()) {
      setError('Please write the tourist experience or travel story.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      await saveRecord('travel_stories', {
        ...form,
        tourist_name: form.tourist_name.trim(),
        location: form.location.trim() || 'Kashmir',
        photos: allPhotos,
        photo_url: allPhotos[0] || '',
        experience: form.experience.trim(),
      });
      setNotice(form.id ? 'Travel story updated & permanently saved to website!' : 'Group travel story published & permanently saved to website!');
      setForm(EMPTY_FORM);
      setTimeout(() => setNotice(''), 4000);
    } catch (err) {
      setError(err.message || 'Failed to save travel story.');
    } finally {
      setSaving(false);
    }
  };

  // Lock Screen if not authorized
  if (!isUnlocked && !adminUser) {
    return (
      <div className="min-h-[80vh] bg-[#F6F2EA] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#D8CBB8] shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#1B4332] text-white flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6 text-[#C59B43]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#1E2321]">
                Owner Security Access
              </h1>
              <p className="text-xs text-[#4A5450]">4Ever Miles · Tourist Stories Manager</p>
            </div>
          </div>

          <p className="text-xs text-[#4A5450] leading-relaxed">
            This page is restricted to the business owner to add and manage tourist group photos and experiences.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            {passcodeError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {passcodeError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                Enter Owner Security Passcode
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
                id="rememberOwner"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#D8CBB8] text-[#1B4332] focus:ring-0"
              />
              <label htmlFor="rememberOwner" className="text-xs text-[#4A5450] cursor-pointer">
                Remember access on this private device
              </label>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#1B4332] text-white font-bold text-sm hover:bg-[#122D21] transition cursor-pointer"
            >
              Unlock Stories Manager
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentPhotos = Array.isArray(form.photos) && form.photos.length > 0
    ? form.photos
    : form.photo_url ? [form.photo_url] : [];

  return (
    <div className="min-h-screen bg-[#F6F2EA] pb-16">
      <section className="bg-[#122D21] text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Owner Mode Active
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">
              Add Tourist Photos & Group Stories
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/travel-stories"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold shrink-0"
            >
              View Public Page <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C59B43] text-[#122D21] text-xs font-bold cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" /> Lock & Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 space-y-10">
        {notice && (
          <div className="bg-[#E9F0EC] border border-[#1B4332]/30 text-[#1B4332] px-5 py-3.5 rounded-2xl text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            {notice}
          </div>
        )}

        {/* Add / Edit Story Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8CBB8] shadow-sm space-y-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2321] flex items-center gap-2">
                <Camera className="w-6 h-6 text-[#1B4332]" />
                {form.id ? 'Edit Group Story & Photos' : 'Upload Tourist Group Experience'}
              </h2>
              <p className="text-xs text-[#4A5450] mt-1">
                You can select and upload multiple photos at once for this group.
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E9F0EC] text-[#1B4332] text-[11px] font-semibold border border-[#1B4332]/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4332]" />
                Permanent Storage Active: Photos are saved directly into the website and will remain visible to all visitors.
              </div>
            </div>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="text-xs font-semibold text-[#4A5450] hover:underline cursor-pointer"
              >
                Cancel Editing
              </button>
            )}
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                Tourist Group / Family Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sharma Family Group (6 Guests)"
                value={form.tourist_name}
                onChange={(e) => setForm({ ...form, tourist_name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                Kashmir Location / Circuit
              </label>
              <input
                type="text"
                placeholder="e.g. Srinagar, Gulmarg & Pahalgam"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                Trip Date
              </label>
              <input
                type="date"
                value={form.travel_date}
                onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
              />
            </div>
          </div>

          {/* MULTI-PHOTO UPLOAD SECTION */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#F6F2EA] border border-[#D8CBB8]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                  Tourist Photos for this Group (Upload Multiple at Once) *
                </label>
                <p className="text-xs text-[#4A5450]">
                  Click the button below and select 1, 3, 5 or 10+ photos from your computer or phone all at once.
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-white rounded-full border border-[#D8CBB8] text-[#1B4332] shrink-0">
                {currentPhotos.length} Photo{currentPhotos.length === 1 ? '' : 's'} Selected
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center pt-2">
              <label className="flex items-center justify-center gap-2 px-5 py-4 rounded-xl border-2 border-dashed border-[#1B4332] bg-white hover:bg-[#E9F0EC] text-[#1B4332] text-sm font-bold cursor-pointer transition">
                <Upload className="w-5 h-5 text-[#C59B43]" />
                {uploading ? (uploadProgress || 'Uploading...') : 'Select Multiple Photos from Device'}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  disabled={uploading}
                  className="hidden"
                  onChange={(e) => handleMultiplePhotosUpload(e.target.files)}
                />
              </label>

              {/* Paste URL option */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Or paste an image URL..."
                  value={manualUrl}
                  onChange={(e) => setManualUrl(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddManualUrl}
                  className="px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Add URL
                </button>
              </div>
            </div>

            {/* Thumbnails grid for current group */}
            {currentPhotos.length > 0 ? (
              <div className="mt-4 pt-4 border-t border-[#D8CBB8]">
                <div className="text-xs font-bold text-[#4A5450] mb-2 flex items-center justify-between">
                  <span>Group Photo Gallery ({currentPhotos.length}) — Click 'Cover' to set primary photo:</span>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, photos: [], photo_url: '' }))}
                    className="text-[11px] text-red-600 hover:underline cursor-pointer"
                  >
                    Clear All Photos
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {currentPhotos.map((url, idx) => (
                    <div
                      key={url + idx}
                      className={`relative rounded-xl overflow-hidden border-2 bg-black group h-28 ${
                        idx === 0 ? 'border-[#C59B43] ring-2 ring-[#C59B43]/30' : 'border-[#D8CBB8]'
                      }`}
                    >
                      <img
                        src={url}
                        alt={`Photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {/* Cover badge */}
                      {idx === 0 ? (
                        <span className="absolute top-1 left-1 bg-[#C59B43] text-[#122D21] text-[10px] font-bold px-1.5 py-0.5 rounded shadow">
                          Cover
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSetCoverPhoto(idx)}
                          className="absolute top-1 left-1 bg-black/70 hover:bg-[#C59B43] hover:text-[#122D21] text-white text-[10px] font-semibold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        >
                          Set Cover
                        </button>
                      )}

                      {/* Remove button */}
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        aria-label="Remove this photo"
                        className="absolute top-1 right-1 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full shadow cursor-pointer transition"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4 text-xs text-[#4A5450] flex items-center justify-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#C59B43]" />
                No photos added yet. Select photos above to upload.
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
              Tourist Group Experience & Review *
            </label>
            <textarea
              rows="4"
              required
              placeholder="Describe this tourist group's trip experience, memorable moments, places visited, and how their Kashmir journey was..."
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B4332] text-white font-bold text-sm hover:bg-[#122D21] transition cursor-pointer disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              {saving ? 'Saving...' : form.id ? 'Update Story' : `Publish Story (${currentPhotos.length} Photos)`}
            </button>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="px-5 py-3 rounded-xl border border-[#D8CBB8] text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Published Stories List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">
              Published Stories ({travelStories.length})
            </h2>
            <Link
              to="/travel-stories"
              className="text-xs font-bold text-[#1B4332] hover:underline"
            >
              View on Website →
            </Link>
          </div>

          {travelStories.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 border border-[#D8CBB8] text-center text-sm text-[#4A5450]">
              No tourist stories added yet. Use the form above to add your first group photos & story.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {travelStories.map((story) => {
                const photos = Array.isArray(story.photos) && story.photos.length > 0
                  ? story.photos
                  : story.photo_url ? [story.photo_url] : [];
                return (
                  <div
                    key={story.id}
                    className="bg-white rounded-2xl p-4 border border-[#D8CBB8] flex gap-4 items-start"
                  >
                    <div className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0 bg-black">
                      <img
                        src={photos[0] || story.photo_url}
                        alt={story.tourist_name}
                        className="w-full h-full object-cover"
                      />
                      {photos.length > 1 && (
                        <span className="absolute bottom-1 right-1 bg-black/75 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          {photos.length} photos
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-bold text-[#1E2321] truncate">
                        {story.tourist_name}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-xs text-[#4A5450] mt-0.5">
                        <span className="inline-flex items-center gap-1 text-[#1B4332] font-semibold">
                          <MapPin className="w-3 h-3" /> {story.location}
                        </span>
                        {story.travel_date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {story.travel_date}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4A5450] mt-2 line-clamp-2">{story.experience}</p>
                    </div>

                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setForm({
                            ...story,
                            photos: photos,
                            photo_url: photos[0] || '',
                          });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="p-2 rounded-lg bg-[#E9F0EC] text-[#1B4332] cursor-pointer"
                        aria-label="Edit story"
                        title="Edit this story & photos"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (window.confirm(`Delete story from "${story.tourist_name}"?`)) {
                            await removeRecord('travel_stories', story.id);
                          }
                        }}
                        className="p-2 rounded-lg bg-red-50 text-red-600 cursor-pointer"
                        aria-label="Delete story"
                        title="Delete story"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
