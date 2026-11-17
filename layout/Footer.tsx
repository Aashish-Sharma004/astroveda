// layout/Footer.tsx
import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import BrandLogo from '@/components/atoms/BrandLogo';
import { SITE_CONFIG } from '@/config/siteConfig';

const DIRECTORY = [
  {
    heading: 'Consultations',
    links: [
      { label: 'Chat with Astrologer', href: '/talk-to-astrologer' },
      { label: 'Talk to Astrologer', href: '/talk-to-astrologer' },
      { label: 'Free Janam Kundli', href: '/free-kundli' },
      { label: 'Kundli Matching', href: '/kundli-matching' },
      { label: 'Daily Horoscope', href: '/daily-horoscope' }
    ]
  },
  {
    heading: 'Vedic Sciences',
    links: [
      { label: 'Today’s Panchang', href: '/panchang' },
      { label: 'Shubh Muhurat', href: '/shubh-muhurat' },
      { label: 'Tarot Reading', href: '/tarot' },
      { label: 'Numerology', href: '/numerology' },
      { label: 'Vastu Shastra', href: '/vastu' }
    ]
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Customer Stories', href: '/#testimonials' },
      { label: 'Astrology Journal', href: '/blog' },
      { label: 'Contact Concierge', href: '/contact' },
      { label: 'Join as Acharya', href: '/contact', externalArrow: true }
    ]
  },
  {
    heading: 'Legal & Trust',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', href: '/terms-of-use' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Pricing & Billing', href: '/pricing-policy' },
      { label: 'Ethics & Disclaimer', href: '/disclaimer' }
    ]
  }
];

const RASHI_INDEX = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces'
];

export default function Footer() {
  return (
    <footer className="bg-[#0b0a09] border-t border-stone-800/80 mt-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* =========================================================
            1. TOP ARCHITECTURAL ROW: Brand Statement & Direct Desk
           ========================================================= */}
        <div className="py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-stone-800/80">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo size="md" />
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              Authentic Parashari, KP, and Nadi astrology consultations with India&apos;s top 4-step audited Acharyas. Built for clarity, not superstition.
            </p>
          </div>

          {/* Direct Contact Numbers — Clean Editorial Typography, No Icons */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pl-12">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                Helpline (24/7)
              </span>
              <a
                href={`tel:${SITE_CONFIG.supportPhone}`}
                className="mt-1.5 block text-sm sm:text-base font-bold text-white hover:text-amber-400 transition-colors"
              >
                {SITE_CONFIG.supportPhone}
              </a>
            </div>

            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                Concierge Desk
              </span>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="mt-1.5 block text-sm sm:text-base font-bold text-white hover:text-amber-400 transition-colors break-all"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </div>

            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                Headquarters
              </span>
              <p className="mt-1.5 text-sm font-medium text-stone-300">
                Malviya Nagar, Jaipur<br />
                <span className="text-xs text-stone-400">Rajasthan 302017</span>
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================
            2. DIRECTORY GRID: 4 Clean Link Columns + Mobile App Column
           ========================================================= */}
        <div className="py-12 sm:py-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-y-10 gap-x-6 border-b border-stone-800/80">
          {DIRECTORY.map((group) => (
            <div key={group.heading} className="lg:col-span-2">
              <h3 className="text-xs font-bold text-white tracking-wide mb-4">
                {group.heading}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-[13px] text-stone-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
                    >
                      <span>{link.label}</span>
                      {link.externalArrow && (
                        <ArrowUpRight className="w-3 h-3 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Rightmost 4 Columns: Minimalist App Download Links */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4 lg:pl-8 lg:border-l border-stone-800/80 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-white tracking-wide">
                {SITE_CONFIG.brandName} Mobile App
              </h3>
              <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                Get real-time Rahu Kaal alerts, instant voice calls, and ₹100 welcome balance on your first install.
              </p>
            </div>

            <div className="flex items-center gap-6 mt-6 pt-4 border-t border-stone-800/60 text-xs font-bold">
              <a
                href={SITE_CONFIG.playStoreUrl || '/#download-app'}
                className="text-white hover:text-amber-400 transition-colors inline-flex items-center gap-1 group"
              >
                <span>Android (Google Play)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={SITE_CONFIG.appStoreUrl || '/#download-app'}
                className="text-white hover:text-amber-400 transition-colors inline-flex items-center gap-1 group"
              >
                <span>iOS (App Store)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* =========================================================
            3. QUIET ZODIAC INDEX: Single-Line Slash-Separated Strip
           ========================================================= */}
        <div className="py-5 border-b border-stone-800/80 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-stone-400">
          <span className="font-semibold text-white mr-2">Daily Horoscope:</span>
          {RASHI_INDEX.map((rashi, idx) => (
            <React.Fragment key={rashi}>
              <Link
                href="/daily-horoscope"
                className="hover:text-amber-400 transition-colors"
              >
                {rashi}
              </Link>
              {idx < RASHI_INDEX.length - 1 && (
                <span className="text-stone-700 select-none">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* =========================================================
            4. COLOPHON / BOTTOM COPYRIGHT BAR
           ========================================================= */}
        <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>

          <p className="text-stone-400">
            100% confidential consultations • End-to-end encrypted billing
          </p>
        </div>
      </div>
    </footer>
  );
}