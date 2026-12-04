import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  BedDouble,
  Car,
  Utensils,
  CheckCircle2,
  XCircle,
  Info,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { formatTariff, buildWhatsAppUrl } from '../config/brand';
import ReviewsSection from '../components/ReviewsSection';
import EnquiryModal from '../components/EnquiryModal';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const { packages, createEnquiry } = useData();
  const pkg = packages.find((p) => p.slug === slug);

  usePageMeta(
    pkg ? pkg.title : 'Package Not Found',
    pkg?.short_description || 'Kashmir tour package details by 4Ever Miles Tour and Travel.'
  );

  const [activePhoto, setActivePhoto] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  // Inline sidebar enquiry state
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    email: '',
    travel_date: '',
    adults: 2,
    children: 0,
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (!pkg) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-[#1E2321]">Package Not Found</h1>
        <p className="text-sm text-[#4A5450] mt-2">
          The requested Kashmir package could not be located.
        </p>
        <Link
          to="/packages"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Browse All Kashmir Packages
        </Link>
      </div>
    );
  }

  const gallery = pkg.gallery?.length ? pkg.gallery : [pkg.image_url];
  const tariff = formatTariff(pkg.starting_price, pkg.is_sample_price);

  const handleInlineSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name.trim() || !/^[+\d\s()-]{8,18}$/.test(form.mobile.trim()) || !form.email.includes('@')) {
      setFormError('Please provide your valid name, phone number, and email address.');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      const saved = await createEnquiry({
        enquiry_type: 'package_booking',
        package_slug: pkg.slug,
        package_title: pkg.title,
        destinations: pkg.destinations_covered,
        ...form,
      });
      setSubmittedRef(saved.ref_code);
    } catch (err) {
      setFormError(err.message || 'Could not submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello 4Ever Miles! I am interested in "${pkg.title}" (${pkg.nights}N/${pkg.days}D). Please share exact availability & quote.`
  );

  return (
    <div className="bg-[#F6F2EA] min-h-screen">
      {/* Header Breadcrumb */}
      <div className="bg-[#122D21] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C59B43] hover:text-white transition mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Kashmir Packages
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#C59B43] mb-3">
                {pkg.category} · {pkg.nights} Nights / {pkg.days} Days
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold">{pkg.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#EDE6D8]/90">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#C59B43]" />
                  {(pkg.destinations_covered || []).join(' → ')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-6 py-3 rounded-xl bg-[#C59B43] text-[#122D21] font-bold text-sm hover:bg-[#d6ab52] transition cursor-pointer"
              >
                Book Now
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-[#0B2214] font-bold text-sm hover:brightness-105 transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Gallery + Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image Gallery */}
          <div className="bg-white rounded-3xl p-4 border border-[#D8CBB8] shadow-sm">
            <div className="h-72 sm:h-96 rounded-2xl overflow-hidden bg-[#EDE6D8]">
              <img
                src={gallery[activePhoto] || pkg.image_url}
                alt={pkg.title}
                className="w-full h-full object-cover"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActivePhoto(i)}
                    className={`h-20 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                      i === activePhoto ? 'border-[#1B4332]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Overview & Highlights */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8CBB8] shadow-sm">
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">Package Overview</h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A5450] leading-relaxed">{pkg.overview}</p>

            {pkg.highlights?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332] mb-3 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Key Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pkg.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2 text-sm text-[#1E2321] bg-[#F6F2EA] p-3 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Day-wise Itinerary */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D8CBB8] shadow-sm">
            <h2 className="font-display text-3xl font-bold text-[#1E2321] mb-6">
              Day-Wise Itinerary
            </h2>
            <div className="space-y-5">
              {(pkg.itinerary || []).map((step) => (
                <div
                  key={step.day}
                  className="relative pl-6 border-l-2 border-[#1B4332]/30 pb-2 last:pb-0"
                >
                  <span className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-[#1B4332] border-4 border-[#E9F0EC]" />
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                    Day {step.day}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1E2321] mt-0.5">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5450] leading-relaxed">{step.details}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Accommodation, Transport & Meals */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8]">
              <BedDouble className="w-6 h-6 text-[#1B4332] mb-3" />
              <h3 className="font-display text-xl font-bold text-[#1E2321]">Accommodation</h3>
              <p className="text-sm text-[#4A5450] mt-2 leading-relaxed">{pkg.hotel_details}</p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8]">
              <Car className="w-6 h-6 text-[#1B4332] mb-3" />
              <h3 className="font-display text-xl font-bold text-[#1E2321]">Transportation</h3>
              <p className="text-sm text-[#4A5450] mt-2 leading-relaxed">{pkg.transport_details}</p>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8]">
              <Utensils className="w-6 h-6 text-[#1B4332] mb-3" />
              <h3 className="font-display text-xl font-bold text-[#1E2321]">Meals</h3>
              <p className="text-sm text-[#4A5450] mt-2 leading-relaxed">{pkg.meals_info}</p>
            </div>
          </section>

          {/* Inclusions & Exclusions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8]">
              <h3 className="font-display text-2xl font-bold text-[#1B4332] mb-4">
                Package Inclusions
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1E2321]">
                {(pkg.inclusions || []).map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8]">
              <h3 className="font-display text-2xl font-bold text-[#1E2321] mb-4">
                Package Exclusions
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4A5450]">
                {(pkg.exclusions || []).map((exc) => (
                  <li key={exc} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Important Information */}
          {pkg.important_info?.length > 0 && (
            <section className="bg-[#EDE6D8] rounded-3xl p-6 border border-[#D8CBB8]">
              <h3 className="font-display text-2xl font-bold text-[#1E2321] mb-3 flex items-center gap-2">
                <Info className="w-5 h-5 text-[#1B4332]" />
                Important Kashmir Travel Notes
              </h3>
              <ul className="space-y-2 text-sm text-[#4A5450] list-disc pl-5">
                {pkg.important_info.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right Sticky Column: Price & Enquiry Form */}
        <aside className="space-y-6">
          <div className="sticky top-28 bg-white rounded-3xl p-6 border border-[#D8CBB8] shadow-lg space-y-5">
            <div className="pb-4 border-b border-[#EDE6D8]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#4A5450]">
                Tariff Overview
              </div>
              <div className="text-3xl font-bold text-[#1B4332] mt-1">{tariff.main}</div>
              <div className="text-xs text-[#4A5450] mt-1">{tariff.sub}</div>
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#1E2321]">
                <Calendar className="w-4 h-4 text-[#1B4332]" />
                Duration: {pkg.nights} Nights / {pkg.days} Days
              </div>
            </div>

            {submittedRef ? (
              <div className="bg-[#E9F0EC] p-5 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#1B4332] mx-auto" />
                <h4 className="font-bold text-[#1B4332]">Enquiry Request Logged</h4>
                <p className="text-xs text-[#4A5450]">
                  Ref: <strong>{submittedRef}</strong>. Our Srinagar desk will confirm exact
                  availability & final quote shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInlineSubmit} className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                  Enquire About This Tour
                </h3>
                {formError && <p className="text-xs text-red-600">{formError}</p>}
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile / WhatsApp Number *"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="date"
                    value={form.travel_date}
                    onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                  <input
                    type="number"
                    min="1"
                    placeholder="Adults"
                    value={form.adults}
                    onChange={(e) => setForm({ ...form, adults: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#D8CBB8] text-sm"
                  />
                </div>
                <textarea
                  rows="2"
                  placeholder="Hotel category or customization notes..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#D8CBB8] text-sm"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-[#1B4332] text-white text-sm font-bold hover:bg-[#122D21] transition cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Request Custom Quote'}
                </button>
              </form>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366] text-[#0B2214] text-sm font-bold hover:brightness-105 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Instant WhatsApp Enquiry
            </a>
          </div>
        </aside>
      </div>

      {/* Customer Reviews for Package */}
      <ReviewsSection filterPackage={pkg.title} />

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={{
          type: 'package_booking',
          package_slug: pkg.slug,
          title: pkg.title,
          destinations: pkg.destinations_covered,
        }}
      />
    </div>
  );
}
