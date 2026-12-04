import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  Users,
  Briefcase,
  ShieldCheck,
  Snowflake,
  Phone,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Sparkles,
  Compass,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { usePageMeta, useData } from '../context/DataContext';
import {
  TRANSPORT_FLEET,
  POPULAR_ROUTES,
  TRANSPORT_BENEFITS,
} from '../data/transportData';

export default function TransportPage() {
  usePageMeta(
    'Available Transport & Cabs | 4Ever Miles Tour and Travel',
    'Explore our verified private transport fleet in Kashmir: Toyota Innova Crysta, Force Urbania, 4x4 Fortuner, Scorpio, and Swift Dzire with experienced local Kashmiri drivers.'
  );

  const { createEnquiry } = useData();

  // Category filter for the fleet
  const [activeCategory, setActiveCategory] = useState('all');

  // Lightbox state for viewing any of the 13 vehicle photos
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // All 13 images flat list for the global gallery and lightbox
  const allPhotos = TRANSPORT_FLEET.flatMap((fleet) =>
    fleet.gallery.map((img) => ({
      ...img,
      vehicleName: fleet.name,
      categoryName: fleet.categoryName,
    }))
  );

  // Filtered vehicles based on category tab
  const displayedFleet =
    activeCategory === 'all'
      ? TRANSPORT_FLEET
      : TRANSPORT_FLEET.filter((f) => f.category === activeCategory);

  // Filtered photos for the photo grid
  const displayedPhotos =
    activeCategory === 'all'
      ? allPhotos
      : allPhotos.filter((p) => {
          const fleet = TRANSPORT_FLEET.find((f) => f.category === activeCategory);
          return fleet?.gallery.some((g) => g.url === p.url);
        });

  // Cab Booking Form State
  const [form, setForm] = useState({
    full_name: '',
    mobile: '',
    travel_date: '',
    vehicle: 'Toyota Innova Crysta',
    passengers: '4',
    route: 'Full Kashmir 5-7 Days Circuit',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name || !form.mobile) return;
    setSubmitting(true);

    try {
      await createEnquiry({
        enquiry_type: 'transport_booking',
        full_name: form.full_name,
        mobile: form.mobile,
        email: 'cab-enquiry@4evermiles.com',
        travel_date: form.travel_date,
        adults: Number(form.passengers) || 2,
        hotel_name: `Cab: ${form.vehicle}`,
        message: `Transport Route: ${form.route}. Message: ${form.message}`,
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppBooking = (vehicleName = 'Kashmir Cab') => {
    const text = `Hello 4Ever Miles! I would like to enquire about booking transport in Kashmir.\n\n*Vehicle Choice:* ${vehicleName}\n*My Name:* ${form.full_name || 'Guest'}\n*Travel Date:* ${form.travel_date || 'Upcoming'}\n*Route:* ${form.route || 'Sightseeing Tour'}\n\nPlease share the available rates and confirmation.`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  const openLightbox = (photoUrl) => {
    const idx = allPhotos.findIndex((p) => p.url === photoUrl);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const nextLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % allPhotos.length);
    }
  };

  const prevLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + allPhotos.length) % allPhotos.length);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1E2321]">
      {/* Hero Section */}
      <section className="relative bg-[#122D21] text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <img
            src="/images/transport/crysta-mountain.jpg"
            alt="Kashmir Transport Fleet"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#122D21] via-[#122D21]/95 to-[#122D21]/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#25D366]/20 text-[#25D366] text-xs font-bold uppercase tracking-wider border border-[#25D366]/40">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" /> Available for Booking
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#C59B43] text-xs font-bold uppercase tracking-wider border border-white/20">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Commercial J&K Plates
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Available Transport & Cabs in Kashmir
            </h1>
            <p className="text-base sm:text-lg text-[#EDE6D8]/85 leading-relaxed">
              Book our verified private fleet of Toyota Innova Crystas, Force Urbanias, 4x4 Fortuners, and sedans.
              All vehicles are <strong>available daily</strong> across Srinagar, Tangmarg, Gulmarg, Pahalgam, and Sonamarg with courteous, experienced local Kashmiri chauffeurs.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => handleWhatsAppBooking('Innova Crysta / Urbania')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-lg shadow-[#25D366]/25 transition cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Book Cab on WhatsApp
              </button>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition"
              >
                <Phone className="w-4 h-4 text-[#C59B43]" />
                Call {BRAND.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Quick Value Points */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/15">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-[#C59B43]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#EDE6D8]/70">Commercial Fleet</p>
                <p className="text-sm font-bold text-white">Yellow J&K Plates</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-[#C59B43]">
                <Snowflake className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#EDE6D8]/70">Winter Ready</p>
                <p className="text-sm font-bold text-white">Snow Chains & Heaters</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-[#C59B43]">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#EDE6D8]/70">Local Chauffeurs</p>
                <p className="text-sm font-bold text-white">Experienced & Polite</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-[#C59B43]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#EDE6D8]/70">Base Location</p>
                <p className="text-sm font-bold text-white">Tangmarg & Srinagar</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Category Filters */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                Our Fleet Lineup
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321] mt-1">
                Available Transport Vehicles
              </h2>
            </div>
            <p className="text-sm text-[#4A5450] max-w-md">
              Every vehicle in our fleet is well-maintained, thoroughly sanitized, and operated by professional drivers who know every bend of Kashmir.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-b border-[#D8CBB8] pb-4">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-white text-[#4A5450] hover:bg-[#E9F0EC] border border-[#D8CBB8]'
              }`}
            >
              All Vehicles ({allPhotos.length} Photos)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('innova-crysta')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'innova-crysta'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-white text-[#4A5450] hover:bg-[#E9F0EC] border border-[#D8CBB8]'
              }`}
            >
              Toyota Innova Crysta (4 Photos)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('urbania-tempo')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'urbania-tempo'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-white text-[#4A5450] hover:bg-[#E9F0EC] border border-[#D8CBB8]'
              }`}
            >
              Force Urbania & Tempo (3 Photos)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('suv-4x4')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'suv-4x4'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-white text-[#4A5450] hover:bg-[#E9F0EC] border border-[#D8CBB8]'
              }`}
            >
              Luxury 4x4 SUVs (3 Photos)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('sedan')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeCategory === 'sedan'
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-white text-[#4A5450] hover:bg-[#E9F0EC] border border-[#D8CBB8]'
              }`}
            >
              Sedans (Swift Dzire) (1 Photo)
            </button>
          </div>
        </div>

        {/* Detailed Vehicle Cards */}
        <div className="space-y-12">
          {displayedFleet.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-3xl border border-[#D8CBB8] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              {/* Left Column: Big Cover Photo & Gallery Thumbnails (5 cols) */}
              <div className="lg:col-span-5 bg-[#122D21] p-4 sm:p-6 flex flex-col justify-between">
                <div className="relative group cursor-pointer overflow-hidden rounded-2xl">
                  <img
                    src={vehicle.coverImage}
                    alt={vehicle.name}
                    onClick={() => openLightbox(vehicle.coverImage)}
                    className="w-full h-auto block rounded-2xl group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                    <span className="text-xs text-white font-semibold flex items-center gap-1.5 bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-sm">
                      <Maximize2 className="w-3.5 h-3.5 text-[#C59B43]" /> Click to view high-res photo
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 bg-[#1B4332]/90 text-[#EDE6D8] text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    {vehicle.gallery.length} Photos in Fleet
                  </span>
                </div>

                {/* Thumbnails row */}
                <div className="mt-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#C59B43] font-bold mb-2">
                    Fleet Photos ({vehicle.name}):
                  </p>
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                    {vehicle.gallery.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => openLightbox(img.url)}
                        className="relative aspect-square rounded-xl overflow-hidden border-2 border-white/20 hover:border-[#C59B43] transition cursor-pointer group"
                      >
                        <img
                          src={img.url}
                          alt={img.caption}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Specifications, Features & Booking CTA (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-[#E9F0EC] text-[#1B4332] text-xs font-bold border border-[#1B4332]/20">
                      {vehicle.categoryName}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#C59B43]/15 text-[#8A671C] text-xs font-bold">
                      {vehicle.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2321]">
                    {vehicle.name}
                  </h3>

                  <p className="text-sm text-[#4A5450] leading-relaxed mt-2">
                    {vehicle.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-5 py-4 border-y border-[#D8CBB8]/60">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center shrink-0">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-[#4A5450]">Capacity</p>
                        <p className="text-xs font-bold text-[#1E2321]">{vehicle.seating}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center shrink-0">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-[#4A5450]">Luggage</p>
                        <p className="text-xs font-bold text-[#1E2321]">{vehicle.luggage}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                      <div className="w-8 h-8 rounded-lg bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center shrink-0">
                        <Snowflake className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-[#4A5450]">Climate</p>
                        <p className="text-xs font-bold text-[#1E2321]">AC + Mountain Heater</p>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Features Checklist */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                      Key Features & Inclusions:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A5450]">
                      {vehicle.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ideal For */}
                  <div className="mt-4 p-3.5 rounded-2xl bg-[#F6F2EA] border border-[#D8CBB8]/70 text-xs">
                    <span className="font-bold text-[#1B4332]">Best Suited For: </span>
                    <span className="text-[#4A5450]">{vehicle.idealFor}</span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#D8CBB8]/60">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(vehicle.name)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Book {vehicle.categoryName}
                  </button>
                  <a
                    href={BRAND.phoneHref}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white font-bold text-xs sm:text-sm transition cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[#C59B43]" />
                    Call for Tariff
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, vehicle: vehicle.name }));
                      const el = document.getElementById('cab-enquiry-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto text-xs font-bold text-[#1B4332] hover:underline cursor-pointer py-1"
                  >
                    Fill Online Enquiry &darr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Organized All-Photos Gallery Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D8CBB8] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332] flex items-center gap-1.5">
                <Car className="w-4 h-4" /> Real Fleet Gallery
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2321] mt-1">
                Visual Inspection of Our Vehicles in Kashmir
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5450] mt-1">
                Click on any vehicle photograph to inspect in high resolution.
              </p>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#E9F0EC] text-[#1B4332] text-xs font-bold border border-[#1B4332]/20 self-start sm:self-auto">
              {displayedPhotos.length} Photos Shown
            </span>
          </div>

          {/* Masonry / Grid for Photos */}
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {displayedPhotos.map((photo, i) => (
              <div
                key={i}
                onClick={() => openLightbox(photo.url)}
                className="group relative break-inside-avoid rounded-2xl overflow-hidden border border-[#D8CBB8] cursor-pointer shadow-sm hover:shadow-md transition"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-auto block group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition p-4 flex flex-col justify-between">
                  <div className="self-end">
                    <span className="p-2 rounded-full bg-black/50 text-white backdrop-blur-sm inline-flex items-center justify-center group-hover:bg-[#C59B43] group-hover:text-[#122D21] transition">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C59B43] bg-black/60 px-2.5 py-0.5 rounded-full inline-block mb-1">
                      {photo.tag || photo.categoryName}
                    </span>
                    <p className="text-xs text-white font-medium line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Kashmir Routes & Travel Durations */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              Kashmir Travel Circuits
            </span>
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">
              Popular Routes & Transfer Durations
            </h2>
            <p className="text-xs sm:text-sm text-[#4A5450]">
              Our chauffeurs are familiar with the safest scenic routes, scenic viewpoints, and local tea stops.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAR_ROUTES.map((route, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#D8CBB8] shadow-sm flex flex-col justify-between space-y-4 hover:border-[#1B4332] transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#1B4332] font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5" /> Route {idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E9F0EC]">
                      <Clock className="w-3 h-3" /> {route.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1E2321] leading-snug">
                    {route.route}
                  </h3>
                  <p className="text-xs text-[#4A5450] leading-relaxed">
                    {route.highlights}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D8CBB8]/60 space-y-3">
                  <p className="text-[11px] text-[#4A5450]">
                    <span className="font-semibold text-[#1E2321]">Recommended: </span>
                    {route.recommendedVehicle}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(route.route)}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#E9F0EC] hover:bg-[#1B4332] hover:text-white text-[#1B4332] text-xs font-bold transition cursor-pointer"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" /> Enquire This Route
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Book Transport With Us */}
        <section className="bg-[#122D21] text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C59B43]">
              Safety & Reliability
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Why Book Your Kashmir Cab with 4Ever Miles?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRANSPORT_BENEFITS.map((b, i) => (
              <div
                key={i}
                className="bg-white/5 rounded-2xl p-5 border border-white/10 space-y-2 hover:bg-white/10 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-[#C59B43] text-[#122D21] font-bold flex items-center justify-center text-sm">
                  0{i + 1}
                </div>
                <h3 className="font-display text-base font-bold text-white">{b.title}</h3>
                <p className="text-xs text-[#EDE6D8]/80 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Booking & Instant Cab Enquiry Form */}
        <section
          id="cab-enquiry-section"
          className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D8CBB8] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              Instant Transport Quotation
            </span>
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">
              Book Your Cab or Request a Route Tariff
            </h2>
            <p className="text-sm text-[#4A5450] leading-relaxed">
              Tell us your travel dates, passenger group size, and desired Kashmir destinations. We provide transparent, all-inclusive tariffs with zero hidden charges.
            </p>

            <div className="space-y-3 pt-4 text-xs text-[#4A5450]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />
                <span>Dedicated on-time airport pickup with luggage handling</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />
                <span>Complimentary snow chains for Gulmarg during winter</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1B4332]" />
                <span>All toll taxes, state road taxes & parking fees included</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D8CBB8]/60 space-y-2">
              <p className="text-xs font-bold text-[#1E2321]">Direct Support Desk:</p>
              <p className="text-xs text-[#4A5450]">
                📍 {BRAND.address}
              </p>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4332] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C59B43]" /> {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F6F2EA] rounded-2xl p-6 sm:p-8 border border-[#D8CBB8]">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#1B4332] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#C59B43]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                  Transport Enquiry Received!
                </h3>
                <p className="text-xs text-[#4A5450] max-w-sm mx-auto">
                  Thank you! Our Kashmir operations desk will contact you at <strong>{form.mobile}</strong> shortly with vehicle availability and exact quote.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(form.vehicle)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> Message Us on WhatsApp for Instant Confirmation
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2321] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2321] mb-1">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2321] mb-1">
                      Travel / Pickup Date
                    </label>
                    <input
                      type="date"
                      value={form.travel_date}
                      onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2321] mb-1">
                      Vehicle Preference
                    </label>
                    <select
                      value={form.vehicle}
                      onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                    >
                      <option value="Toyota Innova Crysta">Toyota Innova Crysta (6-7 Seats)</option>
                      <option value="Force Urbania Luxury Van">Force Urbania (12-17 Seats)</option>
                      <option value="Force Tempo Traveller">Force Tempo Traveller</option>
                      <option value="Toyota Fortuner 4x4">Toyota Fortuner 4x4 Luxury</option>
                      <option value="Mahindra Scorpio Classic">Mahindra Scorpio Classic</option>
                      <option value="Maruti Swift Dzire">Maruti Swift Dzire (Sedan)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E2321] mb-1">
                      Number of Passengers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={form.passengers}
                      onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E2321] mb-1">
                    Route / Tour Plan
                  </label>
                  <select
                    value={form.route}
                    onChange={(e) => setForm({ ...form, route: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                  >
                    <option value="Full Kashmir 5-7 Days Circuit">Complete Kashmir Tour (5 to 7 Days Dedicated Cab)</option>
                    <option value="Srinagar Airport Pickup / Drop">Srinagar Airport Transfer (Meet & Greet)</option>
                    <option value="Srinagar to Gulmarg Day Trip">Srinagar ⇄ Gulmarg Day Trip</option>
                    <option value="Srinagar to Pahalgam Valley">Srinagar ⇄ Pahalgam Valley</option>
                    <option value="Srinagar to Sonamarg Glacier">Srinagar ⇄ Sonamarg Glacier</option>
                    <option value="Srinagar Local Mughal Gardens">Srinagar City & Mughal Gardens Sightseeing</option>
                    <option value="Gurez Valley Off-Beat Circuit">Off-Beat Gurez Valley 3-Day Expedition</option>
                    <option value="Custom Itinerary">Custom Multi-Day Tour Plan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E2321] mb-1">
                    Additional Requirements (Optional)
                  </label>
                  <textarea
                    rows="3"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="e.g. Need baby seat, extra luggage carrier, snow chain request for Gulmarg, hotel stay dates..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:flex-1 py-3 rounded-xl bg-[#1B4332] hover:bg-[#122D21] text-white font-bold text-sm transition cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? 'Submitting...' : 'Request Cab Tariff Quote'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppBooking(form.vehicle)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm transition cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> Book on WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>

      {/* Full-Screen Photo Lightbox Modal */}
      {lightboxIndex !== null && allPhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-white max-w-6xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-xs uppercase tracking-wider text-[#C59B43] font-bold">
                {allPhotos[lightboxIndex].categoryName}
              </span>
              <p className="text-sm font-semibold text-white">
                Photo {lightboxIndex + 1} of {allPhotos.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Photo View */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prevLightbox}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/60 hover:bg-[#1B4332] text-white backdrop-blur-sm transition cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={allPhotos[lightboxIndex].url}
              alt={allPhotos[lightboxIndex].caption}
              className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl"
            />

            <button
              type="button"
              onClick={nextLightbox}
              aria-label="Next photo"
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/60 hover:bg-[#1B4332] text-white backdrop-blur-sm transition cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption & Thumbnail Strip */}
          <div
            className="max-w-4xl mx-auto w-full text-center space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-white/90 font-medium">
              {allPhotos[lightboxIndex].caption}
            </p>

            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
              {allPhotos.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className={`w-12 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition cursor-pointer ${
                    i === lightboxIndex
                      ? 'border-[#C59B43] scale-105'
                      : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
