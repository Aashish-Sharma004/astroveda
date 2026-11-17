// components/organisms/DisclaimerContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const DISCLAIMER_SECTIONS = [
  {
    id: 'interpretive-science',
    number: '01',
    title: 'Nature of Astrological Counsel & Free Will',
    lead: 'Vedic Jyotish is an ancient interpretive framework of planetary tendencies and timing (Kala), not a deterministic guarantee of future events.',
    body: [
      `All readings, Janam Kundli charts, Dasha timelines, Ashtakoot Gun Milan reports, Tarot spreads, and Vastu recommendations provided on ${SITE_CONFIG.brandName} reflect the scholarly interpretation of classical texts (such as Brihat Parashara Hora Shastra, Krishnamurti Paddhati, and Nadi scriptures) by independent Acharyas.`,
      'Classical Indian philosophy places human effort and free will (Purushartha) alongside planetary karma (Prarabdha). Consequently, no prediction or remedy should be treated as an absolute, unalterable certainty, and two learned scholars may occasionally interpret complex planetary conjunctions differently.'
    ]
  },
  {
    id: 'anti-superstition-charter',
    number: '02',
    title: 'The Zero-Fear & Anti-Superstition Charter',
    lead: 'We strictly prohibit scare tactics, psychological manipulation, black magic (Kala Jadu), and the upselling of expensive rituals.',
    body: [
      `Every Acharya onboarded onto ${SITE_CONFIG.brandName} signs a binding ethical covenant before speaking to a seeker. Practitioners are forbidden from inducing panic around planetary phases such as Shani Sade Sati, Manglik Dosha, Kaal Sarp Dosh, or Rahu Mahadasha to solicit private payments.`,
      'Remedies (Upay) suggested on our platform are restricted to non-invasive, spiritual practices—such as mantra recitation, charity (Daan), fasting, mindfulness, and non-destructive directional adjustments.',
      'If any practitioner ever attempts to frighten you with claims of curses, Pitru Dosh threats, or demands off-platform money for private pujas, terminate the session immediately and report it to our Concierge Desk for a 100% wallet refund and immediate debarment of the practitioner.'
    ]
  },
  {
    id: 'medical-legal-financial',
    number: '03',
    title: 'No Substitute for Medical, Psychiatric, Legal, or Financial Advice',
    lead: 'Astrological consultations do not replace licensed doctors, mental health professionals, advocates, or SEBI-registered financial advisors.',
    body: [
      'Medical & Mental Health: Never delay, disregard, or discontinue professional medical treatment or psychiatric care because of an astrological reading. Our Acharyas are not licensed physicians or clinical psychologists.',
      'Legal & Matrimonial Disputes: While Acharyas may offer emotional perspective and compatibility insights, they do not provide legal counsel for divorce, custody, property litigation, or criminal matters.',
      'Financial & Speculative Risk: Consultations regarding career or business Muhurat are for general timing awareness. We strictly prohibit stock market intraday tips, cryptocurrency speculation, gambling, or lottery predictions. Any financial investment made by you is undertaken strictly at your own risk.'
    ]
  },
  {
    id: 'statutory-compliance',
    number: '04',
    title: 'Statutory Compliance (PCPNDT Act & Drugs and Magic Remedies Act)',
    lead: 'Strict adherence to the laws of the Republic of India regarding prohibited predictions and miraculous claims.',
    body: [
      'Pre-Conception and Pre-Natal Diagnostic Techniques (PCPNDT) Act, 1994: Predicting, hinting at, or answering questions regarding the gender of an unborn child is a punishable criminal offense in India. Any seeker or practitioner raising such an inquiry will have their account permanently terminated.',
      'Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954: Neither the platform nor any affiliated Acharya claims miraculous cures for chronic diseases, infertility, or physical ailments through talismans, yantras, or rituals.'
    ]
  },
  {
    id: 'gemstone-remedy-liability',
    number: '05',
    title: 'Gemstones, Rudraksha & Personal Responsibility',
    lead: 'Adopting any Vedic remedy, gemstone (Ratna), or Vastu modification is entirely voluntary and at the seeker’s sole discretion.',
    body: [
      'Planetary gemstones (such as Blue Sapphire / Neelam, Yellow Sapphire / Pukhraj, Ruby, or Emerald) are recommended strictly based on functional benefic planets in your Lagna chart. Seekers are advised to wear any gemstone only after a standard 72-hour trial period and personal due diligence.',
      `${SITE_CONFIG.brandName} does not compel any user to purchase gemstones or perform rituals, and assumes no liability for personal, professional, or emotional outcomes following the adoption of any suggested remedy.`
    ]
  },
  {
    id: 'ethics-reporting',
    number: '06',
    title: 'Reporting an Ethical Violation',
    lead: 'Direct human oversight by our Ethics & Quality Panel in Jaipur.',
    body: [
      `Maintaining the sanctity of Jyotish Shastra is our highest priority. If you encounter any consultation that falls short of the ${SITE_CONFIG.brandName} Ethical Charter, please report the session details to our Ethics Committee within 48 hours.`
    ]
  }
];

const ETHICS_COMPARISON = [
  {
    category: 'Planetary Doshas (Manglik / Sade Sati)',
    allowed: 'Calm, scripture-backed explanation with simple mantra or lifestyle upays',
    prohibited: 'Inducing fear of death, divorce, or ruin to sell costly private pujas'
  },
  {
    category: 'Spiritual Remedies (Upay)',
    allowed: 'Vedic mantras, Daan (charity), fasting, meditation & directional Vastu',
    prohibited: 'Black magic (Kala Jadu), Vashikaran, tantric harm, or miraculous health claims'
  },
  {
    category: 'Family & Childbirth',
    allowed: 'General auspicious periods (Santana Gopala mantra & planetary transit insights)',
    prohibited: 'Gender prediction of an unborn child (Strictly illegal under PCPNDT Act)'
  },
  {
    category: 'Wealth & Career',
    allowed: 'Dashamsha (D10) career alignment, job switch timelines & business Muhurat',
    prohibited: 'Lottery numbers, gambling tips, or stock/crypto price manipulation claims'
  }
];

const RELATED_POLICIES = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
  { label: 'Refund & Cancellation', href: '/refund-policy' },
  { label: 'Pricing & Billing Policy', href: '/pricing-policy' }
];

export default function DisclaimerContent() {
  const [activeSection, setActiveSection] = useState('interpretive-science');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24">
      {/* =========================================================
          1. EDITORIAL HEADER & 4-COLUMN ETHICS SUMMARY LEDGER
         ========================================================= */}
      <div className="border-b border-stone-800 pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          <span>Legal &amp; Trust Directory / Ethics &amp; Disclaimer</span>
          <span className="text-stone-400 font-normal tracking-normal">
            Effective Date: November 2026
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mt-4 leading-[1.06]">
          Ethics &amp; Disclaimer.
        </h1>

        <p className="text-sm sm:text-base text-stone-300 max-w-3xl mt-5 leading-relaxed">
          True Jyotish Shastra is meant to illuminate your path, never to intimidate you. This charter defines the ethical boundaries enforced across every consultation on <strong>{SITE_CONFIG.brandName}</strong>, alongside important legal disclaimers regarding the interpretive nature of astrological guidance.
        </p>

        {/* 4-Column Architectural Summary Ledger */}
        <div className="mt-10 pt-8 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              01 / Zero Fear Policy
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              No Scare Tactics or Puja Upsells
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Acharyas are strictly banned from creating panic around Kundli doshas.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              02 / Pure Lineage
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Zero Black Magic or Vashikaran
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Only classical Parashari, KP, Nadi, Tarot, and Vastu sciences are practiced.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              03 / Professional Scope
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Not Medical or Legal Counsel
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Spiritual insights never replace licensed doctors, lawyers, or CAs.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              04 / Indian Law
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              100% Statutory Compliance
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Full adherence to the PCPNDT Act and Drugs &amp; Magic Remedies Act.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================
          2. SPLIT EDITORIAL BODY: Left Sticky Index + Right Clauses
         ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 sm:pt-16 items-start">
        {/* LEFT 4 COLUMNS: Sticky Table of Contents & Other Legal Pages */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-10">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400 mb-4">
              On This Page
            </span>
            <nav className="border-l border-stone-800 space-y-1">
              {DISCLAIMER_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveSection(sec.id)}
                    className={`block pl-4 py-2 text-xs sm:text-sm border-l-2 -ml-[1px] transition-colors ${
                      isActive
                        ? 'border-amber-400 text-amber-400 font-bold'
                        : 'border-transparent text-stone-400 hover:text-white'
                    }`}
                  >
                    <span className="text-[11px] opacity-60 mr-2">{sec.number}</span>
                    {sec.title}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Related Legal Documents Directory */}
          <div className="pt-8 border-t border-stone-800/80">
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400 mb-3">
              Related Legal Documents
            </span>
            <ul className="space-y-2.5">
              {RELATED_POLICIES.map((doc) => (
                <li key={doc.label}>
                  <Link
                    href={doc.href}
                    className="text-xs sm:text-sm text-stone-300 hover:text-amber-400 transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{doc.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-500 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* RIGHT 8 COLUMNS: Structured Ethics & Disclaimer Clauses */}
        <div className="lg:col-span-8 divide-y divide-stone-800/90">
          {DISCLAIMER_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="py-10 first:pt-0 last:pb-0 scroll-mt-28"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                  Section {section.number}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2">
                {section.title}
              </h2>

              <p className="text-sm sm:text-base font-medium text-stone-200 mt-3 leading-relaxed">
                {section.lead}
              </p>

              <div className="mt-4 space-y-3.5 text-xs sm:text-sm text-stone-400 leading-relaxed">
                {section.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Architectural Allowed vs Prohibited Table inside Section 02 */}
              {section.id === 'anti-superstition-charter' && (
                <div className="mt-6 rounded-2xl bg-[#111214] border border-stone-800/90 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-stone-800 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                      {SITE_CONFIG.brandName} Ethical Consultation Matrix
                    </span>
                    <span className="text-[11px] text-stone-400">
                      Mandatory for All 1,500+ Acharyas
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-stone-800/80 text-[11px] uppercase tracking-wider text-stone-400">
                          <th className="py-3.5 px-5 font-semibold">Consultation Area</th>
                          <th className="py-3.5 px-4 font-semibold text-emerald-400">
                            Ethical Practice (Permitted)
                          </th>
                          <th className="py-3.5 px-5 font-semibold text-rose-400">
                            Strictly Prohibited (Zero Tolerance)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800/60">
                        {ETHICS_COMPARISON.map((row) => (
                          <tr key={row.category}>
                            <td className="py-3.5 px-5 font-bold text-white align-top">
                              {row.category}
                            </td>
                            <td className="py-3.5 px-4 text-stone-300 align-top leading-relaxed">
                              {row.allowed}
                            </td>
                            <td className="py-3.5 px-5 text-stone-400 align-top leading-relaxed">
                              {row.prohibited}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Ethics Committee Box inside Section 06 */}
              {section.id === 'ethics-reporting' && (
                <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#111214] border border-stone-800/90 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                      Ethics &amp; Quality Audit Committee
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {SITE_CONFIG.brandName} Trust Council
                    </p>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      SHOP NO. 6 & 7, GULAB VIHAR, AGRA ROAD, JAMDOLI,<br />
                      JAIPUR, RAJASTHAN – 302031, INDIA
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                        Report an Ethical Breach
                      </span>
                      <a
                        href={`mailto:${SITE_CONFIG.supportEmail}`}
                        className="text-sm font-bold text-amber-400 hover:underline break-all"
                      >
                        {SITE_CONFIG.supportEmail}
                      </a>
                    </div>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                        24/7 Seeker Helpline
                      </span>
                      <a
                        href={`tel:${SITE_CONFIG.supportPhone}`}
                        className="text-sm font-bold text-white hover:text-amber-400 transition-colors"
                      >
                        {SITE_CONFIG.supportPhone}
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}

          {/* Bottom Editorial Action Row */}
          <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-stone-400">
              Want to report a consultation that violated our Zero-Fear Charter?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:underline"
            >
              <span>Submit an Ethics Report</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}