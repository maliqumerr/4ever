import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  MapPin,
  Calendar,
  X,
  Compass,
  ChevronLeft,
  ChevronRight,
  Images,
} from 'lucide-react';
import { useData, usePageMeta } from '../context/DataContext';

export default function TravelStoriesPage() {
  usePageMeta(
    'Our Travel Stories',
    'Real tourist group photographs and Kashmir travel experiences shared by 4Ever Miles Tour and Travel guests.'
  );

  const { travelStories } = useData();
  const [activeStory, setActiveStory] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openLightbox = (story, initialIndex = 0) => {
    setActiveStory(story);
    setPhotoIndex(initialIndex);
  };

  const closeLightbox = () => {
    setActiveStory(null);
    setPhotoIndex(0);
  };

  const currentPhotos = activeStory
    ? (Array.isArray(activeStory.photos) && activeStory.photos.length > 0
        ? activeStory.photos
        : activeStory.photo_url ? [activeStory.photo_url] : [])
    : [];

  const handlePrev = (e) => {
    e?.stopPropagation();
    setPhotoIndex((prev) => (prev > 0 ? prev - 1 : currentPhotos.length - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setPhotoIndex((prev) => (prev < currentPhotos.length - 1 ? prev + 1 : 0));
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!activeStory) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStory, currentPhotos.length]);

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative bg-[#122D21] text-white py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/hero-dal-lake.jpg"
          alt="Our Travel Stories in Kashmir"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43] inline-flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5" /> Guest Moments in Kashmir
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mt-2">
            Our Travel Stories
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#EDE6D8]/90 max-w-2xl">
            Real tourist group photographs and memories from guests who explored Srinagar, Gulmarg,
            Pahalgam, Sonamarg, and Kashmir’s hidden valleys with 4Ever Miles Tour & Travel.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {travelStories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {travelStories.map((story) => {
              const photos = Array.isArray(story.photos) && story.photos.length > 0
                ? story.photos
                : story.photo_url ? [story.photo_url] : [];
              const coverImg = photos[0] || story.photo_url;

              return (
                <article
                  key={story.id}
                  onClick={() => openLightbox(story, 0)}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#D8CBB8]/80 shadow-sm hover:shadow-xl transition flex flex-col cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden bg-black">
                    <img
                      src={coverImg}
                      alt={story.tourist_name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    {/* Location Badge */}
                    {story.location && (
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1B4332]/90 text-white text-xs font-semibold inline-flex items-center gap-1 backdrop-blur-sm">
                        <MapPin className="w-3 h-3 text-[#C59B43]" />
                        {story.location}
                      </span>
                    )}

                    {/* Multi-Photo Count Badge */}
                    {photos.length > 1 && (
                      <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-bold inline-flex items-center gap-1.5 backdrop-blur-sm border border-white/20">
                        <Images className="w-3.5 h-3.5 text-[#C59B43]" />
                        {photos.length} Photos
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5450]">
                      <span className="font-bold text-[#1B4332] uppercase tracking-wider text-sm">
                        {story.tourist_name}
                      </span>
                      {story.travel_date && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {story.travel_date}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-[#1E2321]/90 leading-relaxed flex-1 line-clamp-3">
                      “{story.experience}”
                    </p>

                    {/* Preview dots or mini thumbnails */}
                    {photos.length > 1 && (
                      <div className="mt-4 pt-3 border-t border-[#EDE6D8] flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#1B4332] inline-flex items-center gap-1">
                          View full {photos.length}-photo album →
                        </span>
                        <div className="flex items-center -space-x-2">
                          {photos.slice(0, 3).map((p, i) => (
                            <img
                              key={p + i}
                              src={p}
                              alt=""
                              className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
                            />
                          ))}
                          {photos.length > 3 && (
                            <span className="w-7 h-7 rounded-full bg-[#1B4332] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                              +{photos.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-10 sm:p-14 border border-dashed border-[#C59B43]/60 text-center max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#E9F0EC] text-[#1B4332] flex items-center justify-center mx-auto mb-4">
              <Camera className="w-7 h-7" />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#1E2321]">
              New Travel Stories Coming Soon
            </h2>
            <p className="text-sm text-[#4A5450] mt-2 leading-relaxed">
              We showcase only genuine tourist group photographs and real trip experiences curated by
              our Kashmir team. Plan your own Kashmir journey with us today!
            </p>
            <Link
              to="/packages"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#122D21] transition"
            >
              <Compass className="w-4 h-4 text-[#C59B43]" />
              Explore Kashmir Packages
            </Link>
          </div>
        )}
      </section>

      {/* MULTI-PHOTO LIGHTBOX MODAL */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#D8CBB8] flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="bg-[#122D21] text-white px-5 py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C59B43]">
                  {activeStory.tourist_name}
                </span>
                {currentPhotos.length > 1 && (
                  <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-full text-white/90">
                    Photo {photoIndex + 1} of {currentPhotos.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo gallery"
                className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Active Image with Prev / Next Controls */}
            <div className="relative bg-black h-80 sm:h-[420px] flex items-center justify-center overflow-hidden">
              <img
                src={currentPhotos[photoIndex] || activeStory.photo_url}
                alt={`${activeStory.tourist_name} photo ${photoIndex + 1}`}
                className="w-full h-full object-contain"
              />

              {currentPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#C59B43] hover:text-[#122D21] text-white transition cursor-pointer shadow-lg"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-[#C59B43] hover:text-[#122D21] text-white transition cursor-pointer shadow-lg"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery Strip if multiple photos */}
            {currentPhotos.length > 1 && (
              <div className="bg-[#122D21] px-4 py-2.5 flex items-center gap-2 overflow-x-auto border-t border-white/10">
                {currentPhotos.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    className={`relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition cursor-pointer ${
                      idx === photoIndex ? 'border-[#C59B43] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Tourist Story Details */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-2 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#1E2321]">
                  {activeStory.tourist_name}
                </h3>
                <div className="flex items-center gap-2">
                  {activeStory.location && (
                    <span className="text-xs font-semibold text-[#1B4332] bg-[#E9F0EC] px-3 py-1 rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#C59B43]" />
                      {activeStory.location}
                    </span>
                  )}
                  {activeStory.travel_date && (
                    <span className="text-xs text-[#4A5450] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {activeStory.travel_date}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-[#1E2321]/90 leading-relaxed pt-1">
                {activeStory.experience}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
