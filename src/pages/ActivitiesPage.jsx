import React, { useState } from 'react';
import { Clock, MapPin, CheckCircle2, Compass } from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';
import EnquiryModal from '../components/EnquiryModal';

export default function ActivitiesPage() {
  usePageMeta(
    'Kashmir Adventure & Activities',
    'Gulmarg Gondola rides, skiing, snowboarding, trekking, camping, Lidder river rafting, Dal Lake Shikara rides, houseboat stays, pony rides & photography tours.'
  );

  const { activities } = useData();
  const [selectedActivity, setSelectedActivity] = useState(null);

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
