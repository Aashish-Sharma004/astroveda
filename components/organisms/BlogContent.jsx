// components/organisms/BlogContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft, Search, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const CATEGORIES = [
  'All Stories',
  'Planetary Transits',
  'Marriage & Synastry',
  'Career & Wealth',
  'Kundli Yoga',
  'Vastu & Space'
];

const STORIES = [
  {
    id: 'saturn-pisces-2026-guide',
    category: 'Planetary Transits',
    hindiTag: 'शनि गोचर • साढ़ेसाती विशेष',
    title: 'Saturn in Pisces (2026–2027): What the Final Phase of Sade Sati Really Means for Your Career',
    subtitle:
      'Why Shani never denies success permanently—and how the final 14 months of Sade Sati consistently bring the biggest professional breakthroughs of the decade.',
    author: 'Acharya Ranjan Shastri',
    authorRole: 'Senior Parashari & KP Astrologer',
    authorAvatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80',
    date: 'Nov 12, 2026',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=85',
    imageCaption: 'Night sky observation — Saturn moving through the water sign of Meena (Pisces).',
    quote:
      'Saturn never denies what is yours by karma; he only delays the harvest until your foundation can hold the weight of success.',
    content: [
      'Few words in Indian households create as much immediate worry as "Sade Sati" or "Shani Mahadasha." Yet if you open classical texts like the Brihat Parashara Hora Shastra, Saturn (Shani) is never described as an enemy of human progress. He is the planet of structure, patience, and earned authority.',
      'As Saturn moves through the water sign of Pisces (Meena Rashi), ruled by Jupiter, the energy shifts from relentless external hustle to deep internal clarity. Where previous transits tested how hard you could work, this transit tests how honest your priorities are.',
      'After analyzing more than 4,000 career charts (Dashamsha D10) in Jaipur over the past decade, one pattern is unmistakable: the largest promotions, business turnarounds, and property acquisitions frequently happen in the final 14 months of Sade Sati—right before Saturn leaves the 2nd house from your natal Moon.',
      'Instead of spending money on fear-driven rituals, classical Vedic wisdom recommends three simple practices during heavy Saturn phases: keeping your word in every professional commitment, maintaining a fixed morning routine before sunrise, and treating delays as preparation rather than rejection.'
    ]
  },
  {
    id: 'manglik-dosha-myths-vs-reality',
    category: 'Marriage & Synastry',
    hindiTag: 'कुंडली मिलान और मंगल दोष',
    title: 'Is Manglik Dosha Really a Dealbreaker? 7 Classical Exceptions Most Apps Ignore',
    subtitle:
      'Before calling off a promising relationship over a software-generated Manglik alert, here is how real Acharyas check Mars cancellation in the Navamsa chart.',
    author: 'Dr. Maitreyi Deshmukh',
    authorRole: 'Marriage & Navamsa Specialist',
    authorAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    date: 'Nov 10, 2026',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Understanding Mars placement beyond automated 36-point Gun Milan.',
    quote:
      'The birth chart shows the wedding ceremony; the Navamsa (D9) chart shows the friendship between two people ten years into marriage.',
    content: [
      'Every single day, couples come to us in panic because a free website flagged one partner as "Manglik" and flashed a red warning on screen. What automated software rarely tells you is that Mars placed in the 1st, 4th, 7th, 8th, or 12th house is only the starting point—not the final verdict.',
      'Classical Parashari texts list more than a dozen automatic cancellations (Manglik Parihar). For example, if Mars sits in its own sign (Aries or Scorpio), is exalted in Capricorn, or receives a direct aspect from a strong Jupiter (Guru), the harshness of Kuja Dosha neutralizes naturally.',
      'Furthermore, after age 28, Mars matures significantly in a native’s chart. Looking at the 36 Ashtakoot points without checking the Navamsa (D9) chart is like judging a book by its page count.'
    ]
  },
  {
    id: 'job-switch-vs-business-d10-chart',
    category: 'Career & Wealth',
    hindiTag: 'दशमांश कुंडली और कर्म क्षेत्र',
    title: 'Job Switch or Own Business? How to Read Your 10th House & Dashamsha (D10) Chart',
    subtitle:
      'Confused between corporate stability, an abroad onsite role, or launching your own venture? Your 6th and 7th house planetary lords hold the exact timeline.',
    author: 'Acharya Vikramaditya Joshi',
    authorRole: 'KP & Corporate Career Advisor',
    authorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80',
    date: 'Nov 07, 2026',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Divisional tenth chart (D10) analysis for career transitions.',
    quote:
      'Burnout rarely comes from hard work; it comes from living a 7th-house entrepreneurial chart inside a 6th-house salaried routine.',
    content: [
      'When you feel stuck at work, the first instinct is to update your resume or dream of starting a business. In Vedic astrology, career clarity comes from comparing two specific houses in your birth chart and Dashamsha (D10): the 6th house of service and the 7th house of independent trade.',
      'When your 6th house and 10th house are linked with Saturn, Sun, or Jupiter, you thrive in leadership roles inside established organizations, civil services, or global enterprises. When Mercury, Rahu, or Mars dominates the 7th and 11th houses, salaried routines feel suffocating and entrepreneurship becomes your natural path.'
    ]
  },
  {
    id: 'vastu-for-work-from-home-desk',
    category: 'Vastu & Space',
    hindiTag: 'वास्तु शास्त्र • पंचमहाभूत संतुलन',
    title: '5 Simple Vastu Adjustments for Your Study & Work Desk That Require Zero Renovation',
    subtitle:
      'Feeling drained or distracted while working on your laptop? Adjust your seating direction, daylight flow, and desk orientation without breaking a wall.',
    author: 'Acharya Devika Nair',
    authorRole: 'Architectural Vastu Consultant',
    authorAvatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=240&auto=format&fit=crop&q=80',
    date: 'Nov 03, 2026',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Natural morning light and directional alignment in modern workspaces.',
    quote:
      'Vastu Shastra was never meant to be a demolition manual; it is the quiet art of letting sunlight and air move where they belong.',
    content: [
      'Real Vastu Shastra has nothing to do with breaking walls or buying expensive crystal items. It is the ancient architectural science of aligning your living and working space with natural sunlight, magnetic flow, and the five elements.',
      'If you work on a laptop for 8+ hours a day, simply facing East or North while seated, keeping a solid wall behind your chair, and keeping the North-East corner of your desk free of tangled cables can dramatically improve your focus and mental calm.'
    ]
  },
  {
    id: 'rahu-mahadasha-survival-guide',
    category: 'Kundli Yoga',
    hindiTag: 'राहु महादशा और मानसिक शांति',
    title: 'Navigating the 18 Years of Rahu Mahadasha: Turning Restlessness into Ambition',
    subtitle:
      'Rahu brings sudden rise, foreign travel, and unconventional success—but also overthinking. Here is how to ground your Moon during nodal periods.',
    author: 'Acharya Sumedh Kulkarni',
    authorRole: 'Nadi & Nakshatra Scholar',
    authorAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240&auto=format&fit=crop&q=80',
    date: 'Oct 29, 2026',
    readTime: '7 min read',
    image:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'The North and South lunar nodes in Vedic psychology.',
    quote:
      'Rahu gives you the speed to conquer the modern world; Jupiter gives you the wisdom to remember why you started.',
    content: [
      'Rahu is the great amplifier of the zodiac. Whatever house Rahu occupies in your Janam Kundli becomes the center of your deepest ambition during its 18-year Mahadasha. It is the planet behind sudden breakthroughs in technology, media, exports, and overseas settlement.',
      'Because Rahu has a head but no physical body, it never knows when to stop desiring more. The classical remedy to balance Rahu is strengthening Jupiter (wisdom and mentorship) and calming the Moon (hydration, stillness, and evening digital detox).'
    ]
  },
  {
    id: '27-nakshatras-secret-personality',
    category: 'Kundli Yoga',
    hindiTag: '२७ नक्षत्र और जन्म तारा',
    title: 'Why Your Birth Nakshatra Reveals More About Your Destiny Than Your Zodiac Sign',
    subtitle:
      'Two people with the same Rashi can live completely different lives. Discover how the 27 Lunar Mansions shape your intuition, marriage, and Dasha.',
    author: 'Acharya Ranjan Shastri',
    authorRole: 'Senior Parashari & KP Astrologer',
    authorAvatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=240&auto=format&fit=crop&q=80',
    date: 'Oct 24, 2026',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'The 27 Lunar Mansions along the ecliptic belt.',
    quote:
      'Your Sun sign is your outer coat; your Janma Nakshatra is the actual rhythm of your mind.',
    content: [
      'Western horoscopes look at where the Sun was during your birth month. Vedic astrology looks at the Moon—and more specifically, which of the 27 Nakshatras (star constellations) the Moon occupied at the exact minute you were born.',
      'Your Janma Nakshatra not only describes your emotional wiring and instinctual reactions, it also determines the exact starting planet of your 120-year Vimshottari Dasha timeline.'
    ]
  }
];

export default function BlogContent() {
  const [activeCategory, setActiveCategory] = useState('All Stories');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStory, setActiveStory] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredStories = STORIES.filter((story) => {
    const matchesCat =
      activeCategory === 'All Stories' || story.category === activeCategory;
    const matchesSearch =
      story.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const leadStory = filteredStories[0] || STORIES[0];
  const editorsPicks = STORIES.slice(1, 4);
  const moreStories =
    activeCategory === 'All Stories' && !searchQuery
      ? STORIES.slice(1)
      : filteredStories.slice(1);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  // =========================================================
  // HUMAN EDITORIAL READER VIEW (Clean, Frameless, Print-Like)
  // =========================================================
  if (activeStory) {
    return (
      <article className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-24">
        {/* Minimal Back Link */}
        <button
          type="button"
          onClick={() => {
            setActiveStory(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-400 hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Journal</span>
        </button>

        {/* Story Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-bold text-amber-400 uppercase tracking-wider">
              {activeStory.category}
            </span>
            <span className="text-stone-600">•</span>
            <span className="font-deva text-stone-300">{activeStory.hindiTag}</span>
            <span className="text-stone-600">•</span>
            <span className="text-stone-400">{activeStory.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mt-3 leading-[1.12]">
            {activeStory.title}
          </h1>

          <p className="text-base sm:text-xl text-stone-300 mt-4 leading-relaxed">
            {activeStory.subtitle}
          </p>

          {/* Clean Author Byline */}
          <div className="mt-8 pt-6 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeStory.authorAvatar}
                alt={activeStory.author}
                className="w-11 h-11 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-bold text-white">{activeStory.author}</p>
                <p className="text-xs text-stone-400">
                  {activeStory.authorRole} · Published {activeStory.date}
                </p>
              </div>
            </div>

            <Link
              href="/#astrologers"
              className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:underline"
            >
              <span>Consult {activeStory.author.split(' ')[0]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Unboxed Editorial Photograph + Caption */}
        <figure className="my-10">
          <div className="overflow-hidden rounded-xl aspect-[16/9] bg-stone-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeStory.image}
              alt={activeStory.title}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 text-xs text-stone-400">
            {activeStory.imageCaption}
          </figcaption>
        </figure>

        {/* Essay Body with Natural Pull-Quote */}
        <div className="max-w-2xl mx-auto space-y-6 text-base sm:text-[18px] text-stone-200 leading-[1.85]">
          {activeStory.content.map((para, idx) => (
            <React.Fragment key={idx}>
              <p>{para}</p>
              {idx === 1 && (
                <blockquote className="my-10 py-2 pl-6 border-l-2 border-amber-400 text-xl sm:text-2xl font-normal italic text-white leading-snug">
                  “{activeStory.quote}”
                </blockquote>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Minimalist Bottom Author Footnote */}
        <div className="max-w-2xl mx-auto mt-14 pt-8 border-t border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-bold text-white">
              Have a question about your own Janam Kundli?
            </p>
            <p className="text-xs text-stone-400 mt-0.5">
              Speak directly with {activeStory.author} or our verified Acharyas.
            </p>
          </div>
          <Link
            href="/#astrologers"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#f5df4d] text-stone-950 text-xs sm:text-sm font-bold hover:bg-amber-300 transition-colors shrink-0"
          >
            <span>Talk to an Acharya</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    );
  }

  // =========================================================
  // MAIN HUMAN-DESIGNED EDITORIAL PAGE (Frameless & Asymmetric)
  // =========================================================
  return (
    <div className="pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        {/* =========================================================
            1. NATURAL HUMAN HEADER + NAV BAR (No Fake Tickers or Pills)
           ========================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-800">
          <div>
            <p className="font-deva text-sm text-amber-400">
              ज्योतिष एवं आध्यात्मिक पत्रिका
            </p>
            <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mt-1">
              {SITE_CONFIG.brandName} <span className="font-normal italic text-stone-400">Journal</span>
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-stone-400 max-w-sm leading-relaxed">
            Essays on Vedic astrology, planetary timing, marriage compatibility, and conscious living—written by practicing Acharyas in Jaipur.
          </p>
        </div>

        {/* Clean Underline Category Tabs + Minimal Search */}
        <div className="py-4 border-b border-stone-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs sm:text-sm whitespace-nowrap py-1 transition-colors cursor-pointer ${
                    active
                      ? 'text-amber-400 font-bold underline underline-offset-8 decoration-2'
                      : 'text-stone-400 hover:text-white font-medium'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center border-b border-stone-800 focus-within:border-amber-400 w-full lg:w-60 pb-1">
            <Search className="w-3.5 h-3.5 text-stone-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-stone-500 focus:outline-none"
            />
          </div>
        </div>

        {/* =========================================================
            2. ASYMMETRIC MAGAZINE SPREAD (Left Feature + Right Picks)
            Notice: Zero card boxes! Photos sit directly on the canvas.
           ========================================================= */}
        <section className="pt-10 sm:pt-12 pb-14 border-b border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* LEFT 7 COLUMNS: Lead Unboxed Feature Story */}
            <div
              onClick={() => {
                setActiveStory(leadStory);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="lg:col-span-7 cursor-pointer group"
            >
              <div className="overflow-hidden rounded-xl aspect-[16/10] bg-stone-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leadStory.image}
                  alt={leadStory.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="mt-5 flex items-center gap-2.5 text-xs">
                <span className="font-bold text-amber-400 uppercase tracking-wider">
                  {leadStory.category}
                </span>
                <span className="text-stone-600">•</span>
                <span className="font-deva text-stone-400">{leadStory.hindiTag}</span>
                <span className="text-stone-600">•</span>
                <span className="text-stone-400">{leadStory.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-2.5 leading-[1.16] group-hover:underline decoration-amber-400 decoration-2 underline-offset-4">
                {leadStory.title}
              </h2>

              <p className="text-sm sm:text-base text-stone-300 mt-3 leading-relaxed">
                {leadStory.subtitle}
              </p>

              <div className="mt-5 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leadStory.authorAvatar}
                  alt={leadStory.author}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-xs text-stone-400">
                  By <strong className="text-white">{leadStory.author}</strong> · {leadStory.date}
                </span>
              </div>
            </div>

            {/* RIGHT 5 COLUMNS: Editor's Picks (Horizontal Thumbnail + Text List) */}
            <div className="lg:col-span-5 lg:border-l border-stone-800/90 lg:pl-10">
              <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Essential Reading
                </h3>
                <span className="font-deva text-xs text-amber-400">प्रमुख लेख</span>
              </div>

              <div className="divide-y divide-stone-800/80">
                {editorsPicks.map((pick) => (
                  <article
                    key={pick.id}
                    onClick={() => {
                      setActiveStory(pick);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="py-6 first:pt-5 last:pb-0 grid grid-cols-12 gap-4 items-center cursor-pointer group"
                  >
                    <div className="col-span-8 pr-2">
                      <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                        {pick.category}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-white mt-1 leading-snug group-hover:underline decoration-amber-400 underline-offset-4 line-clamp-2">
                        {pick.title}
                      </h4>
                      <p className="text-[11px] text-stone-400 mt-2">
                        {pick.author} · {pick.readTime}
                      </p>
                    </div>

                    <div className="col-span-4 overflow-hidden rounded-lg aspect-[4/3] bg-stone-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pick.image}
                        alt={pick.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </article>
                ))}
              </div>

              {/* Quiet Editorial Note Instead of an AI Widget */}
              <div className="mt-8 pt-6 border-t border-stone-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">
                    Confused about your current Dasha?
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Generate your free Lagna &amp; Navamsa chart in 10 seconds.
                  </p>
                </div>
                <Link
                  href="/#kundli"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:underline shrink-0"
                >
                  <span>Free Kundli</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. FRAMELESS 3-COLUMN EDITORIAL GRID (No Card Boxes!)
            Just like Kinfolk / Apple / Medium — image + open text below
           ========================================================= */}
        <section className="pt-14">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Latest from our Acharyas
            </h2>
            <span className="text-xs text-stone-400">
              {moreStories.length} {moreStories.length === 1 ? 'story' : 'stories'}
            </span>
          </div>

          {moreStories.length === 0 ? (
            <div className="py-16 text-center border-y border-stone-800">
              <p className="text-base font-bold text-white">
                No stories found matching &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All Stories');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-bold text-amber-400 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {moreStories.map((story) => (
                <article
                  key={story.id}
                  onClick={() => {
                    setActiveStory(story);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    {/* Frameless Photo */}
                    <div className="overflow-hidden rounded-xl aspect-[16/10] bg-stone-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={story.image}
                        alt={story.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>

                    {/* Open Meta & Title Below Photo (Zero Box Padding) */}
                    <div className="mt-4 flex items-center gap-2 text-xs">
                      <span className="font-bold text-amber-400">
                        {story.category}
                      </span>
                      <span className="text-stone-600">·</span>
                      <span className="text-stone-400">{story.readTime}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5 leading-snug group-hover:underline decoration-amber-400 underline-offset-4">
                      {story.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                      {story.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-800/60 flex items-center justify-between text-xs text-stone-400">
                    <span>By <strong className="text-stone-200">{story.author}</strong></span>
                    <span>{story.date}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* =========================================================
          4. WARM YELLOW EDITORIAL DISPATCH BANNER (Matches About Us)
         ========================================================= */}
      <section className="mt-24 bg-[#f5df4d] py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="font-deva text-sm font-bold text-stone-800">
              साप्ताहिक पंचांग और राशिफल पत्र
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 tracking-tight mt-1">
              Sunday Morning Planetary Dispatch.
            </h2>
            <p className="text-xs sm:text-sm text-stone-900 font-medium mt-2 max-w-xl leading-relaxed">
              Every Sunday at 7:00 AM IST, our senior Acharyas send out one concise letter covering the week’s major planetary transits, Rahu Kaal timings, and auspicious Muhurats.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="p-4 rounded-2xl bg-stone-950 text-emerald-400 text-xs sm:text-sm font-bold flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>You are on the Sunday morning list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3.5 rounded-xl bg-[#ffffff] text-stone-950 placeholder:text-stone-500 text-xs sm:text-sm font-medium border border-stone-950/15 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-stone-950 hover:bg-stone-800 text-[#ffffff] font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Join Free
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}