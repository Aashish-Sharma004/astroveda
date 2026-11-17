// components/organisms/NumerologyContent.jsx
'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Plus, Minus, Check } from 'lucide-react';
import { SITE_CONFIG, ASTROLOGERS } from '@/config/siteConfig';

// Authentic Chaldean Letter-to-Vibration Mapping (No 9 assigned to alphabets)
const CHALDEAN_MAP = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8
};

// 1 to 9 Vedic & Chaldean Planetary Archetypes
const NUMBER_ARCHETYPES = [
  {
    num: 1,
    sanskrit: 'सूर्य • Surya (The Sun)',
    dates: 'Born on 1st, 10th, 19th, or 28th',
    title: 'The Sovereign & Pioneer',
    element: 'Agni (Solar Fire)',
    temperament:
      'Independent, authoritative, original, and built for executive command. Number 1 natives struggle in subordinate roles where their autonomy is micromanaged.',
    career: 'Founders, Civil Administration, Architecture, Product Leadership, Politics',
    harmonious: '1, 2, 3, 5, 9',
    challenging: '8 (Saturn), 4 (Rahu)',
    signatureTip:
      'Sign with an upward 15–30° slant without cutting through your first initial; favor compound name totals of 19, 28, or 37.'
  },
  {
    num: 2,
    sanskrit: 'चंद्र • Chandra (The Moon)',
    dates: 'Born on 2nd, 11th, 20th, or 29th',
    title: 'The Diplomat & Intuitive',
    element: 'Jal (Lunar Water)',
    temperament:
      'Deeply empathetic, imaginative, and collaborative. You read unspoken emotional currents effortlessly, though you must guard against overthinking and fluctuating moods.',
    career: 'Design, Psychology, Hospitality, Counseling, Diplomacy, Creative Arts',
    harmonious: '1, 2, 5, 7',
    challenging: '4, 8, 9',
    signatureTip:
      'Avoid sharp angular breaks in your signature; compound name numbers 20 or 29 work best when supported by a strong Bhagyank 1 or 5.'
  },
  {
    num: 3,
    sanskrit: 'बृहस्पति • Guru (Jupiter)',
    dates: 'Born on 3rd, 12th, 21st, or 30th',
    title: 'The Counselor & Strategist',
    element: 'Akasha (Ether & Wisdom)',
    temperament:
      'Principled, expansive, articulate, and scholarly. Ruled by Brihaspati, Number 3 natives thrive where knowledge, ethics, and mentorship intersect.',
    career: 'Academia, Law, Finance, Advisory, Software Architecture, Publishing',
    harmonious: '1, 2, 3, 9',
    challenging: '6 (Venus), 5 (Mercury)',
    signatureTip:
      'Keep the first letter of your signature noticeably larger than the rest; compound numbers 21 (The Crown of the Magi) and 30 bring steady elevation.'
  },
  {
    num: 4,
    sanskrit: 'राहु • Rahu (North Node)',
    dates: 'Born on 4th, 13th, 22nd, or 31st',
    title: 'The Rebel Architect & Systems Builder',
    element: 'Vayu / Prithvi (Unorthodox Structure)',
    temperament:
      'Methodical, contrarian, and relentlessly practical. You question inherited conventions and often build disruptive systems, though sudden reversals can occur if your name vibration clashes.',
    career: 'Software Engineering, Data Science, Infrastructure, Operations, Exports',
    harmonious: '1, 5, 6, 7',
    challenging: '2, 8, 9',
    signatureTip:
      'Because 4 experiences sudden delays, align your spelled name to a Mercury (5) or Venus (6) vibration such as 14, 23, 32, or 41.'
  },
  {
    num: 5,
    sanskrit: 'बुध • Budh (Mercury)',
    dates: 'Born on 5th, 14th, or 23rd',
    title: 'The Alchemist of Commerce & Speed',
    element: 'Prithvi (Adaptable Earth)',
    temperament:
      'Quick-witted, versatile, persuasive, and resilient. Number 5 sits at the exact center of the 1–9 matrix, making it the universal bridge that gets along with almost every planetary ruler.',
    career: 'Fintech, Trading, Media, Startups, Marketing, International Commerce',
    harmonious: '1, 3, 5, 6',
    challenging: '2 (Moon — causes restlessness)',
    signatureTip:
      'Compound numbers 14 (movement & capital) and 23 (The Royal Star of the Lion) are the most sought-after commercial vibrations in Chaldean science.'
  },
  {
    num: 6,
    sanskrit: 'शुक्र • Shukra (Venus)',
    dates: 'Born on 6th, 15th, or 24th',
    title: 'The Patron of Luxury, Aesthetics & Magnetism',
    element: 'Jal (Refined Water)',
    temperament:
      'Charismatic, design-conscious, and magnetically attractive. Ruled by Shukracharya, Number 6 naturally draws wealth, hospitality, and loyal relationships.',
    career: 'Luxury D2C, Real Estate, UI/UX & Architecture, Cinema, Jewelry, Fashion',
    harmonious: '4, 5, 6, 8',
    challenging: '3 (Jupiter), 1 (Sun)',
    signatureTip:
      'Compound 15 and 24 bestow remarkable social grace and patronage from influential figures. Underline your signature with a single clean stroke.'
  },
  {
    num: 7,
    sanskrit: 'केतु • Ketu (South Node)',
    dates: 'Born on 7th, 16th, or 25th',
    title: 'The Mystic Researcher & Philosopher',
    element: 'Jal / Akasha (Intuitive Depth)',
    temperament:
      'Analytical, introspective, and spiritually perceptive. You rarely accept surface-level answers and excel in research, occult sciences, and deep technical problem-solving.',
    career: 'R&D, Cybersecurity, Philosophy, Astrology, Medicine, Independent Writing',
    harmonious: '1, 2, 4, 5',
    challenging: '8, 9',
    signatureTip:
      'Avoid compound 16 (The Shattered Citadel); instead tune your name spelling to 25 (wisdom through experience) or 14/23.'
  },
  {
    num: 8,
    sanskrit: 'शनि • Shani (Saturn)',
    dates: 'Born on 8th, 17th, or 26th',
    title: 'The Custodian of Karma, Scale & Endurance',
    element: 'Prithvi / Vayu (Deep Time)',
    temperament:
      'Misunderstood by amateurs, Number 8 is the signature of monumental endurance. Early life demands relentless effort, followed by unshakeable authority and industrial-scale wealth.',
    career: 'Manufacturing, Law, Judiciary, Heavy Engineering, Long-Term Investing, Mining',
    harmonious: '4, 5, 6',
    challenging: '1, 2, 9',
    signatureTip:
      'If born on the 8th or 26th, never keep your name total on 8 or 26—harmonize it with 5 (23/32) or 6 (15/24) to soften Saturn’s friction.'
  },
  {
    num: 9,
    sanskrit: 'मंगल • Mangal (Mars)',
    dates: 'Born on 9th, 18th, or 27th',
    title: 'The Commander & Humanitarian',
    element: 'Agni (Martial Fire)',
    temperament:
      'Courageous, decisive, protective, and unyielding under pressure. In Chaldean numerology, 9 is sacred because any number multiplied by 9 always reduces back to 9.',
    career: 'Defense, Surgery, Athletics, Venture Leadership, Real Estate, Social Reform',
    harmonious: '1, 3, 5, 9',
    challenging: '2, 4, 8',
    signatureTip:
      'Compound 27 (The Scepter) is exceptionally auspicious for leadership; avoid compound 18 as it creates internal family or legal friction.'
  }
];

// Classical Compound Numbers Glossary
const COMPOUND_NOTES = [
  {
    compound: '19 / 1',
    name: 'The Prince of Heaven (Surya)',
    note: 'Promises rise in honour, happiness, and fulfillment of long-term ambitions.'
  },
  {
    compound: '21 / 3',
    name: 'The Crown of the Magi (Guru)',
    note: 'A vibration of advancement and scholarly distinction after initial effort.'
  },
  {
    compound: '23 / 5',
    name: 'The Royal Star of the Lion (Budh)',
    note: 'Grants protection from high authorities and swift success in enterprise.'
  },
  {
    compound: '24 / 6',
    name: 'Love, Patronage & Wealth (Shukra)',
    note: 'Attracts loyal partnerships, aesthetic refinement, and financial magnetism.'
  },
  {
    compound: '27 / 9',
    name: 'The Scepter of Command (Mangal)',
    note: 'Rewards original intellect, productive authority, and fearless execution.'
  }
];

const NUMEROLOGY_FAQS = [
  {
    q: 'Why doesAstrolyn use the Chaldean system instead of the Pythagorean system?',
    a: 'While the Western Pythagorean system assigns numbers 1 to 9 mechanically in alphabetical order (A=1, B=2, C=3...), the ancient Chaldean and Vedic traditions assign values based on the actual phonetic sound-frequency (Nada) of each syllable, leaving 9 sacred and unassigned. In practical audits of thousands of businesses and individuals, Chaldean compound numbers (such as 23, 24, 19, and 37) prove far more accurate.'
  },
  {
    q: 'Do I need to change my name legally in the Gazette or Aadhaar for name correction to work?',
    a: 'In 95% of cases, no legal Gazette change is required. Phonetic and orthographic vibration works through active usage—updating your display name across professional profiles (LinkedIn, email signature, visiting cards, and daily handwritten signature) begins shifting your Namank resonance within 45 to 90 days.'
  },
  {
    q: 'What is the difference between Mulank (Psychic Number) and Bhagyank (Destiny Number)?',
    a: 'Your Mulank (calculated from your birth day alone, e.g., 14th = 1+4 = 5) governs your internal psychology, instincts, and first impression until age 32–35. Your Bhagyank (sum of your full DD + MM + YYYY) governs your broader life trajectory, career ceiling, and how the world responds to your efforts.'
  },
  {
    q: 'How do you audit a startup brand name or baby name?',
    a: 'We cross-check the founder’s or child’s Mulank, Bhagyank, and Janma Nakshatra against the Chaldean compound total of the proposed name, ensuring the first syllable, total compound number, and domain/company spelling sit in 100% planetary harmony.'
  }
];

// Helper: Reduce any multi-digit number to a single digit (1–9)
function reduceToSingle(num) {
  let n = Number(num) || 0;
  while (n > 9) {
    n = String(n)
      .split('')
      .reduce((acc, d) => acc + Number(d), 0);
  }
  return n;
}

export default function NumerologyContent() {
  const [fullName, setFullName] = useState('Rahul Sharma');
  const [dob, setDob] = useState('2004-11-14');
  const [selectedNumber, setSelectedNumber] = useState(NUMBER_ARCHETYPES[4]); // Default: Number 5
  const [openFaq, setOpenFaq] = useState(0);
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [auditForm, setAuditForm] = useState({
    name: '',
    phone: '',
    serviceType: 'Personal Name Correction',
    currentSpelling: ''
  });

  const numerologyScholars = ASTROLOGERS.slice(0, 4);

  // Real-Time Numerology & Lo Shu Grid Calculation
  const analysis = useMemo(() => {
    const cleanDob = dob || '2004-11-14';
    const parts = cleanDob.split('-'); // [YYYY, MM, DD]
    const yearStr = parts[0] || '2004';
    const monthStr = parts[1] || '11';
    const dayStr = parts[2] || '14';

    const mulank = reduceToSingle(Number(dayStr));
    const allDobDigits = `${dayStr}${monthStr}${yearStr}`
      .replace(/\D/g, '')
      .split('')
      .map(Number);

    const bhagyankSum = allDobDigits.reduce((a, b) => a + b, 0);
    const bhagyank = reduceToSingle(bhagyankSum);

    // Chaldean Name Calculation
    const letters = (fullName || '')
      .toUpperCase()
      .replace(/[^A-Z]/g, '')
      .split('');

    const letterBreakdown = letters.map((ch) => ({
      char: ch,
      val: CHALDEAN_MAP[ch] || 0
    }));

    const compoundNameTotal = letterBreakdown.reduce((sum, item) => sum + item.val, 0);
    const namank = compoundNameTotal > 0 ? reduceToSingle(compoundNameTotal) : 0;

    // Lo Shu Grid Frequency Count (Include raw DOB digits + Mulank + Bhagyank)
    const freq = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    allDobDigits.forEach((d) => {
      if (d >= 1 && d <= 9) freq[d] += 1;
    });
    if (mulank >= 1 && mulank <= 9) freq[mulank] += 1;
    if (bhagyank >= 1 && bhagyank <= 9) freq[bhagyank] += 1;

    // Check classical Lo Shu Planes
    const planes = [
      {
        name: 'Golden Raj Yoga (4–5–6)',
        active: freq[4] > 0 && freq[5] > 0 && freq[6] > 0,
        desc: 'Diagonal of fortune, leadership & high material attainment.'
      },
      {
        name: 'Silver Raj Yoga (2–5–8)',
        active: freq[2] > 0 && freq[5] > 0 && freq[8] > 0,
        desc: 'Diagonal of real estate, steady assets & grounded resilience.'
      },
      {
        name: 'Will Plane (9–5–1)',
        active: freq[9] > 0 && freq[5] > 0 && freq[1] > 0,
        desc: 'Vertical spine of executive determination and sovereign focus.'
      },
      {
        name: 'Practical Plane (8–1–6)',
        active: freq[8] > 0 && freq[1] > 0 && freq[6] > 0,
        desc: 'Bottom foundation row of execution, discipline & financial clarity.'
      }
    ];

    const mulankProfile =
      NUMBER_ARCHETYPES.find((n) => n.num === mulank) || NUMBER_ARCHETYPES[0];
    const bhagyankProfile =
      NUMBER_ARCHETYPES.find((n) => n.num === bhagyank) || NUMBER_ARCHETYPES[0];

    return {
      mulank,
      bhagyank,
      compoundNameTotal,
      namank,
      letterBreakdown,
      freq,
      planes,
      mulankProfile,
      bhagyankProfile
    };
  }, [fullName, dob]);

  // Standard Lo Shu 3x3 Layout Order:
  // [4, 9, 2]
  // [3, 5, 7]
  // [8, 1, 6]
  const LO_SHU_CELLS = [
    { num: 4, planet: 'Rahu', label: 'Wealth & Order' },
    { num: 9, planet: 'Mars', label: 'Fame & Courage' },
    { num: 2, planet: 'Moon', label: 'Intuition & Union' },
    { num: 3, planet: 'Jupiter', label: 'Wisdom & Growth' },
    { num: 5, planet: 'Mercury', label: 'Balance & Core' },
    { num: 7, planet: 'Ketu', label: 'Research & Depth' },
    { num: 8, planet: 'Saturn', label: 'Discipline & Assets' },
    { num: 1, planet: 'Sun', label: 'Career & Sovereignty' },
    { num: 6, planet: 'Venus', label: 'Luxury & Allies' }
  ];

  const handleAuditSubmit = (e) => {
    e.preventDefault();
    if (!auditForm.name.trim() || !auditForm.phone.trim()) return;
    setAuditSubmitted(true);
  };

  return (
    <div className="pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16">
        {/* =========================================================
            1. EDITORIAL MASTHEAD (Frameless & Human Typography)
           ========================================================= */}
        <header className="pb-10 sm:pb-12 border-b border-stone-800">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <span className="font-deva text-sm text-amber-400">
              अंक ज्योतिष एवं स्वर-स्पंदन विज्ञान • Vedic &amp; Chaldean Numerology
            </span>
            <span className="text-stone-400 uppercase tracking-[0.18em]">
              Mathematical Name &amp; Destiny Studio • Jaipur
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 items-end">
            <h1 className="lg:col-span-8 text-4xl sm:text-6xl lg:text-[64px] font-bold text-white tracking-tight leading-[1.04]">
              Every date has a rhythm; <span className="font-normal italic text-amber-400">every name has a frequency.</span>
            </h1>

            <p className="lg:col-span-4 text-xs sm:text-sm text-stone-400 leading-relaxed">
              In Vedic and Chaldean numerology, numbers are not abstract symbols—they are the mathematical expressions of the nine planetary forces (Navagraha). Discover your core triad below.
            </p>
          </div>
        </header>

        {/* =========================================================
            2. LIVE INTERACTIVE NUMEROLOGY & LO SHU STUDIO WORKBENCH
            (Zero AI Card Clutter — Clean Architectural Hairline Grid)
           ========================================================= */}
        <section className="py-12 sm:py-16 border-b border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT 5 COLUMNS: Minimalist Underline Input Console + Live Triad */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                  Interactive Vibrational Calculator
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  Compute Your Core Triad.
                </h2>
                <p className="text-xs sm:text-sm text-stone-400 mt-1.5 leading-relaxed">
                  Enter your full name and birth date to calculate your Mulank, Bhagyank, Chaldean Compound Number, and Lo Shu matrix in real time.
                </p>
              </div>

              {/* Clean Studio Underline Inputs */}
              <div className="space-y-6 pt-2">
                <div>
                  <label className="block text-xs font-medium text-stone-400">
                    Your Full Name or Brand Spelling
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Type any name or startup title..."
                    className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-3 text-base sm:text-lg font-bold text-white placeholder:text-stone-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-400">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-3 text-base sm:text-lg font-bold text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* 3-Column Architectural Number Readout */}
              <div className="grid grid-cols-3 border-y border-stone-800 divide-x divide-stone-800 py-6">
                <div className="pr-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
                    Mulank (Psychic)
                  </span>
                  <span className="block text-4xl sm:text-5xl font-bold text-amber-400 mt-2 leading-none">
                    0{analysis.mulank}
                  </span>
                  <span className="block text-xs text-stone-300 mt-2 font-medium truncate">
                    {analysis.mulankProfile.sanskrit.split('•')[1]}
                  </span>
                </div>

                <div className="px-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
                    Bhagyank (Destiny)
                  </span>
                  <span className="block text-4xl sm:text-5xl font-bold text-white mt-2 leading-none">
                    0{analysis.bhagyank}
                  </span>
                  <span className="block text-xs text-stone-300 mt-2 font-medium truncate">
                    {analysis.bhagyankProfile.sanskrit.split('•')[1]}
                  </span>
                </div>

                <div className="pl-4">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
                    Chaldean Name
                  </span>
                  <span className="block text-4xl sm:text-5xl font-bold text-emerald-400 mt-2 leading-none">
                    {analysis.compoundNameTotal}
                    <span className="text-lg font-normal text-stone-400">
                      /{analysis.namank}
                    </span>
                  </span>
                  <span className="block text-xs text-stone-300 mt-2 font-medium">
                    Compound Total
                  </span>
                </div>
              </div>

              {/* Live Phonetic Letter-by-Letter Breakdown */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400 mb-3">
                  Chaldean Letter Vibration Breakdown
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.letterBreakdown.map((item, idx) => (
                    <div
                      key={`${item.char}-${idx}`}
                      className="px-2.5 py-1.5 border border-stone-800 text-center min-w-[34px]"
                    >
                      <span className="block text-xs font-bold text-white">
                        {item.char}
                      </span>
                      <span className="block text-[10px] font-bold text-amber-400">
                        {item.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Interactive 3x3 Lo Shu Grid Blueprint & Synthesis */}
            <div className="lg:col-span-7 lg:border-l border-stone-800 lg:pl-12">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-stone-800">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                    Vedic Lo Shu Matrix (3×3 Sepharial Grid)
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                    Active vs. Missing Planetary Numbers in Your Birth Chart
                  </h3>
                </div>
                <span className="font-deva text-xs text-stone-400">
                  लो शू चक्र विश्लेषण
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 items-start">
                {/* 3x3 Architectural Grid */}
                <div className="md:col-span-7">
                  <div className="grid grid-cols-3 border-t border-l border-stone-700">
                    {LO_SHU_CELLS.map((cell) => {
                      const count = analysis.freq[cell.num];
                      const isPresent = count > 0;
                      const repeatedDigits = isPresent
                        ? String(cell.num).repeat(count)
                        : '—';

                      return (
                        <div
                          key={cell.num}
                          onClick={() => {
                            const found = NUMBER_ARCHETYPES.find(
                              (n) => n.num === cell.num
                            );
                            if (found) setSelectedNumber(found);
                          }}
                          className={`aspect-square p-3.5 sm:p-5 border-r border-b border-stone-700 flex flex-col justify-between cursor-pointer transition-colors ${
                            isPresent
                              ? 'bg-amber-400/10 hover:bg-amber-400/20'
                              : 'bg-transparent opacity-55 hover:opacity-90'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                              /{cell.num} · {cell.planet}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isPresent ? 'bg-amber-400' : 'bg-stone-700'
                              }`}
                            />
                          </div>

                          <div className="my-1">
                            <span
                              className={`text-2xl sm:text-3xl font-bold tracking-widest ${
                                isPresent ? 'text-amber-400' : 'text-stone-600'
                              }`}
                            >
                              {repeatedDigits}
                            </span>
                          </div>

                          <p className="text-[11px] text-stone-300 font-medium truncate">
                            {cell.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-stone-400 mt-2.5">
                    *Highlighted cells indicate planetary numbers present in your birth date + Mulank &amp; Bhagyank.
                  </p>
                </div>

                {/* Right 5 Cols inside Synthesis: Plane Activation & Triad Reading */}
                <div className="md:col-span-5 space-y-6">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400 mb-3">
                      Key Yoga &amp; Plane Status
                    </span>
                    <div className="divide-y divide-stone-800 border-y border-stone-800">
                      {analysis.planes.map((plane) => (
                        <div key={plane.name} className="py-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-white">
                              {plane.name}
                            </span>
                            <span
                              className={`text-[10px] font-extrabold uppercase tracking-wider ${
                                plane.active ? 'text-emerald-400' : 'text-stone-400'
                              }`}
                            >
                              {plane.active ? '● Active' : 'Partial'}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">
                            {plane.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Synthesis Note */}
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                      Your Triad Summary
                    </span>
                    <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">
                      With <strong>Mulank {analysis.mulank}</strong> ({analysis.mulankProfile.title}) and{' '}
                      <strong>Bhagyank {analysis.bhagyank}</strong>, your most harmonious name vibrations are{' '}
                      <strong className="text-white">{analysis.mulankProfile.harmonious}</strong>.
                    </p>
                    <Link
                      href="/#astrologers"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:underline"
                    >
                      <span>Verify if Compound {analysis.compoundNameTotal} suits your chart</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. THE 9 PLANETARY ARCHETYPES (Interactive Editorial Ledger)
           ========================================================= */}
        <section className="py-16 border-b border-stone-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Navagraha Number Encyclopedia
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-1">
                Explore Numbers 01 through 09.
              </h2>
            </div>

            {/* Minimalist 1 to 9 Number Selector */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              {NUMBER_ARCHETYPES.map((item) => {
                const active = selectedNumber.num === item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setSelectedNumber(item)}
                    className={`w-10 h-10 text-xs sm:text-sm font-bold border transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'border-amber-400 bg-amber-400 text-stone-950'
                        : 'border-stone-800 text-stone-300 hover:border-amber-400/50 hover:text-white'
                    }`}
                  >
                    0{item.num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Number Full Editorial Specification */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
            {/* Left 4 Cols: Giant Editorial Number & Planetary Identity */}
            <div className="lg:col-span-4">
              <span className="text-6xl sm:text-8xl font-bold text-amber-400 leading-none block">
                0{selectedNumber.num}
              </span>
              <p className="font-deva text-base text-white mt-4">
                {selectedNumber.sanskrit}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                {selectedNumber.title}
              </h3>
              <p className="text-xs text-stone-400 mt-1.5">{selectedNumber.dates}</p>

              <div className="mt-6 pt-5 border-t border-stone-800 space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-400">Elemental Nature:</span>
                  <strong className="text-white">{selectedNumber.element}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Friendly Vibrations:</span>
                  <strong className="text-emerald-400">{selectedNumber.harmonious}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Caution Vibrations:</span>
                  <strong className="text-rose-400">{selectedNumber.challenging}</strong>
                </div>
              </div>
            </div>

            {/* Right 8 Cols: Temperament, Career & Signature Rules */}
            <div className="lg:col-span-8 lg:border-l border-stone-800 lg:pl-12 divide-y divide-stone-800">
              <div className="pb-6">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                  01 / Psychological &amp; Karmic Signature
                </span>
                <p className="text-sm sm:text-lg text-stone-200 mt-2 leading-relaxed">
                  {selectedNumber.temperament}
                </p>
              </div>

              <div className="py-6">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                  02 / Natural Career &amp; Industry Alignment
                </span>
                <p className="text-sm sm:text-base font-bold text-white mt-2">
                  {selectedNumber.career}
                </p>
              </div>

              <div className="pt-6">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                  03 / Name Spelling &amp; Signature Geometry
                </span>
                <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                  {selectedNumber.signatureTip}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. CLASSICAL COMPOUND NUMBERS LEDGER + NAME AUDIT DESK
           ========================================================= */}
        <section className="py-16 border-b border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 6 Cols: Sacred Chaldean Compound Numbers */}
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                The Hidden Octave (10 to 52)
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-1.5">
                Why Compound Numbers Matter More Than Single Digits.
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-2.5 leading-relaxed">
                Two names can both reduce to Number 1—yet Compound 19 (“The Prince of Heaven”) brings effortless rise, whereas Compound 28 (“The Contrarian”) brings legal and partnership trials unless corrected.
              </p>

              <div className="mt-8 divide-y divide-stone-800 border-y border-stone-800">
                {COMPOUND_NOTES.map((item) => (
                  <div key={item.compound} className="py-4 flex items-start gap-5">
                    <span className="text-xl sm:text-2xl font-bold text-amber-400 shrink-0 w-16">
                      {item.compound}
                    </span>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">
                        {item.name}
                      </h4>
                      <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Cols: Minimalist Underline Name / Startup Correction Form */}
            <div className="lg:col-span-6 lg:border-l border-stone-800 lg:pl-12">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                1-on-1 Phonetic &amp; Spelling Audit
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
                Request a Personal, Baby, or Startup Name Alignment.
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
                Our senior numerologists cross-verify your birth Nakshatra, Lagna lord, Mulank, and Bhagyank before prescribing harmonious name spellings and mobile/bank account endings.
              </p>

              {auditSubmitted ? (
                <div className="mt-8 py-8 border-y border-stone-800 space-y-3">
                  <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-bold">
                    <Check className="w-4 h-4" />
                    <span>Name Alignment Request Registered</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    Thank you, <strong className="text-white">{auditForm.name}</strong>. Our Jaipur Numerology desk will connect with you on <strong className="text-amber-400">+91 {auditForm.phone}</strong> with your preliminary compound report.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAuditSubmitted(false);
                      setAuditForm({
                        name: '',
                        phone: '',
                        serviceType: 'Personal Name Correction',
                        currentSpelling: ''
                      });
                    }}
                    className="text-xs font-bold text-amber-400 hover:underline cursor-pointer"
                  >
                    Submit another name →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuditSubmit} className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-medium text-stone-400">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={auditForm.name}
                        onChange={(e) =>
                          setAuditForm({ ...auditForm, name: e.target.value })
                        }
                        placeholder="Rahul Sharma"
                        className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-2.5 text-sm text-white placeholder:text-stone-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-stone-400">
                        WhatsApp Number *
                      </label>
                      <div className="flex items-center border-b border-stone-800 focus-within:border-amber-400">
                        <span className="text-sm text-stone-400 pr-2.5">+91</span>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={auditForm.phone}
                          onChange={(e) =>
                            setAuditForm({
                              ...auditForm,
                              phone: e.target.value.replace(/\D/g, '')
                            })
                          }
                          placeholder="98765 43210"
                          className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-stone-600 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-400 mb-2">
                      Consultation Scope
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        'Personal Name Correction',
                        'Startup / Brand Naming',
                        'Newborn Baby Naming',
                        'Mobile & Vehicle Number'
                      ].map((scope) => {
                        const active = auditForm.serviceType === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() =>
                              setAuditForm({ ...auditForm, serviceType: scope })
                            }
                            className={`py-2.5 px-3 text-left text-xs border transition-colors cursor-pointer ${
                              active
                                ? 'border-amber-400 text-amber-400 font-bold'
                                : 'border-stone-800 text-stone-400 hover:text-white'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-400">
                      Proposed Spelling &amp; Date of Birth
                    </label>
                    <input
                      type="text"
                      value={auditForm.currentSpelling}
                      onChange={(e) =>
                        setAuditForm({
                          ...auditForm,
                          currentSpelling: e.target.value
                        })
                      }
                      placeholder="e.g., Astrolyn Technologies • DOB 14-11-2004"
                      className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-2.5 text-sm text-white placeholder:text-stone-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#f5df4d] hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer"
                  >
                    <span>Book Name Vibration Audit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* =========================================================
            5. ACCORDION FAQ SECTION (Minimalist Horizontal Rows)
           ========================================================= */}
        <section className="pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Methodology &amp; Doubts
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 tracking-tight">
                Frequently Asked Questions.
              </h2>
              <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
                Have a specific question about lucky mobile digits or business incorporation dates?{' '}
                <Link
                  href="/#astrologers"
                  className="text-amber-400 font-semibold hover:underline"
                >
                  Talk to a Numerologist →
                </Link>
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-stone-800 border-y border-stone-800">
              {NUMEROLOGY_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                        {item.q}
                      </span>
                      <span className="w-7 h-7 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 group-hover:border-amber-400 group-hover:text-amber-400 shrink-0">
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-xs sm:text-sm text-stone-400 leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================
          6. WARM YELLOW NUMEROLOGY SCHOLARS STRIP (Matches Vastu/About Us)
         ========================================================= */}
      <section className="mt-24 bg-[#f5df4d] py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-950/15">
            <div>
              <p className="font-deva text-sm font-bold text-stone-800">
                प्रमाणित अंक ज्योतिष एवं नामकरण विशेषज्ञ
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 tracking-tight mt-0.5">
                Consult Senior Vedic &amp; Chaldean Numerologists.
              </h2>
            </div>
            <Link
              href="/#astrologers"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-stone-950 hover:underline"
            >
              <span>View All 1,500+ Verified Acharyas</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
            {numerologyScholars.map((astro, idx) => (
              <Link
                key={`${astro.id}-${idx}`}
                href="/#astrologers"
                className="group flex items-center gap-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={astro.avatar}
                  alt={astro.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-stone-950 shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-stone-950 group-hover:underline truncate">
                    {astro.name}
                  </h3>
                  <p className="text-xs font-semibold text-stone-800 truncate">
                    Chaldean &amp; Lo Shu Specialist
                  </p>
                  <p className="text-xs text-stone-900 font-bold mt-0.5">
                    {astro.experience} Yrs • ₹{astro.price}/min
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}