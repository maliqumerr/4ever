import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Compass,
  MapPin,
  Mountain,
  Sparkles,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { buildWhatsAppUrl } from '../config/brand';
import PackageCard from '../components/PackageCard';
import EnquiryModal from '../components/EnquiryModal';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const { destinations, packages } = useData();
  const dest = destinations.find((d) => d.slug === slug);

  usePageMeta(
    dest ? `${dest.name} Travel Guide` : 'Destination Not Found',
    dest?.tagline || 'Kashmir destination travel guide by 4Ever Miles Tour and Travel.'
  );

  const [modalContext, setModalContext] = useState(null);

  if (!dest) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-bold text-[#1E2321]">Destination Not Found</h1>
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Explore All Kashmir Destinations
        </Link>
      </div>
    );
  }

  const relatedPackages = packages.filter(
    (p) =>
      p.is_active !== false &&
      (p.destinations_covered || []).some((name) =>
        name.toLowerCase().includes(dest.name.toLowerCase()) ||
        dest.name.toLowerCase().includes(name.toLowerCase())
      )
  );

  const nearbyDests = destinations.filter((d) =>
    (dest.nearby_destinations || []).includes(d.slug)
  );

  const gallery = dest.gallery?.length ? dest.gallery : [dest.image_url];
  const whatsappUrl = buildWhatsAppUrl(
    `Hello 4Ever Miles! I want to plan a Kashmir trip including ${dest.name}. Please help me customize it.`
  );

  return (
    <div className="bg-[#F6F2EA] min-h-screen">
      {/* Hero Banner */}
      <section className="relative min-h-[55vh] flex items-end bg-[#122D21] text-white overflow-hidden">
        <img
          src={dest.image_url}
          alt={dest.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2118] via-[#122D21]/55 to-black/25" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C59B43] hover:text-white transition mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Kashmir Destinations
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold text-[#C59B43] mb-3">
                {dest.region} · Jammu & Kashmir
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-bold">{dest.name}</h1>
              <p className="mt-2 text-base sm:text-lg text-[#EDE6D8]/95 max-w-2xl">
                {dest.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  setModalContext({
                    type: 'destination_trip',
                    title: `${dest.name} Kashmir Trip`,
                    destinations: [dest.name],
                  })
                }
                className="px-6 py-3.5 rounded-xl bg-[#C59B43] text-[#122D21] font-bold text-sm hover:bg-[#d6ab52] transition cursor-pointer"
              >
                Book Your Trip
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] text-[#0B2214] font-bold text-sm hover:brightness-105 transition"
              >
                <MessageCircle className="w-4 h-4" />
                Plan on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#D8CBB8] shadow-md grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4A5450]">
                Best Time to Visit
              </div>
              <div className="text-sm font-medium text-[#1E2321] mt-0.5">
                {dest.best_time_to_visit}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mountain className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4A5450]">
                Elevation / Altitude
              </div>
              <div className="text-sm font-medium text-[#1E2321] mt-0.5">
                {dest.altitude || 'Himalayan Valley'}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#4A5450]">
                Distance from Srinagar
              </div>
              <div className="text-sm font-medium text-[#1E2321] mt-0.5">
                {dest.distance_from_srinagar || 'Kashmir Region'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview, Gallery, Attractions & Activities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl p-7 border border-[#D8CBB8]">
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">
              About {dest.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A5450] leading-relaxed">
              {dest.description}
            </p>

            {/* Gallery strip */}
            {gallery.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {gallery.map((img, i) => (
                  <div key={img + i} className="h-40 rounded-2xl overflow-hidden bg-[#EDE6D8]">
                    <img src={img} alt={dest.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-[#D8CBB8]">
              <h3 className="font-display text-2xl font-bold text-[#1E2321] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#1B4332]" />
                Top Attractions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#1E2321]">
                {(dest.top_attractions || []).map((a) => (
                  <li key={a} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#1B4332] text-white rounded-3xl p-6">
              <h3 className="font-display text-2xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#C59B43]" />
                Activities & Experiences
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#EDE6D8]">
                {(dest.activities || []).map((act) => (
                  <li key={act} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C59B43]" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Available Tour Packages */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321]">
                Available Tour Packages Covering {dest.name}
              </h2>
              <p className="text-sm text-[#4A5450] mt-1">
                Book a ready-made itinerary or customize it exclusively around {dest.name}.
              </p>
            </div>
            <Link
              to="/custom-tour"
              className="text-sm font-bold text-[#1B4332] hover:underline"
            >
              Or build a custom {dest.name} trip →
            </Link>
          </div>

          {relatedPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onBook={(p) =>
                    setModalContext({
                      type: 'package_booking',
                      package_slug: p.slug,
                      title: p.title,
                      destinations: p.destinations_covered,
                    })
                  }
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-[#D8CBB8] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                  Custom {dest.name} Expedition
                </h3>
                <p className="text-sm text-[#4A5450] mt-1">
                  Because {dest.name} is an offbeat gem, our Srinagar desk builds tailor-made
                  private tours for your travel dates.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setModalContext({
                    type: 'destination_trip',
                    title: `Custom ${dest.name} Tour`,
                    destinations: [dest.name],
                  })
                }
                className="px-5 py-3 rounded-xl bg-[#1B4332] text-white text-sm font-semibold shrink-0 cursor-pointer"
              >
                Request {dest.name} Quote
              </button>
            </div>
          )}
        </div>

        {/* Nearby Kashmir Destinations */}
        {nearbyDests.length > 0 && (
          <div>
            <h2 className="font-display text-3xl font-bold text-[#1E2321] mb-6">
              Nearby Kashmir Destinations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {nearbyDests.map((nd) => (
                <Link
                  key={nd.id}
                  to={`/destinations/${nd.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#D8CBB8] hover:shadow-md transition"
                >
                  <div className="h-36 overflow-hidden">
                    <img
                      src={nd.image_url}
                      alt={nd.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-xl font-bold text-[#1E2321]">{nd.name}</h3>
                    <p className="text-xs text-[#4A5450] mt-0.5 line-clamp-1">{nd.region}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <EnquiryModal
        isOpen={Boolean(modalContext)}
        onClose={() => setModalContext(null)}
        context={modalContext || {}}
      />
    </div>
  );
}
