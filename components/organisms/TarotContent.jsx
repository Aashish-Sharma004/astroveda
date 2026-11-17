// components/organisms/TarotContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, RotateCcw, Plus, Minus, Check } from 'lucide-react';
import { ASTROLOGERS } from '@/config/siteConfig';

const ARCANA_DECK = [
  {
    id: 'magician',
    roman: 'I',
    name: 'The Magician',
    sanskrit: 'संकल्प एवं बुध तत्व · Will & Skill',
    vedicGraha: 'Budh (Mercury)',
    element: 'Vayu (Air)',
    upright: 'Mastery of craft, decisive execution, turning raw intellect into tangible architecture.',
    shadow: 'Scattered focus, unfulfilled potential, or over-engineering without action.',
    careerCounsel:
      'You already hold every tool required for your next transition. Stop waiting for external permission—consolidate your skills and ship the work.',
    loveCounsel:
      'Clear, honest dialogue dissolves months of silent assumption. Speak your true intention without performance.',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'high-priestess',
    roman: 'II',
    name: 'The High Priestess',
    sanskrit: 'अंतर्ज्ञान एवं चंद्र-केतु · Sacred Silence',
    vedicGraha: 'Chandra & Ketu (Moon–South Node)',
    element: 'Jal (Water)',
    upright: 'Unspoken intuition, hidden variables coming to light, strategic restraint.',
    shadow: 'Ignoring gut instinct, seeking validation from noisy crowds, emotional withdrawal.',
    careerCounsel:
      'Not every strategic move should be announced prematurely. Observe the room, read between the lines of the contract, and let timing ripen.',
    loveCounsel:
      'Depth grows in quietness. Trust what you sense beneath the surface rather than what is merely promised.',
    image:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'empress',
    roman: 'III',
    name: 'The Empress',
    sanskrit: 'प्रकृति एवं शुक्र वैभव · Creative Abundance',
    vedicGraha: 'Shukra (Venus)',
    element: 'Prithvi (Earth)',
    upright: 'Fertile creation, aesthetic refinement, material comfort, and grounded nourishment.',
    shadow: 'Creative exhaustion, neglecting self-preservation, or over-dependence on approval.',
    careerCounsel:
      'A fertile cycle for design, product creation, real estate, and brand building. Lead through warmth and quality rather than rush.',
    loveCounsel:
      'A period of emotional generosity, domestic harmony, and deepening commitment.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'hermit',
    roman: 'IX',
    name: 'The Hermit',
    sanskrit: 'आत्म-चिंतन एवं शनि-केतु · The Inner Lantern',
    vedicGraha: 'Shani & Ketu (Saturn–South Node)',
    element: 'Prithvi (Earth)',
    upright: 'Solitary mastery, deep research, stepping back from noise to find original truth.',
    shadow: 'Over-isolation, analysis paralysis, or refusing wise counsel.',
    careerCounsel:
      'Step away from short-term distractions. Deep study, technical upskilling, or independent consulting will yield lasting authority.',
    loveCounsel:
      'Understanding your own emotional boundaries is the prerequisite to an equal partnership.',
    image:
      'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'wheel',
    roman: 'X',
    name: 'Wheel of Fortune',
    sanskrit: 'कालचक्र एवं गुरु गोचर · Turning of Karma',
    vedicGraha: 'Brihaspati & Rahu (Jupiter–North Node)',
    element: 'Agni (Fire)',
    upright: 'A decisive shift in Dasha momentum, serendipitous meetings, karmic acceleration.',
    shadow: 'Resisting necessary change or clinging to an outgrown chapter.',
    careerCounsel:
      'An external window of opportunity is opening rapidly. Say yes to the pivotal introduction or relocation before the cycle turns.',
    loveCounsel:
      'Long-stagnant dynamics shift suddenly; a fated meeting or milestone conversation is indicated.',
    image:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'star',
    roman: 'XVII',
    name: 'The Star',
    sanskrit: 'आशा एवं कुंभ राशि · Renewal & North Star',
    vedicGraha: 'Shani & Shukra (Aquarius Axis)',
    element: 'Vayu (Air)',
    upright: 'Clarity after a storm, long-term vision, healing, and authentic alignment.',
    shadow: 'Cynicism, self-doubt, or losing sight of your long-range horizon.',
    careerCounsel:
      'After a demanding period of restructuring, your reputation and clarity are entering a calm, luminous phase. Build for the next five years.',
    loveCounsel:
      'Guarded walls soften; vulnerability and mutual trust restore effortless connection.',
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'sun',
    roman: 'XIX',
    name: 'The Sun',
    sanskrit: 'सूर्य तेज एवं स्पष्टता · Sovereign Clarity',
    vedicGraha: 'Surya (The Sun)',
    element: 'Agni (Solar Fire)',
    upright: 'Unmistakable vitality, public recognition, truth, and earned triumph.',
    shadow: 'Ego friction or overpromising timelines.',
    careerCounsel:
      'Ambiguity clears away. High visibility, leadership elevation, and successful launches are strongly supported.',
    loveCounsel:
      'Warmth, celebration, and transparent joy shared between partners and family.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80'
  }
];

const SUIT_CORRESPONDENCES = [
  {
    suit: 'Suit of Wands',
    element: 'Agni Tattva (Fire)',
    rashis: 'Aries · Leo · Sagittarius',
    domain: 'Ambition, Enterprise, Courage & Creative Spark',
    description:
      'Governs career initiative, startup momentum, and how you channel personal willpower into action.'
  },
  {
    suit: 'Suit of Cups',
    element: 'Jal Tattva (Water)',
    rashis: 'Cancer · Scorpio · Pisces',
    domain: 'Intimacy, Intuition, Family & Emotional Truth',
    description:
      'Reflects relationship synastry, unspoken emotional bonds, healing, and creative sensitivity.'
  },
  {
    suit: 'Suit of Swords',
    element: 'Vayu Tattva (Air)',
    rashis: 'Gemini · Libra · Aquarius',
    domain: 'Logic, Contracts, Conflict Resolution & Clarity',
    description:
      'Cuts through illusion, mental anxiety, legal/strategic decisions, and communication bottlenecks.'
  },
  {
    suit: 'Suit of Pentacles',
    element: 'Prithvi Tattva (Earth)',
    rashis: 'Taurus · Virgo · Capricorn',
    domain: 'Wealth, Craftsmanship, Property & Longevity',
    description:
      'Addresses tangible assets, salary growth, physical health, and long-term material security.'
  }
];

const SPREAD_FORMATS = [
  {
    code: '01',
    name: 'The Three-Pillar Spread (Kala-Traya)',
    cardsCount: '3 Cards · 15 Min Session',
    idealFor: 'Immediate clarity on a single career, relationship, or relocation crossroads.',
    structure: 'Card I: Root Cause (Past) — Card II: Present Threshold — Card III: Probable Trajectory.'
  },
  {
    code: '02',
    name: 'The Synastry & Mirror Spread (Dampatya)',
    cardsCount: '7 Cards · 25 Min Session',
    idealFor: 'Understanding a partner’s unspoken intentions, compatibility blocks, and reconciliation timing.',
    structure: 'Maps your emotional state, their internal state, the bridge between you, and external family influences.'
  },
  {
    code: '03',
    name: 'The Celtic Cross & Dasha Synthesis',
    cardsCount: '10 Cards + Natal Moon Check · 30 Min Session',
    idealFor: 'Comprehensive 12-month roadmap combining Tarot archetypes with your current Vimshottari Antardasha.',
    structure: 'Examines subconscious drivers, crown ambitions, near-future shifts, and long-term karmic outcome.'
  }
];

const TAROT_FAQS = [
  {
    q: 'How can an online Tarot reading work if I am not physically touching the deck?',
    a: 'In classical divination and Jungian synchronicity (Prashna Shastra), cards respond to the focused intention and exact timestamp of the inquiry rather than physical touch. During a live session, your reader attunes to your voice, birth name, and question while shuffling the physical deck on their table.'
  },
  {
    q: 'How does Astrolyn combine Tarot with Vedic Astrology (Jyotish)?',
    a: 'While your Janam Kundli and Dasha reveal the macro multi-year climate of your life, Tarot acts like a high-resolution microscope for your immediate psychological state and short-term choices (the next 3 to 6 months). Many of our scholars cross-verify your Tarot spread with your current Moon transit (Gochar).'
  },
  {
    q: 'What if I pull a challenging card like The Tower, Death, or Ten of Swords?',
    a: 'Under our Zero-Fear Charter, no card in the 78-card deck is ever interpreted as a literal catastrophe or curse. "Death" signifies the natural closing of an outgrown chapter, and "The Tower" represents the liberation of dismantling a false structure so something authentic can be built.'
  },
  {
    q: 'What kind of questions work best in a live Tarot session?',
    a: 'Open-ended, empowering questions yield the sharpest insights. Instead of asking "Will I get this job?", ask "What hidden factor is influencing this interview, and how can I position myself best over the next 60 days?"'
  }
];

const SPREAD_POSITIONS = [
  { slot: 0, label: 'I · The Foundation', sub: 'Root Energy & Past Influence' },
  { slot: 1, label: 'II · The Threshold', sub: 'Present Reality & Hidden Variable' },
  { slot: 2, label: 'III · The Trajectory', sub: 'Strategic Counsel & Next 90 Days' }
];

export default function TarotContent() {
  const [selectedFocus, setSelectedFocus] = useState('Career & Ambition');
  const [questionText, setQuestionText] = useState('');
  const [drawnIndices, setDrawnIndices] = useState([0, 1]);
  const [activeInspectCard, setActiveInspectCard] = useState(ARCANA_DECK[0]);
  const [openFaq, setOpenFaq] = useState(0);
  const [bookingSent, setBookingSent] = useState(false);

  const tarotReaders = ASTROLOGERS.slice(0, 4);

  const handleDrawCard = (cardIdx) => {
    if (drawnIndices.includes(cardIdx)) {
      setActiveInspectCard(ARCANA_DECK[cardIdx]);
      return;
    }
    if (drawnIndices.length < 3) {
      const updated = [...drawnIndices, cardIdx];
      setDrawnIndices(updated);
      setActiveInspectCard(ARCANA_DECK[cardIdx]);
    } else {
      const updated = [drawnIndices[0], drawnIndices[1], cardIdx];
      setDrawnIndices(updated);
      setActiveInspectCard(ARCANA_DECK[cardIdx]);
    }
  };

  const handleResetSpread = () => {
    setDrawnIndices([]);
  };

  return (
    <div className="pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16">
        {/* 1. ART-GALLERY EDITORIAL MASTHEAD */}
        <header className="pb-10 sm:pb-12 border-b border-stone-800">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <span className="font-deva text-sm text-amber-400">
              प्रश्न शास्त्र एवं ७८ आर्कना प्रतीक विज्ञान • Archetypal Tarot
            </span>
            <span className="text-stone-400 uppercase tracking-[0.18em]">
              78-Card Symbolic &amp; Prashna Studio • Jaipur
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 items-end">
            <h1 className="lg:col-span-8 text-4xl sm:text-6xl lg:text-[66px] font-bold text-white tracking-tight leading-[1.04]">
              A mirror for what your{' '}
              <span className="font-normal italic text-amber-400">
                intuition already knows.
              </span>
            </h1>

            <p className="lg:col-span-4 text-xs sm:text-sm text-stone-400 leading-relaxed">
              We approach the 78 cards of the Tarot not as fortune-telling superstition, but as a visual language of archetypes, synchronicity, and Vedic Prashna (horary) insight.
            </p>
          </div>
        </header>

        {/* 2. INTERACTIVE 3-CARD READING TABLE */}
        <section className="py-12 sm:py-16 border-b border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-stone-800 items-end">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Interactive Reading Table · प्रश्न फलक
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-1">
                Draw Your Three-Pillar Spread.
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-5">
                {['Career & Ambition', 'Love & Synastry', 'Clarity & Decision'].map(
                  (focus) => {
                    const active = selectedFocus === focus;
                    return (
                      <button
                        key={focus}
                        type="button"
                        onClick={() => setSelectedFocus(focus)}
                        className={`text-xs sm:text-sm pb-1 transition-colors cursor-pointer ${
                          active
                            ? 'text-amber-400 font-bold underline underline-offset-8 decoration-2'
                            : 'text-stone-400 hover:text-white font-medium'
                        }`}
                      >
                        {focus}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex items-end gap-4">
              <div className="flex-1">
                <label className="block text-[11px] uppercase tracking-wider text-stone-400">
                  Hold a Question in Mind (Optional)
                </label>
                <input
                  type="text"
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="e.g., What should I focus on in my career this quarter?"
                  className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-2 text-xs sm:text-sm text-white placeholder:text-stone-600 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleResetSpread}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-400 hover:text-amber-400 pb-2 cursor-pointer shrink-0"
                title="Clear table and draw fresh cards"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Shuffle</span>
              </button>
            </div>
          </div>

          {/* Tactile Deck Selector Rail */}
          <div className="py-6 border-b border-stone-800 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-stone-400">
              {drawnIndices.length < 3
                ? `Select ${3 - drawnIndices.length} more card${
                    3 - drawnIndices.length > 1 ? 's' : ''
                  } from the Major Arcana deck below to complete your spread:`
                : 'All 3 pillars drawn. Click any card below to inspect or swap the 3rd pillar:'}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {ARCANA_DECK.map((card, idx) => {
                const isDrawn = drawnIndices.includes(idx);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleDrawCard(idx)}
                    className={`px-3.5 py-2 text-xs border transition-all cursor-pointer flex items-center gap-2 ${
                      isDrawn
                        ? 'border-amber-400 bg-amber-400/15 text-amber-400 font-bold'
                        : 'border-stone-800 text-stone-300 hover:border-amber-400/60 hover:text-white'
                    }`}
                  >
                    <span className="font-serif italic">{card.roman}.</span>
                    <span>{isDrawn ? card.name : 'Draw Card'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Vertical Tarot Spread */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-10">
            {SPREAD_POSITIONS.map((pos) => {
              const cardIndex = drawnIndices[pos.slot];
              const card = cardIndex !== undefined ? ARCANA_DECK[cardIndex] : null;

              return (
                <div key={pos.slot} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between pb-3 border-b border-stone-800">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                        {pos.label}
                      </span>
                      <span className="text-[11px] text-stone-400">{pos.sub}</span>
                    </div>

                    {card ? (
                      <div
                        onClick={() => setActiveInspectCard(card)}
                        className="mt-5 cursor-pointer group"
                      >
                        <div className="keep-dark relative aspect-[3/4] overflow-hidden border border-stone-700 bg-stone-950 p-3">
                          <div className="relative w-full h-full overflow-hidden border border-amber-400/40">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={card.image}
                              alt={card.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-black/40" />

                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-amber-300 font-semibold">
                              <span>Arcana {card.roman}</span>
                              <span>{card.vedicGraha.split(' ')[0]}</span>
                            </div>

                            <div className="absolute bottom-3 left-3 right-3 text-center pt-3 border-t border-white/20">
                              <p className="font-deva text-[11px] text-amber-300">
                                {card.sanskrit.split('·')[0]}
                              </p>
                              <h3 className="text-lg sm:text-xl font-bold text-[#ffffff] tracking-wide uppercase mt-0.5">
                                {card.name}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-white">
                              Vedic Sync:{' '}
                              <span className="text-amber-400">{card.vedicGraha}</span>
                            </span>
                            <span className="text-stone-400">{card.element}</span>
                          </div>

                          <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                            {selectedFocus === 'Love & Synastry'
                              ? card.loveCounsel
                              : card.careerCounsel}
                          </p>

                          <p className="text-xs text-stone-400 italic pt-1">
                            Keynote: {card.upright}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          const nextAvailable = ARCANA_DECK.findIndex(
                            (_, idx) => !drawnIndices.includes(idx)
                          );
                          if (nextAvailable !== -1) handleDrawCard(nextAvailable);
                        }}
                        className="mt-5 w-full aspect-[3/4] border border-dashed border-stone-700 hover:border-amber-400 flex flex-col items-center justify-center p-8 text-center group cursor-pointer transition-colors"
                      >
                        <span className="w-10 h-10 rounded-full border border-stone-700 group-hover:border-amber-400 flex items-center justify-center text-amber-400 text-sm font-serif italic">
                          {pos.slot + 1}
                        </span>
                        <p className="text-sm font-bold text-white mt-4 group-hover:text-amber-400 transition-colors">
                          Click to Draw Pillar {pos.slot + 1}
                        </p>
                        <p className="text-xs text-stone-400 mt-1 max-w-[200px]">
                          Reveal the archetype governing {pos.sub.toLowerCase()}.
                        </p>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. DEEP ARCHETYPE INSPECTOR */}
        <section className="py-16 border-b border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Selected Card Study
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
                {activeInspectCard.roman} · {activeInspectCard.name}
              </h2>
              <p className="font-deva text-sm text-amber-400 mt-1">
                {activeInspectCard.sanskrit}
              </p>

              <div className="mt-6 pt-5 border-t border-stone-800 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone-400">Planetary Resonance:</span>
                  <strong className="text-white">{activeInspectCard.vedicGraha}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Elemental Tattva:</span>
                  <strong className="text-amber-400">{activeInspectCard.element}</strong>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-stone-800">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400 mb-2.5">
                  Inspect Another Major Arcana
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ARCANA_DECK.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveInspectCard(c)}
                      className={`px-2.5 py-1 text-xs border cursor-pointer transition-colors ${
                        activeInspectCard.id === c.id
                          ? 'border-amber-400 text-amber-400 font-bold'
                          : 'border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      {c.roman}. {c.name.replace('The ', '')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 lg:border-l border-stone-800 lg:pl-12 divide-y divide-stone-800">
              <div className="pb-6">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-400">
                   Upright Expression (Shubh Drishti)
                </span>
                <p className="text-sm sm:text-lg text-stone-200 mt-2 leading-relaxed">
                  {activeInspectCard.upright}
                </p>
              </div>

              <div className="py-6">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-rose-400">
                   Shadow or Blocked Expression
                </span>
                <p className="text-xs sm:text-base text-stone-300 mt-2 leading-relaxed">
                  {activeInspectCard.shadow}
                </p>
              </div>

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                     Career &amp; Karma Counsel
                  </span>
                  <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                    {activeInspectCard.careerCounsel}
                  </p>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                     Relationship &amp; Synastry Counsel
                  </span>
                  <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                    {activeInspectCard.loveCounsel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. THE 4 MINOR ARCANA SUITS & VEDIC TATTVA MATRIX */}
        <section className="py-16 border-b border-stone-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                The 56 Minor Arcana · चतुष्पाद तत्व
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-1">
                Four Suits, Four Elements, Twelve Rashis.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 max-w-sm">
              Every Minor Arcana suit mirrors one of the four classical triplicities (Dharma, Artha, Kama, Moksha) in Vedic astrology.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-stone-800">
            {SUIT_CORRESPONDENCES.map((item, idx) => (
              <div
                key={item.suit}
                className={idx > 0 ? 'lg:border-l border-stone-800/80 lg:pl-6' : ''}
              >
                <span className="text-xs font-bold text-amber-400">
                  0{idx + 1} / {item.element}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                  {item.suit}
                </h3>
                <p className="text-xs font-semibold text-stone-300 mt-1">
                  {item.rashis}
                </p>
                <p className="text-xs text-stone-400 mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. CONSULTATION SPREAD FORMATS + FAQ ACCORDION */}
        <section className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              1-on-1 Live Sessions
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mt-1.5">
              How Our Tarot &amp; Prashna Sessions Work.
            </h2>

            <div className="mt-6 divide-y divide-stone-800 border-y border-stone-800">
              {SPREAD_FORMATS.map((sp) => (
                <div key={sp.code} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {sp.code}. {sp.name}
                    </h3>
                    <span className="text-xs font-bold text-amber-400 shrink-0">
                      {sp.cardsCount}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-300 mt-1.5">
                    {sp.idealFor}
                  </p>
                  <p className="text-xs text-stone-400 mt-1">{sp.structure}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              {bookingSent ? (
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-400">
                  <Check className="w-4 h-4" /> Priority Tarot Concierge Activated — Redirecting to live readers...
                </span>
              ) : (
                <Link
                  href="/#astrologers"
                  onClick={() => setBookingSent(true)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#f5df4d] hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm tracking-wide transition-colors"
                >
                  <span>Start a Private Tarot Reading</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Right 6 Cols: Accordion FAQs */}
          <div className="lg:col-span-6 lg:border-l border-stone-800 lg:pl-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              Method &amp; Ethics
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1.5">
              Common Questions About Tarot.
            </h3>

            <div className="mt-6 divide-y divide-stone-800 border-y border-stone-800">
              {TAROT_FAQS.map((item, idx) => {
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

      {/* 6. WARM YELLOW TAROT MASTERS STRIP */}
      <section className="mt-24 bg-[#f5df4d] py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-950/15">
            <div>
              <p className="font-deva text-sm font-bold text-stone-800">
                प्रमाणित टैरो एवं प्रश्न शास्त्र विशेषज्ञ
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 tracking-tight mt-0.5">
                Consult Verified Tarot &amp; Intuitive Readers Live.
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
            {tarotReaders.map((astro, idx) => (
              <Link
                key={`tarot-reader-${astro.id}-${idx}`}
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
                    Tarot &amp; Vedic Synastry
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