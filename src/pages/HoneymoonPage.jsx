import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Car, BedDouble, Flame, Flower2, MessageCircle } from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { buildWhatsAppUrl } from '../config/brand';
import PackageCard from '../components/PackageCard';
import EnquiryModal from '../components/EnquiryModal';

const ROMANTIC_INCLUSIONS = [
  {
    icon: BedDouble,
    title: 'Luxury Houseboat Stays',
    desc: 'Wake up to calm Dal or Nigeen Lake reflections in hand-carved walnut wood bridal suites with private sun decks.',
  },
  {
    icon: Flame,
    title: 'Candlelight Dinner Arrangements',
    desc: 'Intimate private lakefront or mountain-chalet candlelit dining with traditional Kashmiri saffron Kahwa and honeymoon cake.',
  },
  {
    icon: Flower2,
    title: 'Fresh Flower Decorations',
    desc: 'Rose-petal bed styling and aromatic floral accents prepared inside your honeymoon room upon arrival.',
  },
  {
    icon: Car,
    title: 'Private Cab Facilities',
    desc: 'Exclusive chauffeur-driven sedan or SUV throughout your Kashmir journey — unhurried stops, complete privacy.',
  },
  {
    icon: Heart,
    title: 'Romantic Valley Resorts',
    desc: 'Carefully picked boutique riverside cottages in Pahalgam and snow-framed pine chalets in Gulmarg.',
  },
  {
    icon: Sparkles,
    title: 'Customized Honeymoon Itineraries',
    desc: 'Late mornings, private sunset Shikara rides, and Betaab Valley photo moments tailored solely to the two of you.',
  },
];

export default function HoneymoonPage() {
  usePageMeta(
    'Kashmir Honeymoon Packages',
    'Romantic Kashmir honeymoon holidays with luxury houseboat stays, candlelight dinners, flower decorations, private cabs & Pahalgam resorts.'
  );

  const { packages } = useData();
  const [modalCtx, setModalCtx] = useState(null);

  const honeymoonPackages = packages.filter(
    (p) =>
      p.is_active !== false &&
      (p.category === 'Honeymoon' ||
        p.category === 'Luxury' ||
        p.slug.includes('5-nights') ||
        p.slug.includes('6-nights'))
  );

  const whatsappUrl = buildWhatsAppUrl(
    'Hello 4Ever Miles! We are planning a romantic Kashmir Honeymoon trip and would love curated options.'
  );

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative min-h-[60vh] flex items-center bg-[#122D21] text-white overflow-hidden">
        <img
          src="/images/honeymoon-kashmir.jpg"
          alt="Romantic Kashmir Honeymoon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#122D21]/92 via-[#122D21]/70 to-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-[#C59B43] text-xs font-bold uppercase tracking-[0.18em]">
              <Heart className="w-3.5 h-3.5 fill-[#C59B43]" /> Couples & Newlyweds
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold mt-4 leading-tight">
              Kashmir Honeymoon Sanctuaries
            </h1>
            <p className="mt-4 text-base text-[#EDE6D8]/95 leading-relaxed">
              Drift quietly across golden Dal Lake waters, toast by candlelight inside heritage
              houseboats, and wake beside snowy pines in Gulmarg and Pahalgam.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  setModalCtx({
                    type: 'honeymoon',
                    title: 'Custom Kashmir Honeymoon Plan',
                    destinations: ['Srinagar', 'Gulmarg', 'Pahalgam', 'Betaab Valley'],
                  })
                }
                className="px-6 py-3.5 rounded-xl bg-[#C59B43] text-[#122D21] font-bold text-sm hover:bg-[#d6ab52] transition cursor-pointer"
              >
                Plan Our Honeymoon
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] text-[#0B2214] font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Honeymoon Concierge
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Romantic Experiences Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            Signature Romantic Touches
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1E2321] mt-2">
            Crafted for Intimacy & Effortless Comfort
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROMANTIC_INCLUSIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 border border-[#D8CBB8] shadow-sm"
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

      {/* Honeymoon Recommended Packages */}
      <section className="py-16 bg-white border-t border-[#D8CBB8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321]">
                Recommended Honeymoon Itineraries
              </h2>
              <p className="text-sm text-[#4A5450] mt-1">
                Every package can be customized with Nigeen Lake suites and candlelight add-ons.
              </p>
            </div>
            <Link to="/custom-tour" className="text-sm font-bold text-[#1B4332] hover:underline">
              Customize Your Honeymoon →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {honeymoonPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onBook={(p) =>
                  setModalCtx({
                    type: 'honeymoon',
                    package_slug: p.slug,
                    title: `${p.title} (Honeymoon Edition)`,
                    destinations: p.destinations_covered,
                  })
                }
              />
            ))}
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={Boolean(modalCtx)}
        onClose={() => setModalCtx(null)}
        context={modalCtx || {}}
      />
    </div>
  );
}
