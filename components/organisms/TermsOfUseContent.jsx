// components/organisms/TermsOfUseContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const TERMS_SECTIONS = [
  {
    id: 'acceptance-scope',
    number: '01',
    title: 'Acceptance of Terms & Platform Scope',
    lead: `By accessing or using ${SITE_CONFIG.brandName}, you agree to be bound by these Terms of Use and our ethical consultation standards.`,
    body: [
      `${SITE_CONFIG.brandName} operates as an intermediary digital platform connecting seekers with independent, 4-step audited practitioners of Vedic Astrology (Parashari, KP, Nadi), Tarot Reading, Numerology, and Vastu Shastra.`,
      'You must be at least 18 years of age (or accessing under the supervision of a legal guardian) and capable of entering into a legally binding contract under the Indian Contract Act, 1872 to recharge your AstroWallet or book paid consultations.',
      'You are responsible for providing accurate birth details (date, exact time, and city of birth) when generating Kundli charts or consulting an Acharya, as astrological calculations depend entirely on the precision of input coordinates.'
    ]
  },
  {
    id: 'advisory-disclaimer',
    number: '02',
    title: 'Advisory Nature — Not a Substitute for Medical, Legal, or Financial Counsel',
    lead: 'Astrological predictions and Vedic remedies (Upay) are interpretive spiritual guidance, not guaranteed factual outcomes.',
    body: [
      'All consultations, Kundli reports, Ashtakoot Gun Milan scores, and daily horoscopes provided on the platform are based on classical Jyotish scriptures and the individual interpretation of the respective Acharya.',
      'Guidance offered on this platform must never be treated as a substitute for licensed medical diagnosis, psychiatric therapy, legal representation, or certified financial investment advice. If you are experiencing a medical emergency or severe mental distress, please contact a qualified healthcare professional or emergency helpline immediately.',
      'Your life choices, career switches, marriage decisions, and business investments remain solely your personal responsibility.'
    ]
  },
  {
    id: 'wallet-billing',
    number: '03',
    title: 'AstroWallet, Per-Minute Billing & Promotional Credits',
    lead: 'Consultations operate on a transparent, prepaid per-minute deduction model through your AstroWallet.',
    body: [
      'Before initiating a live chat or voice call, you must maintain a minimum required balance in your AstroWallet. Charges are calculated per minute based on the displayed rate of the selected Acharya.',
      'First-time user promotional offers (such as the first 5 minutes free or welcome cashback credits) are restricted to one account per mobile number and device. Promotional bonus credits cannot be withdrawn to a bank account or transferred to another user.',
      'In the event of a technical call drop or network disconnection from our telephony server during the first 60 seconds of a session, you may raise a ticket via our Concierge Desk for an instant wallet credit audit.'
    ]
  },
  {
    id: 'prohibited-conduct',
    number: '04',
    title: 'Code of Conduct & Prohibited Inquiries',
    lead: 'We enforce a strict zero-tolerance policy against superstition, black magic, and off-platform solicitation.',
    body: [
      'Seekers and Acharyas are strictly prohibited from requesting, offering, or discussing black magic (Kala Jadu), Vashikaran, tantric harm, gender determination of an unborn child (strictly illegal under the PCPNDT Act), lottery/gambling predictions, or stock market insider timing.',
      'Never share your personal mobile number, WhatsApp contact, social media handle, bank account details, or UPI ID with any astrologer during a chat or call. Any off-platform transaction or private payment made directly to an astrologer outside the official AstroWallet is a violation of these terms and is not covered by our seeker protection guarantee.',
      'Abusive language, harassment, or recording of private voice/video consultations without explicit written consent will result in immediate permanent suspension of your account.'
    ]
  },
  {
    id: 'intellectual-property',
    number: '05',
    title: 'Intellectual Property & Platform Content',
    lead: 'All software, Kundli chart engines, interface designs, and editorial content remain the exclusive property of our studio.',
    body: [
      `The ${SITE_CONFIG.brandName} wordmark, logo, custom chart-generation algorithms, UI layouts, and original articles are protected under applicable copyright and trademark laws.`,
      'You may download or print your personal Janam Kundli and matchmaking PDFs for personal, non-commercial use. Automated scraping, reverse-engineering of our APIs, or commercial redistribution of platform content is strictly prohibited.'
    ]
  },
  {
    id: 'liability-jurisdiction',
    number: '06',
    title: 'Limitation of Liability & Governing Law (Jaipur Jurisdiction)',
    lead: 'Disputes are governed by the laws of India, with exclusive jurisdiction in the courts of Jaipur, Rajasthan.',
    body: [
      `In no event shall ${SITE_CONFIG.brandName}, its founders, employees, or affiliated Acharyas be liable for any indirect, incidental, or consequential damages arising out of your reliance on any astrological prediction or remedy.`,
      `Our maximum aggregate liability for any claim relating to a specific consultation shall not exceed the actual amount paid by you in your AstroWallet for that specific session.`,
      'These Terms of Use shall be governed by and construed in accordance with the laws of the Republic of India. Any legal proceedings or disputes shall be subject to the exclusive jurisdiction of the competent courts situated in Jaipur, Rajasthan.'
    ]
  }
];

const RELATED_POLICIES = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Refund & Cancellation', href: '/refund-policy' },
  { label: 'Pricing & Billing Policy', href: '/pricing-policy' },
  { label: 'Ethics & Disclaimer', href: '/disclaimer' }
];

export default function TermsOfUseContent() {
  const [activeSection, setActiveSection] = useState('acceptance-scope');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24">
      {/* =========================================================
          1. EDITORIAL HEADER & SUMMARY LEDGER
         ========================================================= */}
      <div className="border-b border-stone-800 pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          <span>Legal &amp; Trust Directory / Terms of Use</span>
          <span className="text-stone-400 font-normal tracking-normal">
            Effective Date: November 2026
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mt-4 leading-[1.06]">
          Terms of Use.
        </h1>

        <p className="text-sm sm:text-base text-stone-300 max-w-3xl mt-5 leading-relaxed">
          These terms govern your access to <strong>{SITE_CONFIG.brandName}</strong>, our Kundli calculation tools, and live consultations with our verified Acharyas. We have written them clearly so you know exactly how our platform works, what we stand for, and how both seekers and scholars are protected.
        </p>

        {/* 4-Column Architectural Summary Ledger */}
        <div className="mt-10 pt-8 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              01 / Spiritual Counsel
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Guidance, Not Medical/Legal Advice
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Jyotish insights do not replace licensed doctors, lawyers, or financial advisors.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              02 / Ethical Boundary
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Zero Black Magic or Fear Tactics
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Vashikaran, gender prediction, and scare-mongering are strictly banned.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              03 / Safe Payments
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              On-Platform Billing Only
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Never pay any astrologer privately outside your official AstroWallet.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              04 / Governing Law
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Jaipur, Rajasthan Jurisdiction
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Governed by the laws of the Republic of India and DPDP Act, 2023.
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
              Clauses &amp; Sections
            </span>
            <nav className="border-l border-stone-800 space-y-1">
              {TERMS_SECTIONS.map((sec) => {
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

        {/* RIGHT 8 COLUMNS: Structured Legal Clauses */}
        <div className="lg:col-span-8 divide-y divide-stone-800/90">
          {TERMS_SECTIONS.map((section) => (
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

              {/* Architectural Legal Notice Box inside Section 06 */}
              {section.id === 'liability-jurisdiction' && (
                <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#111214] border border-stone-800/90 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                      Registered Entity &amp; Venue
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {SITE_CONFIG.brandName} Digital Sanctuary
                    </p>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      SHOP NO. 6 & 7, GULAB VIHAR, AGRA ROAD, JAMDOLI,<br />
                      JAIPUR, RAJASTHAN – 302031, INDIA
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                        Legal &amp; Compliance Desk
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

          {/* Bottom Editorial Question Prompt */}
          <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-stone-400">
              Want to report a violation of our ethical code or billing terms?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:underline"
            >
              <span>Report to Concierge Desk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}