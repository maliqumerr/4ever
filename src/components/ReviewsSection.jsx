import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function ReviewsSection({ filterPackage = null }) {
  const { reviews, packages, createReview } = useData();
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    customer_name: '',
    customer_location: '',
    avatar_url: '',
    rating: 5,
    package_title: filterPackage || 'Kashmir Tour',
    experience: '',
    review_date: new Date().toISOString().slice(0, 10),
  });
  const [error, setError] = useState('');

  const publishedReviews = reviews.filter(
    (r) =>
      r.is_published &&
      (!filterPackage || !r.package_title || r.package_title === filterPackage)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customer_name.trim() || form.experience.trim().length < 12) {
      setError('Please enter your name and at least a brief description of your Kashmir trip.');
      return;
    }
    setError('');
    await createReview(form);
    setSubmitted(true);
    setForm({
      customer_name: '',
      customer_location: '',
      avatar_url: '',
      rating: 5,
      package_title: filterPackage || 'Kashmir Tour',
      experience: '',
      review_date: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <section className="py-16 bg-[#EDE6D8]/60 border-y border-[#D8CBB8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
              Genuine Traveller Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321] mt-2">
              Verified Guest Reviews
            </h2>
            <p className="text-sm text-[#4A5450] mt-2 max-w-2xl">
              We publish only authentic, verified reviews submitted by travellers — never
              fabricated testimonials.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowForm((v) => !v);
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#122D21] transition self-start md:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            Share Your Kashmir Experience
          </button>
        </div>

        {/* Guest Review Submission Drawer */}
        {showForm && (
          <div className="mb-10 bg-white rounded-3xl p-6 sm:p-8 border border-[#D8CBB8] shadow-sm">
            {submitted ? (
              <div className="flex items-start gap-3 text-[#1B4332]">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-base">Thank you for sharing your story!</h4>
                  <p className="text-sm text-[#4A5450] mt-1">
                    Your review has been submitted to the 4Ever Miles moderation queue and will be
                    published once verified by our Srinagar desk.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                  Submit a Verified Travel Review
                </h3>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name *"
                    value={form.customer_name}
                    onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="City / State (e.g. Mumbai)"
                    value={form.customer_location}
                    onChange={(e) => setForm({ ...form, customer_location: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <select
                    value={form.package_title}
                    onChange={(e) => setForm({ ...form, package_title: e.target.value })}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm bg-white"
                  >
                    <option value="Custom Kashmir Tour">Custom Kashmir Tour</option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5450] mb-1">
                      Rating (1–5 Stars)
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm({ ...form, rating: star })}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= form.rating
                                ? 'fill-[#C59B43] text-[#C59B43]'
                                : 'text-[#D8CBB8]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5450] mb-1">
                      Travel / Review Date
                    </label>
                    <input
                      type="date"
                      value={form.review_date}
                      onChange={(e) => setForm({ ...form, review_date: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8CBB8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A5450] mb-1">
                      Photo / Avatar URL (optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={form.avatar_url}
                      onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-[#D8CBB8] text-sm"
                    />
                  </div>
                </div>

                <textarea
                  rows="3"
                  required
                  placeholder="Describe your experience with 4Ever Miles in Kashmir..."
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#122D21] transition cursor-pointer"
                  >
                    Submit for Verification
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm font-semibold text-[#4A5450] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Published Reviews Grid or Honest Empty State */}
        {publishedReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publishedReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-3xl p-6 border border-[#D8CBB8]/70 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C59B43] text-[#C59B43]" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B4332] bg-[#E9F0EC] px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                  </div>
                  <p className="text-sm text-[#1E2321]/90 leading-relaxed">“{rev.experience}”</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#EDE6D8] flex items-center gap-3">
                  {rev.avatar_url ? (
                    <img
                      src={rev.avatar_url}
                      alt={rev.customer_name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#1B4332] text-white flex items-center justify-center font-bold text-sm">
                      {rev.customer_name?.charAt(0)?.toUpperCase() || 'G'}
                    </div>
                  )}
                  <div className="text-xs">
                    <div className="font-bold text-[#1E2321]">{rev.customer_name}</div>
                    <div className="text-[#4A5450]">
                      {rev.package_title} · {rev.review_date}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/90 rounded-3xl p-8 sm:p-10 border border-dashed border-[#C59B43]/60 text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#1E2321]">
              Ready for Genuine Guest Stories
            </h3>
            <p className="text-sm text-[#4A5450] mt-2 leading-relaxed">
              No placeholder or fabricated testimonials are shown here. Real guest reviews
              submitted above—or added and verified by the owner in the Admin Dashboard—will appear
              in this showcase with star ratings, photos, and trip dates.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
