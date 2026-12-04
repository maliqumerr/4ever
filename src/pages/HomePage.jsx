import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Compass,
  MessageCircle,
  ShieldCheck,
  Mountain,
  HeartHandshake,
  Car,
  Sparkles,
  ArrowRight,
  MapPin,
  Calendar,
  Camera,
  Phone,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import PackageCard from '../components/PackageCard';
import EnquiryModal from '../components/EnquiryModal';
import ReviewsSection from '../components/ReviewsSection';

const HERO_SLIDES = [
  {
    src: '/images/hero-dal-lake.jpg',
    place: 'Dal Lake, Srinagar',
    caption: 'Golden-hour Shikara reflections & heritage walnut houseboats',
  },
  {
    src: '/images/gulmarg-gondola.jpg',
    place: 'Gulmarg & Apharwat',
    caption: 'Snow-laden pine canopies & high-altitude Gondola ascents',
  },
  {
    src: '/images/pahalgam-valley.jpg',
    place: 'Pahalgam & Lidder Valley',
    caption: 'Crystal glacial streams & emerald deodar meadows',
  },
];

const WHY_CHOOSE = [
  {
    icon: MapPin,
    title: '100% Kashmir Specialists',
    desc: 'Based in Srinagar, we curate exclusively Jammu & Kashmir journeys — no generic multi-state call centres.',
  },
  {
    icon: ShieldCheck,
    title: 'Vetted Stays & Houseboats',
    desc: 'Every hotel, cottage, resort, and Dal/Nigeen Lake houseboat is personally inspected for warmth and hygiene.',
  },
  {
    icon: Car,
    title: 'Local Mountain Fleet',
    desc: 'Experienced Kashmiri drivers comfortable with Gulmarg snow-chain logistics, Razdan Pass, and valley terrain.',
  },
  {
    icon: HeartHandshake,
    title: 'Transparent Tariffs',
    desc: 'Clear itemized inclusions and exclusions — Gondola, union cabs, and meal plans explained upfront.',
  },
];

const GALLERY_IMAGES = [
  { src: '/images/hero-dal-lake.jpg', label: 'Dal Lake Sunrise' },
  { src: '/images/gulmarg-gondola.jpg', label: 'Gulmarg Gondola' },
  { src: '/images/pahalgam-valley.jpg', label: 'Pahalgam Lidder River' },
  { src: '/images/sonamarg-glacier.jpg', label: 'Sonamarg Glacier' },
  { src: '/images/houseboat-luxury.jpg', label: 'Heritage Houseboat' },
  { src: '/images/doodhpathri-meadows.jpg', label: 'Doodhpathri Pastures' },
  { src: '/images/gurez-valley.jpg', label: 'Habba Khatoon, Gurez' },
  { src: '/images/aharbal-waterfall.jpg', label: 'Aharbal Waterfall' },
];

export default function HomePage() {
  usePageMeta(
    'Explore the Paradise on Earth',
    '4Ever Miles Tour and Travel — Srinagar-based Kashmir travel experts offering curated Kashmir tour packages, Dal Lake houseboats, Gulmarg, Pahalgam & Sonamarg holidays.'
  );

  const navigate = useNavigate();
  const { packages, destinations, activities, travelStories } = useData();

  const [slideIdx, setSlideIdx] = useState(0);
  const [modalPkg, setModalPkg] = useState(null);

  // Quick search bar state (Twin Brothers Holidays style)
  const [filterDest, setFilterDest] = useState('');
  const [filterDuration, setFilterDuration] = useState('');
  const [filterStyle, setFilterStyle] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (filterDest) params.set('destination', filterDest);
    if (filterDuration) params.set('nights', filterDuration);
    if (filterStyle) params.set('category', filterStyle);
    navigate(`/packages?${params.toString()}`);
  };

  const featuredPackages = packages.filter((p) => p.is_active !== false).slice(0, 6);
  const topDestinations = destinations.slice(0, 6);
  const topExperiences = activities.slice(0, 6);
  const latestStories = travelStories.slice(0, 3);

  const whatsappHero = buildWhatsAppUrl(
    'Hello 4Ever Miles Tour and Travel! I would like to book / plan a Kashmir holiday.'
  );

  return (
    <div>
      {/* 1. FULL-SCREEN KASHMIR HERO */}
      <section className="relative min-h-[84vh] flex items-center overflow-hidden bg-[#122D21]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.place}
              className="w-full h-full object-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E2219]/90 via-[#122D21]/65 to-black/35" />
          </div>
        ))}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[#F6F2EA] text-xs font-semibold uppercase tracking-[0.18em] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B43]" />
              4Ever Miles Tour & Travel · Srinagar, J&K
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight">
              Explore the Paradise on Earth
            </h1>

            <p className="mt-5 text-base sm:text-xl text-[#EDE6D8]/95 leading-relaxed max-w-2xl">
              Experience the unforgettable beauty of Kashmir with our customized travel packages —
              from misty Dal Lake Shikaras to Gulmarg snowfields and Pahalgam pine valleys.
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C59B43] text-[#122D21] font-bold text-sm sm:text-base hover:bg-[#d6ab52] transition shadow-lg"
              >
                <Search className="w-4 h-4" />
                Search Tour Packages
              </Link>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 font-semibold text-sm sm:text-base transition"
              >
                <Compass className="w-4 h-4 text-[#C59B43]" />
                Explore Kashmir
              </Link>
              <a
                href={whatsappHero}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-[#0B2214] font-bold text-sm sm:text-base hover:brightness-105 transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Booking
              </a>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#1B4332] font-bold text-sm sm:text-base hover:bg-[#F6F2EA] transition shadow-lg"
              >
                <Phone className="w-4 h-4 text-[#C59B43]" />
                Call {BRAND.phoneDisplay}
              </a>
            </div>

            {/* Slide Switcher Indicators */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.place}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                    idx === slideIdx
                      ? 'bg-white text-[#122D21] border-white'
                      : 'bg-black/30 text-white/80 border-white/25 hover:bg-black/50'
                  }`}
                >
                  {s.place}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK FILTER BAR (Twin Brothers Holidays inspired) */}
      <section className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 -mt-10">
        <form
          onSubmit={handleQuickSearch}
          className="bg-white rounded-3xl shadow-xl border border-[#D8CBB8] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
              Kashmir Destination
            </label>
            <select
              value={filterDest}
              onChange={(e) => setFilterDest(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#F6F2EA]/50 text-sm font-medium focus:outline-none focus:border-[#1B4332]"
            >
              <option value="">All Kashmir Valleys</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
              Trip Duration
            </label>
            <select
              value={filterDuration}
              onChange={(e) => setFilterDuration(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#F6F2EA]/50 text-sm font-medium focus:outline-none focus:border-[#1B4332]"
            >
              <option value="">Any Duration</option>
              <option value="3">3 Nights / 4 Days</option>
              <option value="4">4 Nights / 5 Days</option>
              <option value="5">5 Nights / 6 Days</option>
              <option value="6">6 Nights / 7 Days</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5450] mb-1.5">
              Travel Style
            </label>
            <select
              value={filterStyle}
              onChange={(e) => setFilterStyle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#F6F2EA]/50 text-sm font-medium focus:outline-none focus:border-[#1B4332]"
            >
              <option value="">All Holiday Styles</option>
              <option value="Honeymoon">Honeymoon</option>
              <option value="Family">Family Holiday</option>
              <option value="Adventure">Adventure</option>
              <option value="Winter Special">Winter Special</option>
              <option value="Summer Special">Summer Special</option>
              <option value="Luxury">Luxury</option>
              <option value="Budget Friendly">Budget Friendly</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-5 rounded-xl bg-[#1B4332] text-white font-semibold text-sm hover:bg-[#122D21] transition flex items-center justify-center gap-2 cursor-pointer h-[42px]"
          >
            <Search className="w-4 h-4" />
            Find Kashmir Packages
          </button>
        </form>
      </section>

      {/* 2. POPULAR KASHMIR PACKAGES */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
              Handcrafted Itineraries
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
              Popular Kashmir Packages
            </h2>
            <p className="text-sm sm:text-base text-[#4A5450] mt-2 max-w-2xl">
              Thoughtfully paced itineraries spanning Dal Lake houseboats, Gulmarg Gondola, Pahalgam
              riversides, and Sonamarg glaciers.
            </p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332] hover:underline shrink-0"
          >
            View All {packages.length} Packages <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onBook={(p) => setModalPkg(p)} />
          ))}
        </div>
      </section>

      {/* 3. TOP DESTINATIONS IN KASHMIR */}
      <section className="py-20 bg-white border-y border-[#D8CBB8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
                Exclusively Jammu & Kashmir
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
                Top Destinations in Kashmir
              </h2>
              <p className="text-sm sm:text-base text-[#4A5450] mt-2 max-w-2xl">
                Explore iconic lake cities, alpine ski bowls, and unspoilt hidden valleys across
                Jammu & Kashmir.
              </p>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332] hover:underline shrink-0"
            >
              Explore All 15 Destinations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topDestinations.map((dest) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.slug}`}
                className="group relative h-76 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={dest.image_url}
                  alt={dest.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-[#1B4332] text-xs font-bold">
                    {dest.region}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h3 className="font-display text-3xl font-bold">{dest.name}</h3>
                  <p className="text-xs text-[#EDE6D8]/90 mt-1 line-clamp-2">{dest.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            Trusted Ground Expertise
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
            Why Travel Kashmir with 4Ever Miles?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 border border-[#D8CBB8]/70 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1E2321]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#4A5450] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. BEST EXPERIENCES IN KASHMIR */}
      <section className="py-20 bg-[#1B4332] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
                Curated Adventures
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-2">
                Best Experiences in Kashmir
              </h2>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#C59B43] hover:text-white transition"
            >
              Explore All 11 Experiences <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topExperiences.map((act) => (
              <div
                key={act.id}
                className="bg-[#122D21] rounded-3xl overflow-hidden border border-white/10 hover:border-[#C59B43]/50 transition group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={act.image_url}
                    alt={act.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[#C59B43] font-semibold mb-2">
                    <span>{act.season}</span>
                    <span>{act.duration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold">{act.title}</h3>
                  <p className="text-xs text-[#EDE6D8]/75 mt-1">{act.location}</p>
                  <p className="text-sm text-[#EDE6D8]/90 mt-3 line-clamp-2">{act.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GENUINE CUSTOMER TESTIMONIALS */}
      <ReviewsSection />

      {/* 7. TRAVEL GALLERY */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332] inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" /> Visual Postcards
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
              Kashmir Travel Gallery
            </h2>
          </div>
          <Link
            to="/custom-tour"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#1B4332] text-[#1B4332] text-sm font-semibold hover:bg-[#E9F0EC] transition"
          >
            Build Your Own Itinerary
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={img.label}
              className={`relative rounded-2xl overflow-hidden group ${
                i === 0 || i === 5 ? 'md:col-span-2 h-64 sm:h-72' : 'h-64 sm:h-72'
              }`}
            >
              <img
                src={img.src}
                alt={img.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
              <span className="absolute bottom-3 left-4 text-xs sm:text-sm font-semibold text-white">
                {img.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 8. OUR TRAVEL STORIES */}
      <section className="py-20 bg-white border-t border-[#D8CBB8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
                Real Guest Memories
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
                Our Travel Stories
              </h2>
            </div>
            <Link
              to="/travel-stories"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332] hover:underline"
            >
              View All Travel Stories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {latestStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {latestStories.map((story) => {
                const photos = Array.isArray(story.photos) && story.photos.length > 0
                  ? story.photos
                  : story.photo_url ? [story.photo_url] : [];
                const coverImg = photos[0] || story.photo_url;
                return (
                  <Link
                    key={story.id}
                    to="/travel-stories"
                    className="group bg-[#F6F2EA]/60 rounded-3xl overflow-hidden border border-[#D8CBB8]/70 hover:shadow-lg transition flex flex-col"
                  >
                    <div className="relative h-56 overflow-hidden bg-black">
                      <img
                        src={coverImg}
                        alt={story.tourist_name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {photos.length > 1 && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-bold backdrop-blur-sm border border-white/20">
                          {photos.length} Photos
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#1B4332]">
                        <span>{story.location || 'Kashmir'}</span>
                        <span className="text-[#4A5450]">{story.travel_date}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-[#1E2321] mt-2 group-hover:text-[#1B4332] transition">
                        {story.tourist_name}
                      </h3>
                      <p className="text-sm text-[#4A5450] mt-2 line-clamp-3 flex-1">
                        “{story.experience}”
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#F6F2EA]/70 rounded-3xl p-8 sm:p-10 border border-dashed border-[#C59B43]/60 text-center max-w-3xl mx-auto">
              <Camera className="w-8 h-8 text-[#1B4332] mx-auto mb-3" />
              <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                Curated Guest Photos & Experiences
              </h3>
              <p className="text-sm text-[#4A5450] mt-2">
                Real tourist photos and Kashmir trip memories uploaded by the 4Ever Miles team will
                be showcased here and on the Our Travel Stories page.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 9. OUR PRIVATE TRANSPORT & CAB FLEET */}
      <section className="py-20 bg-[#F6F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332] inline-flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5" /> 100% Commercial J&K Fleet
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
                Private Transport & Cabs
              </h2>
              <p className="text-sm text-[#4A5450] mt-2 max-w-2xl">
                Explore Kashmir with our verified fleet: Toyota Innova Crystas, Force Urbanias, 4x4 Fortuners, and sedans with courteous local Kashmiri drivers.
              </p>
            </div>
            <Link
              to="/transport"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332] hover:underline"
            >
              View Full Transport Fleet & Tariffs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/transport"
              className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8] hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-black">
                <img
                  src="/images/transport/crysta-resort.jpg"
                  alt="Toyota Innova Crysta"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-[11px] font-bold backdrop-blur-sm">
                  6-7 Seater
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1E2321] group-hover:text-[#1B4332] transition">
                    Toyota Innova Crysta
                  </h3>
                  <p className="text-xs text-[#4A5450] mt-1.5 line-clamp-2">
                    Kashmir's favorite MUV for family vacations with dual AC, powerful heaters, and rooftop carrier.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#D8CBB8]/60 flex items-center justify-between text-xs font-bold text-[#1B4332]">
                  <span>Explore Vehicle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </Link>

            <Link
              to="/transport"
              className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8] hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-black">
                <img
                  src="/images/transport/urbania-front.jpg"
                  alt="Force Urbania Luxury Van"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-[11px] font-bold backdrop-blur-sm">
                  12-17 Seater
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1E2321] group-hover:text-[#1B4332] transition">
                    Force Urbania & Tempo
                  </h3>
                  <p className="text-xs text-[#4A5450] mt-1.5 line-clamp-2">
                    Panoramic sightseeing windows, individual climate vents, and recliner luxury seating.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#D8CBB8]/60 flex items-center justify-between text-xs font-bold text-[#1B4332]">
                  <span>Explore Vehicle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </Link>

            <Link
              to="/transport"
              className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8] hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-black">
                <img
                  src="/images/transport/fortuner-white-snow.jpg"
                  alt="Toyota Fortuner 4x4"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-[11px] font-bold backdrop-blur-sm">
                  4x4 Snow SUVs
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1E2321] group-hover:text-[#1B4332] transition">
                    4x4 Fortuner & Scorpio
                  </h3>
                  <p className="text-xs text-[#4A5450] mt-1.5 line-clamp-2">
                    Built for Gulmarg winter snow, frozen passes, and rugged off-beat expeditions into Gurez.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#D8CBB8]/60 flex items-center justify-between text-xs font-bold text-[#1B4332]">
                  <span>Explore Vehicle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </Link>

            <Link
              to="/transport"
              className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8] hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-black">
                <img
                  src="/images/transport/dzire-sedan.jpg"
                  alt="Maruti Swift Dzire Sedan"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-[11px] font-bold backdrop-blur-sm">
                  4 Seater
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1E2321] group-hover:text-[#1B4332] transition">
                    Maruti Swift Dzire
                  </h3>
                  <p className="text-xs text-[#4A5450] mt-1.5 line-clamp-2">
                    Economical and smooth sedan for couples, solo travelers, and city sightseeing.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#D8CBB8]/60 flex items-center justify-between text-xs font-bold text-[#1B4332]">
                  <span>Explore Vehicle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. CONTACT & BOOKING CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-[2rem] overflow-hidden relative bg-[#122D21] text-white shadow-2xl">
          <img
            src="/images/sonamarg-glacier.jpg"
            alt="Sonamarg Kashmir"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative z-10 p-8 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
                <Mountain className="w-4 h-4" /> Custom Kashmir Holidays
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold mt-3 leading-tight">
                Ready to Plan Your Dream Kashmir Journey?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 leading-relaxed">
                Tell our Srinagar travel specialists your travel dates, preferred stays (Houseboat,
                Resort, or Luxury Hotel), and budget — we’ll craft a personalized Jammu & Kashmir
                itinerary with zero hidden costs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link
                to="/custom-tour"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C59B43] text-[#122D21] font-bold text-sm hover:bg-[#d6ab52] transition"
              >
                <Calendar className="w-4 h-4" />
                Customize My Tour
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold text-sm transition"
              >
                Contact Srinagar Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={Boolean(modalPkg)}
        onClose={() => setModalPkg(null)}
        context={
          modalPkg
            ? {
                type: 'package_booking',
                package_slug: modalPkg.slug,
                title: modalPkg.title,
                destinations: modalPkg.destinations_covered,
              }
            : {}
        }
      />
    </div>
  );
}
