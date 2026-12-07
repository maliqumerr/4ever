import React, { useState } from 'react';
import { Clock, MapPin, CheckCircle2, Compass, Snowflake, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import EnquiryModal from '../components/EnquiryModal';

const SKIING_GALLERY = [
  { url: '/images/skiing/ski-1.jpg', caption: 'Gulmarg Ski Group on Fresh Powder' },
  { url: '/images/skiing/ski-2.jpg', caption: 'Apharwat Slopes Ski Expedition' },
  { url: '/images/skiing/ski-3.jpg', caption: 'Pine Forest Ski Trail in Gulmarg' },
  { url: '/images/skiing/ski-4.jpg', caption: 'Alpine Skiers Ready for Descent' },
  { url: '/images/skiing/ski-5.jpg', caption: 'Winter Ski Gear & Snowfall in Gulmarg' },
  { url: '/images/skiing/ski-6.jpg', caption: 'Guided Ski Session on Gulmarg Slopes' },
  { url: '/images/skiing/ski-7.jpg', caption: 'Happy Skiers at Gulmarg Snow Park' },
  { url: '/images/skiing/ski-8.jpg', caption: 'Group Skiing Adventure in Kashmir' },
  { url: '/images/skiing/ski-9.jpg', caption: 'Skiing Buddies Under Clear Blue Skies' },
];

export default function ActivitiesPage() {
  usePageMeta(
    'Kashmir Adventure & Activities',
    'Gulmarg Gondola rides, skiing, snowboarding, trekking, camping, Lidder river rafting, Dal Lake Shikara rides, houseboat stays, pony rides & photography tours.'
  );

  const { activities } = useData();
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative bg-[#122D21] text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/kashmir-rafting.jpg"
          alt="Kashmir Adventure Activities"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
            Himalayan Thrills & Heritage
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Kashmir Adventure & Experiences
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            From high-altitude Gondola rides and winter powder skiing in Gulmarg to serene Dal
            Lake Shikaras and whitewater Lidder rafting in Pahalgam.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {activities.map((act) => (
            <div
              key={act.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#D8CBB8]/80 shadow-sm hover:shadow-xl transition flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={act.image_url}
                  alt={act.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-xs font-semibold">
                  {act.season}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="font-display text-2xl font-bold text-[#1E2321]">{act.title}</h2>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-[#4A5450]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1B4332]" />
                    {act.location}
                  </span>
                  {act.duration && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#1B4332]" />
                      {act.duration}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm text-[#4A5450] leading-relaxed flex-1">
                  {act.description}
                </p>

                {act.highlights?.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-[#1E2321]">
                    {act.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4332] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedActivity(act)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#122D21] transition cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Add to Kashmir Trip
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gulmarg Skiing Photo Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D8CBB8] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332] inline-flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5" /> Gulmarg Winter Action
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321] mt-1">
                Skiing & Snowboarding Gallery
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5450] mt-1">
                Real moments from our guided skiing sessions in Gulmarg. Click any photo to view full size.
              </p>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#E9F0EC] text-[#1B4332] text-xs font-bold border border-[#1B4332]/20 self-start sm:self-auto">
              {SKIING_GALLERY.length} Photos
            </span>
          </div>

          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {SKIING_GALLERY.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setLightboxIdx(idx)}
                className="group relative break-inside-avoid rounded-2xl overflow-hidden border border-[#D8CBB8] cursor-pointer shadow-sm hover:shadow-md transition"
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-auto block group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition p-4 flex items-end justify-between">
                  <p className="text-xs text-white font-semibold">{item.caption}</p>
                  <span className="p-1.5 rounded-full bg-black/50 text-white">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && SKIING_GALLERY[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="flex items-center justify-between text-white max-w-5xl mx-auto w-full" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold">
              {SKIING_GALLERY[lightboxIdx].caption} ({lightboxIdx + 1} / {SKIING_GALLERY.length})
            </p>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center my-4 max-w-5xl mx-auto w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx - 1 + SKIING_GALLERY.length) % SKIING_GALLERY.length)}
              className="absolute left-2 p-3 rounded-full bg-black/60 hover:bg-[#1B4332] text-white cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <img
              src={SKIING_GALLERY[lightboxIdx].url}
              alt={SKIING_GALLERY[lightboxIdx].caption}
              className="max-h-[80vh] max-w-full object-contain rounded-2xl"
            />
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % SKIING_GALLERY.length)}
              className="absolute right-2 p-3 rounded-full bg-black/60 hover:bg-[#1B4332] text-white cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      <EnquiryModal
        isOpen={Boolean(selectedActivity)}
        onClose={() => setSelectedActivity(null)}
        context={
          selectedActivity
            ? {
                type: 'activity_enquiry',
                title: `${selectedActivity.title} (${selectedActivity.location})`,
              }
            : {}
        }
      />
    </div>
  );
}
