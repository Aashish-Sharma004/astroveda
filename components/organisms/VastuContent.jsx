// components/organisms/VastuContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const FIVE_ELEMENTS_BRIEF = [
  { zone: 'North-East (ईशान)', element: 'Jal (Water)', role: 'Clarity, prayer & morning solar reception' },
  { zone: 'South-East (आग्नेय)', element: 'Agni (Fire)', role: 'Kitchen hearth, vitality & cash liquidity' },
  { zone: 'South-West (नैऋत्य)', element: 'Prithvi (Earth)', role: 'Master suite, anchoring & permanence' },
  { zone: 'North-West (वायव्य)', element: 'Vayu (Air)', role: 'Movement, ventilation & social alliances' },
  { zone: 'Center (ब्रह्मस्थान)', element: 'Akasha (Space)', role: 'Open circulation & unobstructed light' }
];

const APP_VASTU_FEATURES = [
  'Live 16-Zone (32-Pada) AR Vastu Compass synced to your phone’s gyroscope',
  'Direct PDF / AutoCAD Floor Plan upload for 1-on-1 Acharya map audit',
  '100% Zero-Demolition remedies using directional weight, light & elemental strips',
  'Personal Griha Pravesh & Bhoomi Pujan Muhurat matched to your Janma Rashi'
];

export default function VastuContent() {
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const handleSendAppLink = (e) => {
    e.preventDefault();
    if (phone.length < 10) return;
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-24">
      {/* =========================================================
          1. MINIMALIST MONOGRAPH HEADER
         ========================================================= */}
      <header className="pb-10 sm:pb-14 border-b-2 border-stone-800">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Vedic Sciences · Stapatya Veda &amp; Spatial Harmony
          </span>
          <p className="font-deva text-sm sm:text-base text-amber-400">
            “गृहेषु पंचभूतानां साम्यं वास्तु प्रशस्यते”
          </p>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold text-white tracking-tight mt-4 leading-[1.03] max-w-4xl">
          Vastu Shastra.
        </h1>

        <p className="text-base sm:text-xl text-stone-300 mt-5 max-w-3xl leading-relaxed font-normal">
          The classical Indian architectural science of aligning your living and working spaces with solar geometry, geomagnetic polarity, and the five natural elements—without structural demolition.
        </p>
      </header>

      {/* =========================================================
          2. SINGLE-SCREEN EDITORIAL SPLIT:
             Left 7 Cols: About Vastu Shastra + 5 Elements Index
             Right 5 Cols: "Execute on the Astrolyn App" Pass
         ========================================================= */}
      <section className="pt-12 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* LEFT 7 COLUMNS: Clean Editorial Prose & 5-Element Reference */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-5 text-sm sm:text-[16px] text-stone-200 leading-[1.9]">
            <p className="first-letter:float-left first-letter:text-5xl first-letter:font-bold first-letter:text-amber-400 first-letter:pr-3.5 first-letter:leading-none">
              In classical texts such as the Mayamata and Manasara, a home or office is never viewed as an inanimate box of concrete. It is a living energy field where morning eastern sunlight (Surya), northern magnetic flow (Kubera), and the five elements (Pancha Mahabhoota) interact continuously with the human nervous system.
            </p>
            <p>
              Modern urban apartments and offices rarely require breaking walls to achieve spatial harmony. Simply orienting your work desk towards the North or East, anchoring heavy furniture in the South-West, and keeping the North-East (Ishanya) zone light and unobstructed restores natural balance.
            </p>
          </div>

          {/* Compact 5-Element Reference Table (Read-Only Overview) */}
          <div className="pt-6 border-t border-stone-800">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                The Five Elemental Quadrants (पंचमहाभूत)
              </span>
              <span className="text-xs text-stone-400">Classical Spatial Reference</span>
            </div>

            <div className="divide-y divide-stone-800 border-y border-stone-800 text-xs sm:text-sm">
              {FIVE_ELEMENTS_BRIEF.map((item) => (
                <div
                  key={item.zone}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <div className="flex items-center gap-3">
                    <strong className="text-white w-36 shrink-0">{item.zone}</strong>
                    <span className="text-amber-400 font-semibold">{item.element}</span>
                  </div>
                  <span className="text-stone-400 sm:text-right">{item.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT 5 COLUMNS: Archival App Handoff Dossier */}
        <aside className="lg:col-span-5 border border-stone-700 p-6 sm:p-8">
          <div className="pb-4 border-b-2 border-stone-700 flex items-baseline justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Vastu Tools &amp; Map Audit on the App
            </span>
            <span className="font-mono text-[10px] text-amber-400">
              APP-EXCLUSIVE
            </span>
          </div>

          <p className="text-xs sm:text-sm text-stone-300 mt-4 leading-relaxed">
            Because accurate Vastu requires your phone’s live magnetometer compass and direct floor-plan sharing, all interactive Vastu tools and 1-on-1 Acharya map reviews run on the{' '}
            <strong className="text-white">{SITE_CONFIG.brandName} Mobile App</strong>.
          </p>

          {/* What happens on the app */}
          <ul className="mt-5 py-5 border-y border-stone-800 space-y-3 text-xs sm:text-sm text-stone-200">
            {APP_VASTU_FEATURES.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span className="text-amber-400 font-bold">—</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* Store Buttons */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={SITE_CONFIG.playStoreUrl || '/#download-app'}
              className="py-3.5 px-5 rounded-full bg-[#f5df4d] hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Google Play</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={SITE_CONFIG.appStoreUrl || '/#download-app'}
              className="py-3.5 px-5 rounded-full border border-stone-700 hover:border-amber-400 text-white hover:text-amber-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>iOS App Store</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* WhatsApp App Link Dispatch */}
          <div className="mt-6 pt-6 border-t border-stone-800">
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              Get App Link + ₹100 Welcome Bonus
            </span>

            {sent ? (
              <div className="mt-3 py-2 text-xs font-bold text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>App link dispatched to +91 {phone}.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSendAppLink}
                className="mt-3 flex items-end gap-3 border-b border-stone-700 focus-within:border-amber-400 pb-2"
              >
                <span className="text-xs font-mono text-stone-400">+91</span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="98765 43210"
                  className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-stone-600 focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  className="text-xs font-bold uppercase tracking-widest text-amber-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  Send Link →
                </button>
              </form>
            )}
          </div>
        </aside>
      </section>

      {/* Bottom Quiet Cross-Link Bar */}
      <div className="mt-16 pt-6 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-400">
        <span>
          Need a commercial or villa blueprint audit in Jaipur?{' '}
          <Link href="/contact" className="text-white underline hover:text-amber-400">
            Contact our Studio Desk
          </Link>
        </span>
        <Link
          href="/talk-to-astrologer"
          className="inline-flex items-center gap-1 font-bold text-amber-400 hover:underline"
        >
          <span>Consult Vastu Acharyas on the App</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}