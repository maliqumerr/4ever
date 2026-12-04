import React, { useMemo, useState } from 'react';
import { MapPin, Check, BedDouble } from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import { formatTariff } from '../config/brand';
import EnquiryModal from '../components/EnquiryModal';

const HOTEL_CATEGORIES = [
  'All',
  'Luxury Hotels',
  'Budget Hotels',
  'Houseboats',
  'Resorts',
  'Homestays',
  'Premium Cottages',
];

export default function HotelsPage() {
  usePageMeta(
    'Kashmir Hotels & Houseboats',
    'Curated stays exclusively in Jammu & Kashmir: Dal & Nigeen Lake Houseboats, Luxury Hotels, Budget Stays, Gulmarg Resorts, Pahalgam Cottages & Gurez Homestays.'
  );

  const { hotels } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedHotel, setSelectedHotel] = useState(null);

  const filtered = useMemo(() => {
    return hotels.filter(
      (h) => h.is_active !== false && (selectedCategory === 'All' || h.category === selectedCategory)
    );
  }, [hotels, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative bg-[#122D21] text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/houseboat-luxury.jpg"
          alt="Kashmir Houseboats and Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
            Kashmir Stays Exclusively
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Hotels, Resorts & Houseboats
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            Every property is located within Jammu & Kashmir — from heritage walnut-wood
            houseboats on Dal and Nigeen Lakes to cozy pine cottages in Pahalgam and Gulmarg.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {HOTEL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1B4332] text-white shadow-sm'
                  : 'bg-white text-[#1E2321] border border-[#D8CBB8] hover:bg-[#EDE6D8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((hotel) => {
            const tariff = formatTariff(hotel.starting_tariff, hotel.is_sample_tariff);
            return (
              <div
                key={hotel.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#D8CBB8]/70 shadow-sm hover:shadow-xl transition flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={hotel.image_url}
                    alt={hotel.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-xs font-semibold">
                    {hotel.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-display text-2xl font-bold text-[#1E2321]">{hotel.name}</h2>
                  <p className="mt-1.5 text-xs font-semibold text-[#1B4332] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {hotel.location}
                  </p>
                  <p className="mt-3 text-sm text-[#4A5450] leading-relaxed flex-1">
                    {hotel.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(hotel.facilities || []).slice(0, 4).map((fac) => (
                      <span
                        key={fac}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F6F2EA] text-[11px] font-medium text-[#1E2321]"
                      >
                        <Check className="w-3 h-3 text-[#1B4332]" />
                        {fac}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#EDE6D8] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-[#4A5450] font-semibold">
                        Indicative Nightly
                      </div>
                      <div className="text-base font-bold text-[#1B4332]">
                        {tariff.main.replace('/ person', '/ night')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedHotel(hotel)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-xs sm:text-sm font-semibold hover:bg-[#122D21] transition cursor-pointer"
                    >
                      <BedDouble className="w-4 h-4" />
                      Enquire Stay
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <EnquiryModal
        isOpen={Boolean(selectedHotel)}
        onClose={() => setSelectedHotel(null)}
        context={
          selectedHotel
            ? {
                type: 'hotel_enquiry',
                hotel_name: selectedHotel.name,
                title: `${selectedHotel.name} (${selectedHotel.location})`,
              }
            : {}
        }
      />
    </div>
  );
}
