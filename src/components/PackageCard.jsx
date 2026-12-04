import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { formatTariff } from '../config/brand';

export default function PackageCard({ pkg, onBook }) {
  const tariff = formatTariff(pkg.starting_price, pkg.is_sample_price);

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-[#EDE6D8]">
        <img
          src={pkg.image_url}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-xs font-semibold backdrop-blur-sm">
            {pkg.category}
          </span>
        </div>
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-black/45 px-3 py-1 rounded-full backdrop-blur-sm">
            <Calendar className="w-3.5 h-3.5 text-[#C59B43]" />
            {pkg.nights} Nights / {pkg.days} Days
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display text-2xl font-bold text-[#1E2321] group-hover:text-[#1B4332] transition-colors">
          {pkg.title}
        </h3>

        <div className="mt-2 flex items-start gap-1.5 text-xs text-[#4A5450]">
          <MapPin className="w-3.5 h-3.5 text-[#1B4332] shrink-0 mt-0.5" />
          <span className="line-clamp-1 font-medium">
            {(pkg.destinations_covered || []).join(' · ')}
          </span>
        </div>

        <p className="mt-3 text-sm text-[#4A5450] leading-relaxed line-clamp-3 flex-1">
          {pkg.short_description}
        </p>

        {/* Tariff */}
        <div className="mt-5 pt-4 border-t border-[#EDE6D8] flex items-end justify-between gap-2">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#4A5450] font-semibold">
              Starting From
            </div>
            <div className="text-lg font-bold text-[#1B4332]">{tariff.main}</div>
            <div className="text-[11px] text-[#4A5450]/80">{tariff.sub}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to={`/packages/${pkg.slug}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#1B4332] text-[#1B4332] text-sm font-semibold hover:bg-[#E9F0EC] transition"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onBook?.(pkg)}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#122D21] transition cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
