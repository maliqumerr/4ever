import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { BRAND } from '../config/brand';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/packages', label: 'Packages' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/hotels', label: 'Hotels' },
  { to: '/transport', label: 'Transport' },
  { to: '/honeymoon', label: 'Honeymoon' },
  { to: '/activities', label: 'Activities' },
  { to: '/travel-stories', label: 'Travel Stories' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Info Strip */}
      <div className="bg-[#122D21] text-[#EDE6D8] text-xs py-2 px-4 hidden md:block border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C59B43]" />
              {BRAND.location} · Exclusively Jammu & Kashmir Tourism
            </span>
            <a href={BRAND.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-[#C59B43]" />
              {BRAND.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/custom-tour" className="hover:text-white transition underline-offset-4 hover:underline">
              Customize Kashmir Trip
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled || !isHome
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#D8CBB8]/50'
            : 'bg-white/95 backdrop-blur-md border-b border-[#D8CBB8]/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/images/logo.jpg"
              alt="4Ever Miles Tour and Travel Logo"
              className="w-12 h-12 rounded-full object-cover shadow-sm border border-[#C59B43]/60 group-hover:scale-105 transition"
            />
            <div className="leading-tight">
              <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1B4332]">
                4Ever Miles
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#4A5450] font-semibold">
                Tour & Travel · Kashmir
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E9F0EC] text-[#1B4332] font-semibold'
                      : 'text-[#1E2321]/80 hover:text-[#1B4332] hover:bg-[#F6F2EA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/custom-tour"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold hover:bg-[#122D21] transition shadow-sm"
            >
              Plan Custom Tour
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2.5 rounded-xl border border-[#D8CBB8] text-[#1E2321] hover:bg-[#F6F2EA] transition"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="xl:hidden bg-white border-t border-[#D8CBB8]/60 px-4 py-4 space-y-1.5 shadow-lg">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#1B4332] text-white'
                      : 'text-[#1E2321] hover:bg-[#F6F2EA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-[#EDE6D8] flex flex-col gap-2">
              <Link
                to="/custom-tour"
                className="w-full text-center px-4 py-2.5 rounded-xl bg-[#1B4332] text-white text-sm font-semibold"
              >
                Customized Tour Planner
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
