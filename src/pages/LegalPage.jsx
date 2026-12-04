import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../config/brand';
import { usePageMeta } from '../context/DataContext';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated for 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: `When you submit a tour enquiry, custom trip request, or guest review with ${BRAND.fullName}, we collect only the contact and travel preference details you voluntarily enter (name, phone number, email address, travel dates, and itinerary notes).`,
      },
      {
        heading: '2. How We Use Your Data',
        body: 'Your information is used strictly to prepare customized Jammu & Kashmir travel proposals, coordinate hotel/houseboat availability, and communicate via email, phone, or WhatsApp at your request. We never sell or rent traveller details to third parties.',
      },
      {
        heading: '3. Data Security & Removal',
        body: `Enquiries stored through our Supabase backend are protected by role-restricted Row Level Security. To update or delete your contact record, write to ${BRAND.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Updated for 2026',
    sections: [
      {
        heading: '1. Kashmir-Only Operational Scope',
        body: `${BRAND.fullName} operates tour packages, accommodation bookings, and local cab services exclusively within Jammu & Kashmir, India.`,
      },
      {
        heading: '2. Quotations & Confirmations',
        body: 'Website listings show editable sample tariffs or Quote on Request indicators. A booking is only confirmed once our Srinagar travel desk issues a written itinerary confirmation and agreed advance receipt — automated website enquiry submissions do not constitute a confirmed booking.',
      },
      {
        heading: '3. Local Union & Weather Guidelines',
        body: 'In valleys such as Gulmarg, Pahalgam (Aru/Betaab/Chandanwari), and Sonamarg, local J&K transport union rules or winter snow-chain mandates (4×4 vehicles) may apply. Mountain weather or road advisories can require itinerary adjustments in the interest of guest safety.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & Refund Policy',
    updated: 'Updated for 2026',
    sections: [
      {
        heading: '1. Standard Cancellation Windows (Editable Sample Terms)',
        body: '30+ days prior to arrival: Full refund of advance minus any non-refundable hotel or Gondola third-party charges. 15–29 days prior: 50% retention of package advance. Under 14 days: Subject to hotel & transport partner retention policies.',
      },
      {
        heading: '2. Weather & Road Closures',
        body: 'In the event of verified highway closures or inclement mountain weather affecting transfers, we prioritize penalty-free rescheduling or alternative Kashmir valley stays wherever partner hotels permit.',
      },
      {
        heading: '3. Refund Processing',
        body: `Approved refunds are processed back to the original payment source within 7–10 business days. Contact ${BRAND.email} with your booking reference ID for assistance.`,
      },
    ],
  },
};

export default function LegalPage({ type }) {
  const doc = POLICIES[type] || POLICIES.privacy;
  usePageMeta(doc.title, `${doc.title} for ${BRAND.fullName}, Srinagar, Jammu & Kashmir.`);

  return (
    <div className="min-h-screen bg-[#F6F2EA] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4332] hover:underline mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#D8CBB8] shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              {BRAND.fullName} · {doc.updated}
            </span>
            <h1 className="font-display text-4xl font-bold text-[#1E2321] mt-2">{doc.title}</h1>
          </div>

          <div className="space-y-6 pt-2">
            {doc.sections.map((s) => (
              <div key={s.heading} className="space-y-1.5">
                <h2 className="font-display text-2xl font-bold text-[#1E2321]">{s.heading}</h2>
                <p className="text-sm text-[#4A5450] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
