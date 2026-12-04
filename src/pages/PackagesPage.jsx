import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import PackageCard from '../components/PackageCard';
import EnquiryModal from '../components/EnquiryModal';

export default function PackagesPage() {
  usePageMeta(
    'Kashmir Tour Packages',
    'Browse 3N/4D, 4N/5D, 5N/6D, 6N/7D, Honeymoon, Family, Adventure, Winter, Summer, Luxury & Budget Kashmir tour packages by 4Ever Miles.'
  );

  const { packages } = useData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('destination') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [nightsFilter, setNightsFilter] = useState(searchParams.get('nights') || 'All');
  const [modalPkg, setModalPkg] = useState(null);

  const activePackages = useMemo(
    () => packages.filter((p) => p.is_active !== false),
    [packages]
  );

  const categories = useMemo(() => {
    const cats = Array.from(new Set(activePackages.map((p) => p.category)));
    return ['All', ...cats];
  }, [activePackages]);

  const filtered = useMemo(() => {
    return activePackages.filter((pkg) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.short_description.toLowerCase().includes(q) ||
        (pkg.destinations_covered || []).some((d) => d.toLowerCase().includes(q));

      const matchesCategory = category === 'All' || pkg.category === category;
      const matchesNights =
        nightsFilter === 'All' || Number(pkg.nights) === Number(nightsFilter);

      return matchesQuery && matchesCategory && matchesNights;
    });
  }, [activePackages, query, category, nightsFilter]);

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
    setNightsFilter('All');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      {/* Page Banner */}
      <section className="relative bg-[#122D21] text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/pahalgam-valley.jpg"
          alt="Kashmir Tour Packages"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
            Jammu & Kashmir Exclusively
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Kashmir Tour Packages
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            From crisp 3-night Srinagar getaways to indulgent 7-day luxury circuits, honeymoon
            retreats, and winter snow expeditions — every itinerary stays 100% inside Jammu &
            Kashmir.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#D8CBB8] shadow-sm space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <Search className="w-4 h-4 text-[#4A5450] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by destination (Gulmarg, Pahalgam, Doodhpathri) or package name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#1B4332] shrink-0" />
              <select
                value={nightsFilter}
                onChange={(e) => setNightsFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] text-sm bg-white focus:outline-none focus:border-[#1B4332]"
              >
                <option value="All">All Durations</option>
                <option value="3">3 Nights / 4 Days</option>
                <option value="4">4 Nights / 5 Days</option>
                <option value="5">5 Nights / 6 Days</option>
                <option value="6">6 Nights / 7 Days</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-[#F6F2EA] text-[#1E2321] hover:bg-[#EDE6D8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-[#4A5450]">
          <span>
            Showing <strong className="text-[#1E2321]">{filtered.length}</strong> Kashmir tour{' '}
            {filtered.length === 1 ? 'package' : 'packages'}
          </span>
          {(query || category !== 'All' || nightsFilter !== 'All') && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-[#1B4332] font-semibold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Package Grid */}
        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onBook={(p) => setModalPkg(p)} />
            ))}
          </div>
        ) : (
          <div className="mt-10 bg-white rounded-3xl p-10 text-center border border-[#D8CBB8]">
            <Sparkles className="w-8 h-8 text-[#C59B43] mx-auto mb-3" />
            <h3 className="font-display text-2xl font-bold text-[#1E2321]">
              No matching packages found
            </h3>
            <p className="text-sm text-[#4A5450] mt-2">
              Want a custom Kashmir itinerary with your exact destinations and dates?
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm font-semibold cursor-pointer"
              >
                Show All Packages
              </button>
              <Link
                to="/custom-tour"
                className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold"
              >
                Open Custom Tour Planner
              </Link>
            </div>
          </div>
        )}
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
