import React, { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ShieldAlert,
  Calendar,
  Compass,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { buildWhatsAppUrl } from '../config/brand';

const HOTEL_TIERS = [
  'Budget / Clean Guesthouse',
  '3-Star Deluxe Hotel + Classic Houseboat',
  '4-Star Boutique Resort + Deluxe Houseboat',
  '5-Star Luxury + Nigeen Luxury Houseboat',
  'Premium Cottages / Homestays',
];

const BUDGET_RANGES = [
  'Under ₹15,000 per person',
  '₹15,000 – ₹25,000 per person',
  '₹25,000 – ₹40,000 per person',
  '₹40,000+ Luxury Custom',
  'Flexible / Need Recommendation',
];

export default function CustomTourPage() {
  usePageMeta(
    'Customized Kashmir Tour Planner',
    'Design your tailor-made Jammu & Kashmir holiday with 4Ever Miles Tour and Travel. Choose your destinations, hotel category, dates, and travel budget.'
  );

  const { destinations, createEnquiry } = useData();
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    travel_date: '',
    adults: 2,
    children: 0,
    days: 5,
    budget: '₹15,000 – ₹25,000 per person',
    preferred_destinations: ['Srinagar', 'Gulmarg', 'Pahalgam'],
    hotel_category: '3-Star Deluxe Hotel + Classic Houseboat',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const toggleDest = (name) => {
    setForm((prev) => {
      const exists = prev.preferred_destinations.includes(name);
      return {
        ...prev,
        preferred_destinations: exists
          ? prev.preferred_destinations.filter((d) => d !== name)
          : [...prev.preferred_destinations, name],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.mobile.trim())) {
      setError('Please enter a valid mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.preferred_destinations.length === 0) {
      setError('Please select at least one Kashmir destination.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const saved = await createEnquiry({
        enquiry_type: 'custom_tour',
        title: `Custom ${form.days}-Day Kashmir Itinerary`,
        ...form,
      });
      setSubmittedRecord(saved);
    } catch (err) {
      setError(err.message || 'Unable to submit enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello 4Ever Miles! Custom Tour Request (${submittedRecord?.ref_code || 'NEW'})\nName: ${
      form.full_name
    }\nPhone: ${form.mobile}\nTravel Date: ${form.travel_date || 'Flexible'}\nDuration: ${
      form.days
    } Days\nTravellers: ${form.adults} Adults, ${form.children} Children\nBudget: ${
      form.budget
    }\nDestinations: ${form.preferred_destinations.join(', ')}\nStay Tier: ${
      form.hotel_category
    }\nNotes: ${form.message || '-'}`
  );

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative bg-[#122D21] text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/doodhpathri-meadows.jpg"
          alt="Custom Kashmir Tour Planner"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
            Tailor-Made Holidays
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Customized Kashmir Tour Planner
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            Build your own Jammu & Kashmir circuit at your pace. Select the valleys you want to
            explore, your preferred stay category, and let our Srinagar specialists craft a clear
            day-by-day proposal.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {submittedRecord ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D8CBB8] shadow-lg text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321]">
              Custom Tour Enquiry Received
            </h2>
            <p className="text-sm sm:text-base text-[#4A5450] max-w-xl mx-auto leading-relaxed">
              Reference ID: <strong className="text-[#1B4332]">{submittedRecord.ref_code}</strong>.
              Our Srinagar planning team has received your custom Kashmir itinerary request and will
              respond with availability, hotel options, and an itemized quote.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] text-[#0B2214] font-bold text-sm hover:brightness-105 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Fast-Track via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="px-6 py-3 rounded-xl border border-[#D8CBB8] text-sm font-semibold hover:bg-[#F6F2EA] cursor-pointer"
              >
                Plan Another Trip
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D8CBB8] shadow-md space-y-7"
          >
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#EDE6D8]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#1E2321]">
                  Tell Us About Your Kashmir Trip
                </h2>
                <p className="text-sm text-[#4A5450] mt-1">
                  All destinations are exclusively within Jammu & Kashmir.
                </p>
              </div>
              <Sparkles className="w-7 h-7 text-[#C59B43] shrink-0 hidden sm:block" />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
            </div>

            {/* Dates & Group */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Travel Date
                  </span>
                </label>
                <input
                  type="date"
                  value={form.travel_date}
                  onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Number of Adults
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={form.adults}
                  onChange={(e) => setForm({ ...form, adults: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Number of Children
                </label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={form.children}
                  onChange={(e) => setForm({ ...form, children: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Number of Days
                </label>
                <input
                  type="number"
                  min="2"
                  max="20"
                  value={form.days}
                  onChange={(e) => setForm({ ...form, days: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>
            </div>

            {/* Budget & Hotel Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Estimated Budget
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm bg-white"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                  Hotel Category
                </label>
                <select
                  value={form.hotel_category}
                  onChange={(e) => setForm({ ...form, hotel_category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm bg-white"
                >
                  {HOTEL_TIERS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Destinations (Kashmir only) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#1B4332]" /> Preferred Kashmir Destinations *
                </span>
              </label>
              <div className="flex flex-wrap gap-2">
                {destinations.map((dest) => {
                  const active = form.preferred_destinations.includes(dest.name);
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => toggleDest(dest.name)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        active
                          ? 'bg-[#1B4332] text-white border-[#1B4332]'
                          : 'bg-[#F6F2EA] text-[#1E2321] border-[#D8CBB8] hover:border-[#1B4332]'
                      }`}
                    >
                      {dest.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
                Additional Requirements
              </label>
              <textarea
                rows="4"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about special requests: Nigeen houseboat preference, honeymoon candlelight dinner, Gondola assistance, senior-friendly pacing, pure vegetarian/Jain meals..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#1B4332] text-white font-bold text-sm hover:bg-[#122D21] transition cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
