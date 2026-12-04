import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/SocialIcons';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { useData, usePageMeta } from '../context/DataContext';

export default function ContactPage() {
  usePageMeta(
    'Contact & Support — Srinagar',
    'Contact 4Ever Miles Tour and Travel in Srinagar, Jammu & Kashmir. Phone, WhatsApp, email, office hours, Google Maps location & trip enquiry form.'
  );

  const { createEnquiry } = useData();
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sentRef, setSentRef] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name.trim() || !/^[+\d\s()-]{8,18}$/.test(form.mobile.trim()) || !form.email.includes('@')) {
      setError('Please enter your valid name, phone number, and email address.');
      return;
    }
    if (form.message.trim().length < 5) {
      setError('Please include a brief message or question.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const saved = await createEnquiry({
        enquiry_type: 'contact',
        title: 'General Contact Enquiry',
        ...form,
      });
      setSentRef(saved.ref_code);
      setForm({ full_name: '', mobile: '', email: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hello 4Ever Miles Tour and Travel! I have a question about Kashmir travel.'
  );

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="bg-[#122D21] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
            Srinagar Ground Desk
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Contact & Customer Support
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            Reach our Srinagar team directly for Kashmir itineraries, houseboat bookings, Gondola
            planning, or on-tour support.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left: Office Details + Map */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-7 border border-[#D8CBB8] shadow-sm space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">
              {BRAND.fullName}
            </h2>

            <div className="space-y-4 text-sm text-[#1E2321]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Company Address</div>
                  <div className="text-[#4A5450]">{BRAND.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Phone & WhatsApp</div>
                  <a href={BRAND.phoneHref} className="text-[#1B4332] font-semibold hover:underline">
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Email Address</div>
                  <a href={`mailto:${BRAND.email}`} className="text-[#1B4332] font-semibold hover:underline">
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Business Working Hours</div>
                  <div className="text-[#4A5450]">{BRAND.workingHours}</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EDE6D8] flex flex-wrap items-center justify-between gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-[#0B2214] font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Support
              </a>
              <div className="flex items-center gap-2.5">
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-2.5 rounded-xl bg-[#F6F2EA] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-2.5 rounded-xl bg-[#F6F2EA] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.social.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="p-2.5 rounded-xl bg-[#F6F2EA] text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed for Gulmarg Road, Chandiloora Tangmarg */}
          <div className="bg-white rounded-3xl overflow-hidden border border-[#D8CBB8] shadow-sm h-72">
            <iframe
              title="4Ever Miles Tangmarg Location"
              src="https://www.google.com/maps?q=Gulmarg+Road+Chandiloora+Tangmarg+Jammu+and+Kashmir&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#D8CBB8] shadow-sm h-fit">
          <h2 className="font-display text-3xl font-bold text-[#1E2321]">Send Us a Message</h2>
          <p className="text-sm text-[#4A5450] mt-1">
            Questions about weather, winter 4×4 cabs, Dal Lake stays, or group trips? Write to us.
          </p>

          {sentRef ? (
            <div className="mt-6 bg-[#E9F0EC] rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#1B4332] mx-auto" />
              <h3 className="font-display text-2xl font-bold text-[#1E2321]">Message Received</h3>
              <p className="text-sm text-[#4A5450]">
                Reference: <strong className="text-[#1B4332]">{sentRef}</strong>. Our Srinagar
                desk will reply promptly.
              </p>
              <button
                type="button"
                onClick={() => setSentRef(null)}
                className="px-4 py-2 rounded-xl bg-[#1B4332] text-white text-xs font-semibold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                    Phone / WhatsApp *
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
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                    Email *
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

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1">
                  Your Message *
                </label>
                <textarea
                  rows="5"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can our Kashmir travel team assist you?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#1B4332] text-white font-bold text-sm hover:bg-[#122D21] transition cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
