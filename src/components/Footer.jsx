import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

const FOOTER_DESTINATIONS = [
  { name: 'Srinagar', slug: 'srinagar' },
  { name: 'Gulmarg', slug: 'gulmarg' },
  { name: 'Pahalgam', slug: 'pahalgam' },
  { name: 'Sonamarg', slug: 'sonamarg' },
  { name: 'Doodhpathri', slug: 'doodhpathri' },
  { name: 'Gurez Valley', slug: 'gurez-valley' },
  { name: 'Betaab Valley', slug: 'betaab-valley' },
  { name: 'Aharbal Waterfall', slug: 'aharbal-waterfall' },
];

const FOOTER_PACKAGES = [
  { name: '3N / 4D Kashmir Tour', slug: '3-nights-4-days-kashmir-tour' },
  { name: '4N / 5D Kashmir Tour', slug: '4-nights-5-days-kashmir-tour' },
  { name: '5N / 6D Kashmir Tour', slug: '5-nights-6-days-kashmir-tour' },
  { name: '6N / 7D Kashmir Tour', slug: '6-nights-7-days-kashmir-tour' },
  { name: 'Kashmir Honeymoon Package', slug: 'kashmir-honeymoon-package' },
  { name: 'Kashmir Luxury Package', slug: 'kashmir-luxury-package' },
  { name: 'Kashmir Budget Package', slug: 'kashmir-budget-package' },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello 4Ever Miles Tour and Travel! I would like to enquire about a Kashmir tour package.'
  );

  return (
    <footer className="bg-[#122D21] text-[#EDE6D8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="4Ever Miles Tour and Travel Logo"
                className="w-12 h-12 rounded-full object-cover border border-[#C59B43]/70"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-white leading-none">
                  4Ever Miles
                </h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C59B43] mt-1">
                  Tour and Travel
                </p>
              </div>
            </div>
            <p className="text-sm text-[#EDE6D8]/85 leading-relaxed">
              {BRAND.tagline} A Srinagar-based travel specialist dedicated exclusively to authentic,
              safe, and memorable journeys across Jammu & Kashmir.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BRAND.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C59B43] hover:text-[#122D21] flex items-center justify-center transition"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C59B43] hover:text-[#122D21] flex items-center justify-center transition"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={BRAND.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C59B43] hover:text-[#122D21] flex items-center justify-center transition"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links & Policies */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-[#EDE6D8]/80">
              <li><Link to="/packages" className="hover:text-white transition">All Kashmir Packages</Link></li>
              <li><Link to="/custom-tour" className="hover:text-white transition">Customized Tour Planner</Link></li>
              <li><Link to="/hotels" className="hover:text-white transition">Hotels & Houseboats</Link></li>
              <li><Link to="/transport" className="hover:text-white transition">Transport & Private Cabs</Link></li>
              <li><Link to="/honeymoon" className="hover:text-white transition">Honeymoon Specials</Link></li>
              <li><Link to="/activities" className="hover:text-white transition">Adventure & Activities</Link></li>
              <li><Link to="/travel-stories" className="hover:text-white transition">Our Travel Stories</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact & Support</Link></li>
            </ul>
          </div>

          {/* Column 3: Kashmir Destinations & Packages */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-4">Destinations</h4>
              <ul className="space-y-2 text-sm text-[#EDE6D8]/80">
                {FOOTER_DESTINATIONS.map((d) => (
                  <li key={d.slug}>
                    <Link to={`/destinations/${d.slug}`} className="hover:text-white transition">
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-4">Top Tours</h4>
              <ul className="space-y-2 text-sm text-[#EDE6D8]/80">
                {FOOTER_PACKAGES.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/packages/${p.slug}`} className="hover:text-white transition">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">Kashmir Office</h4>
            <ul className="space-y-3 text-sm text-[#EDE6D8]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C59B43] shrink-0" />
                <a href={BRAND.phoneHref} className="hover:text-white transition">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C59B43] shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-white transition">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" />
                <span>{BRAND.workingHours}</span>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-[#0B2214] text-sm font-bold hover:brightness-105 transition"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0D2118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EDE6D8]/70">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName}. Serving Jammu & Kashmir Exclusively.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition">Terms & Conditions</Link>
            <Link to="/cancellation-policy" className="hover:text-white transition">Cancellation & Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
