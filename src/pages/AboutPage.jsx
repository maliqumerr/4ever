import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Briefcase,
  Camera,
  Heart,
  Sparkles,
  ArrowRight,
  Mountain,
  Globe,
  ExternalLink,
  CheckCircle2,
  User,
} from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import { usePageMeta } from '../context/DataContext';

const FOUNDER_HIGHLIGHTS = [
  { icon: Briefcase, label: '4 Years of Management Experience' },
  { icon: Compass, label: 'Founder of 4Ever Miles' },
  { icon: MapPin, label: 'Currently Based in Bangalore' },
  { icon: Camera, label: 'Travel & Lifestyle Content Creator' },
  { icon: Heart, label: 'Passionate About Kashmir Tourism' },
];

const CREATOR_PILLARS = [
  {
    title: 'Travel & Adventure Content',
    desc: 'Capturing authentic journeys across mountain passes, valleys, and hidden trails.',
    image: '/images/gulmarg-gondola.jpg',
    tag: 'Adventure',
  },
  {
    title: 'Kashmir Landscapes & Destinations',
    desc: 'Presenting the timeless beauty of Dal Lake, Gulmarg, Pahalgam, and Sonamarg.',
    image: '/images/pahalgam-valley.jpg',
    tag: 'Landscapes',
  },
  {
    title: 'Outdoor Exploration & Experiences',
    desc: 'Sharing real moments from alpine meadows, glaciers, and local Kashmiri culture.',
    image: '/images/sonamarg-glacier.jpg',
    tag: 'Exploration',
  },
  {
    title: 'Personal Journey & Lifestyle',
    desc: 'Connecting everyday life in Bangalore with roots and stories from Kashmir.',
    image: '/images/doodhpathri-meadows.jpg',
    tag: 'Lifestyle',
  },
];

const JOURNEY_MILESTONES = [
  {
    step: '01',
    title: 'The Beginning of the Journey',
    desc: 'Started with a deep passion for exploring Kashmir and sharing its natural beauty with travellers.',
  },
  {
    step: '02',
    title: 'Building Travel Industry Experience',
    desc: 'Learned the nuances of hospitality, route planning, and creating seamless Kashmir itineraries.',
  },
  {
    step: '03',
    title: 'Four Years of Managing & Developing',
    desc: 'Dedicated four years to shaping 4Ever Miles into a thoughtful, experience-driven travel initiative.',
  },
  {
    step: '04',
    title: 'Growing Online Presence',
    desc: 'Using storytelling and social media to inspire travellers and present Kashmir from a fresh perspective.',
  },
  {
    step: '05',
    title: 'Expanding the Vision',
    desc: 'Continuing to build meaningful connections between travellers and the unmatched beauty of Kashmir.',
  },
];

export default function AboutPage() {
  usePageMeta(
    'About Us | 4Ever Miles Tour & Travel',
    'Discover the story of 4Ever Miles, our founder Umer Farooq Malik, four years of building Kashmir travel experiences, and our vision to bring Kashmir closer to the world.'
  );

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1E2321]">
      {/* 1. HERO & ABOUT 4EVER MILES */}
      <section className="relative bg-[#122D21] text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <img
            src="/images/hero-dal-lake.jpg"
            alt="Kashmir Valley — 4Ever Miles"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#122D21] via-[#122D21]/92 to-[#122D21]/75" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C59B43]/20 text-[#C59B43] text-xs font-bold uppercase tracking-[0.18em] border border-[#C59B43]/40">
              <Sparkles className="w-3.5 h-3.5" /> About 4Ever Miles
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Crafting Memorable Journeys Across Kashmir
            </h1>
            <p className="text-base sm:text-lg text-[#EDE6D8]/90 leading-relaxed">
              4Ever Miles is a dedicated travel startup born from a genuine passion for exploring Kashmir
              and sharing its unmatched beauty with travellers. We focus on helping guests discover
              breathtaking destinations, creating meaningful connections with the valley, and building
              a trusted travel brand through dedication and hands-on experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/15">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C59B43]">Our Passion</p>
              <p className="text-sm text-[#EDE6D8]/90 mt-1.5 leading-relaxed">
                Exploring Kashmir’s iconic valleys and hidden gems to curate authentic travel experiences.
              </p>
            </div>
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C59B43]">Meaningful Connections</p>
              <p className="text-sm text-[#EDE6D8]/90 mt-1.5 leading-relaxed">
                Bridging travellers with the warmth, culture, and natural serenity of Jammu & Kashmir.
              </p>
            </div>
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C59B43]">Built With Dedication</p>
              <p className="text-sm text-[#EDE6D8]/90 mt-1.5 leading-relaxed">
                Four years of continuous learning, personal management, and commitment to every trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUNDER SECTION – UMER FAROOQ MALIK */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#D8CBB8] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Founder Photograph Side */}
          <div className="lg:col-span-5 bg-[#122D21] p-6 sm:p-8 flex flex-col justify-between">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#1B4332] aspect-[4/5] flex items-center justify-center">
              <img
                src="/images/srinagar-mughal-garden.jpg"
                alt="Umer Farooq Malik — Founder of 4Ever Miles"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#122D21] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-black/55 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C59B43] text-[#122D21] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">Umer Farooq Malik</p>
                    <p className="text-xs text-[#C59B43] font-semibold">Founder · 4Ever Miles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Founder Introduction Side */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
                Meet the Founder
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321] mt-1">
                Umer Farooq Malik
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#4A5450] leading-relaxed">
              <p>
                Umer Farooq Malik is the founder and the person managing <strong className="text-[#1E2321]">4Ever Miles</strong>.
                He has been managing and developing this travel initiative for the past 4 years, driven by his
                passion for travel, exploration, and showcasing the natural beauty of Kashmir.
              </p>
              <p>
                Currently based in <strong className="text-[#1E2321]">Bangalore</strong>, Umer continues to manage
                and grow 4Ever Miles while pursuing his journey as a content creator.
              </p>
              <p>
                His experience in content creation, travel exploration, and social media helps him connect
                with travellers and present Kashmir through a unique, authentic perspective.
              </p>
            </div>

            {/* Highlight Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {FOUNDER_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#F6F2EA] border border-[#D8CBB8]/80"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#1B4332] text-[#C59B43] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#1E2321]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <a
                href="https://www.instagram.com/maliqumerr/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#1B4332] hover:bg-[#122D21] text-white font-bold text-sm shadow-sm transition"
              >
                <InstagramIcon className="w-4 h-4 text-[#C59B43]" />
                Connect With Founder
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTENT CREATOR PROFILE */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#D8CBB8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332] inline-flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5" /> Content Creator Profile
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321] mt-2">
                Storytelling Through Travel & Visuals
              </h2>
              <p className="text-sm sm:text-base text-[#4A5450] mt-2 leading-relaxed">
                Alongside managing 4Ever Miles, Umer shares his personal travel and lifestyle journey
                on Instagram — highlighting Kashmir’s landscapes, outdoor adventures, and everyday
                explorations.
              </p>
            </div>

            <a
              href="https://www.instagram.com/maliqumerr/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-[#F6F2EA] hover:bg-[#1B4332] text-[#1B4332] hover:text-white border border-[#1B4332]/30 font-bold text-sm transition shrink-0 self-start md:self-auto"
            >
              <InstagramIcon className="w-4 h-4" />
              Follow @maliqumerr
            </a>
          </div>

          {/* Instagram-Inspired Visual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CREATOR_PILLARS.map((pillar, idx) => (
              <a
                key={idx}
                href="https://www.instagram.com/maliqumerr/"
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl overflow-hidden border border-[#D8CBB8] bg-[#F6F2EA]/50 hover:shadow-lg transition flex flex-col"
              >
                <div className="relative h-60 overflow-hidden bg-[#122D21]">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/65 text-[#C59B43] text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                    {pillar.tag}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#1E2321] group-hover:text-[#1B4332] transition">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#4A5450] mt-1.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#D8CBB8]/60 flex items-center justify-between text-xs font-bold text-[#1B4332]">
                    <span>View on Instagram</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR JOURNEY – 4 YEARS OF 4EVER MILES */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1B4332]">
            Our Journey
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E2321]">
            4 Years of 4Ever Miles
          </h2>
          <p className="text-sm text-[#4A5450]">
            A steady journey of learning, dedication, and building a travel brand rooted in Kashmir.
          </p>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div className="hidden lg:block absolute top-7 left-10 right-10 h-0.5 bg-[#D8CBB8]" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {JOURNEY_MILESTONES.map((m, idx) => (
              <div
                key={idx}
                className="relative bg-white rounded-3xl p-6 border border-[#D8CBB8] shadow-sm hover:border-[#1B4332] transition flex flex-col space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#1B4332] text-[#C59B43] font-display font-bold text-base flex items-center justify-center relative z-10 shadow-sm">
                  {m.step}
                </div>
                <h3 className="font-display text-lg font-bold text-[#1E2321] leading-snug pt-1">
                  {m.title}
                </h3>
                <p className="text-xs text-[#4A5450] leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR VISION */}
      <section className="py-16 sm:py-20 bg-[#1B4332] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#C59B43] text-xs font-bold uppercase tracking-[0.2em] border border-white/15">
            <Globe className="w-3.5 h-3.5" /> Our Vision
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Bringing Kashmir Closer to the World.
          </h2>
          <p className="text-base sm:text-lg text-[#EDE6D8]/90 leading-relaxed max-w-3xl mx-auto">
            Our vision is to showcase the unmatched beauty, culture, landscapes and experiences of
            Kashmir to travellers from different parts of the world. We aim to make discovering
            Kashmir easier, more memorable and meaningful.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold text-[#EDE6D8]/85">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C59B43]" /> Authentic Kashmir Experiences
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C59B43]" /> Thoughtful Travel Planning
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#C59B43]" /> Lasting Memories
            </span>
          </div>
        </div>
      </section>

      {/* 6. CONNECT WITH 4EVER MILES (FINAL CTA) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-[2rem] overflow-hidden relative bg-[#122D21] text-white shadow-2xl">
          <img
            src="/images/aharbal-waterfall.jpg"
            alt="Kashmir Nature — 4Ever Miles"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="relative z-10 p-8 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C59B43]">
                <Mountain className="w-4 h-4" /> Connect With 4Ever Miles
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                Your Next Kashmir Story Starts Here.
              </h2>
              <p className="text-sm sm:text-base text-[#EDE6D8]/85">
                Follow our journey, explore Kashmir and stay connected with 4Ever Miles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://www.instagram.com/4evermiles.travel/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#C59B43] hover:bg-[#b58c38] text-[#122D21] font-bold text-sm transition"
              >
                <InstagramIcon className="w-4 h-4" />
                Follow Us on Instagram
              </a>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition"
              >
                Explore Kashmir
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
