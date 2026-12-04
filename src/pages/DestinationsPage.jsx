import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';

export default function DestinationsPage() {
  usePageMeta(
    'Kashmir Destinations',
    'Explore 15 handpicked Jammu & Kashmir destinations: Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri, Yusmarg, Gurez Valley, Bangus Valley, Kupwara, Patnitop, Jammu, Sanasar, Betaab Valley, Aru Valley & Aharbal Waterfall.'
  );

  const { destinations } = useData();
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');

  const regions = ['All', 'Central Kashmir', 'North Kashmir', 'South Kashmir', 'Jammu Division'];

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q);
      const matchesRegion =
        regionFilter === 'All' || d.region.toLowerCase().includes(regionFilter.toLowerCase());
      return matchesSearch && matchesRegion;
    });
  }, [destinations, search, regionFilter]);

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative bg-[#122D21] text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/gurez-valley.jpg"
          alt="Kashmir Destinations"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
            100% Jammu & Kashmir
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Explore Kashmir Destinations
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            From world-famous Dal Lake and Gulmarg snowfields to offbeat alpine treasures like Gurez
            Valley, Bangus, Doodhpathri, and Aharbal Waterfall.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl p-5 border border-[#D8CBB8] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#4A5450] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Srinagar, Gurez, Pahalgam, Betaab..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#1B4332]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegionFilter(r)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  regionFilter === r
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-[#F6F2EA] text-[#1E2321] hover:bg-[#EDE6D8]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((dest) => (
            <Link
              key={dest.id}
              to={`/destinations/${dest.slug}`}
              className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8]/70 shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={dest.image_url}
                  alt={dest.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#1B4332] text-xs font-bold">
                  {dest.region}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="font-display text-3xl font-bold text-[#1E2321] group-hover:text-[#1B4332] transition">
                  {dest.name}
                </h2>
                <p className="text-xs font-semibold text-[#1B4332] mt-1">{dest.tagline}</p>
                <p className="text-sm text-[#4A5450] mt-3 line-clamp-3 flex-1">
                  {dest.description}
                </p>
                <div className="mt-4 pt-3 border-t border-[#EDE6D8] flex items-center justify-between text-xs font-semibold text-[#1B4332]">
                  <span className="inline-flex items-center gap-1 text-[#4A5450]">
                    <MapPin className="w-3.5 h-3.5 text-[#1B4332]" />
                    {dest.distance_from_srinagar}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
