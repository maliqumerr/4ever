import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, MessageCircle, Calendar, Users, ShieldAlert } from 'lucide-react';
import { useData } from '../context/DataContext';
import { buildWhatsAppUrl } from '../config/brand';

export default function EnquiryModal({ isOpen, onClose, context = {} }) {
  const { createEnquiry } = useData();
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    travel_date: '',
    adults: 2,
    children: 0,
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRecord(null);
      setError('');
    }
  }, [isOpen, context?.title]);

  if (!isOpen) return null;

  const validate = () => {
    if (!form.full_name.trim() || form.full_name.trim().length < 2) {
      return 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.mobile.trim())) {
      return 'Please enter a valid mobile / WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const saved = await createEnquiry({
        enquiry_type: context.type || 'package_booking',
        package_slug: context.package_slug || null,
        package_title: context.title || null,
        hotel_name: context.hotel_name || null,
        preferred_destinations: context.destinations || [],
        ...form,
      });
      setSubmittedRecord(saved);
    } catch (err) {
      setError(err.message || 'Unable to submit your request right now. Please try WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello 4Ever Miles! Enquiry Ref: ${submittedRecord?.ref_code || 'NEW'}\nItem: ${
      context.title || 'Kashmir Trip'
    }\nName: ${form.full_name}\nPhone: ${form.mobile}\nTravel Date: ${
      form.travel_date || 'Flexible'
    }\nGuests: ${form.adults} Adults, ${form.children} Children\nNotes: ${form.message || '-'}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-[#D8CBB8] overflow-hidden animate-fade-up max-h-[92vh] overflow-y-auto">
        <div className="bg-[#1B4332] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#C59B43] font-semibold">
              4Ever Miles Kashmir Desk
            </p>
            <h3 className="font-display text-2xl font-bold mt-1">
              {context.title ? `Request: ${context.title}` : 'Kashmir Trip Enquiry'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRecord ? (
            <div className="space-y-4 text-center py-4">
              <div className="w-14 h-14 rounded-full bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-display text-2xl font-bold text-[#1E2321]">
                Booking Request Received
              </h4>
              <p className="text-sm text-[#4A5450] leading-relaxed">
                Reference ID: <strong className="text-[#1B4332]">{submittedRecord.ref_code}</strong>.
                Your request has been logged for specialist review — no automated booking or charge
                has been made. Our Srinagar team will confirm availability and final pricing with
                you directly.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-[#0B2214] text-sm font-bold hover:brightness-105 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Details on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-3 rounded-xl border border-[#D8CBB8] text-sm font-semibold text-[#1E2321] hover:bg-[#F6F2EA] transition cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-3 sm:col-span-1">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> Travel Date
                    </span>
                  </label>
                  <input
                    type="date"
                    value={form.travel_date}
                    onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> Adults
                    </span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="40"
                    value={form.adults}
                    onChange={(e) => setForm({ ...form, adults: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                    Children
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={form.children}
                    onChange={(e) => setForm({ ...form, children: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A5450] mb-1">
                  Notes / Hotel Preference
                </label>
                <textarea
                  rows="3"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share preferred hotel category, arrival city, or special requests..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] focus:outline-none focus:border-[#1B4332] text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#1B4332] text-white font-semibold text-sm hover:bg-[#122D21] transition disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Submitting Request...' : 'Submit Booking Enquiry'}
              </button>
              <p className="text-[11px] text-center text-[#4A5450]">
                No instant payment required · Confirmed directly by our Srinagar travel desk.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
