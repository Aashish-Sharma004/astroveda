// components/organisms/PrivacyPolicyContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const POLICY_SECTIONS = [
  {
    id: 'birth-data',
    number: '01',
    title: 'Birth Details & Horoscope Data',
    lead: 'Your date, exact time, and place of birth are used strictly to compute planetary positions (Lagna, Navamsa, and Dasha charts) during your active session.',
    body: [
      'When you generate a Janam Kundli, Ashtakoot Gun Milan report, or initiate a consultation with an Acharya, we collect your name, gender, date of birth, time of birth, and place of birth.',
      'This astrological data is shared exclusively with the verified Acharya you choose to consult so they can read your chart accurately. Independent astrologers on our platform are bound by strict non-disclosure agreements and cannot download, export, or retain your personal birth chart outside the consultation window.',
      'You may delete saved Kundli profiles from your account at any time, which permanently purges the associated birth coordinates from our active servers.'
    ]
  },
  {
    id: 'call-chat-privacy',
    number: '02',
    title: 'Number Masking & Consultation Confidentiality',
    lead: 'Neither the seeker nor the astrologer ever sees each other’s personal mobile number during voice or chat sessions.',
    body: [
      'All 1-on-1 voice calls on our platform are routed through an automated cloud telephony bridge with dual-party number masking. Your real 10-digit mobile number remains hidden from the Acharya at all times.',
      'Private chat transcripts and voice session logs are encrypted in transit and at rest. We do not sell, rent, or monetize your personal life questions, relationship concerns, or spiritual discussions to third-party advertisers or data brokers.',
      'Quality assurance audits are conducted solely on anonymized metadata (such as call duration, drop rates, and latency) to ensure zero-lag service.'
    ]
  },
  {
    id: 'wallet-billing',
    number: '03',
    title: 'AstroWallet & Payment Security',
    lead: 'Financial transactions are processed through RBI-compliant, PCI-DSS certified payment gateways.',
    body: [
      'When you recharge your AstroWallet via UPI, credit card, debit card, or net banking, your payment credentials (such as UPI PINs, CVV, or full card numbers) are handled directly by regulated payment processors and are never stored on our servers.',
      'We retain only transaction reference numbers (UTR/Order IDs), timestamps, and GST invoice records as required under Indian financial and taxation laws.'
    ]
  },
  {
    id: 'cookies-analytics',
    number: '04',
    title: 'Device Information, Cookies & Theme Preferences',
    lead: 'We use minimal functional storage to keep you signed in and remember your interface preferences.',
    body: [
      'Our web and mobile applications store lightweight local preferences—such as your selected Dark or Light mode theme, language choice, and active session tokens—so your experience remains seamless across visits.',
      'We collect aggregate technical diagnostics (browser version, device type, and crash logs) solely to optimize page speed and fix technical bugs.'
    ]
  },
  {
    id: 'data-retention',
    number: '05',
    title: 'User Rights, Data Retention & Account Deletion',
    lead: 'You retain full ownership of your personal information and can request complete erasure at any time.',
    body: [
      'In accordance with the Digital Personal Data Protection (DPDP) Act, 2023 (India), you have the right to access, correct, update, or request the permanent deletion of your account and associated consultation history.',
      'To request immediate account deletion or data export, write to our Concierge Desk from your registered email address or submit a ticket via our Contact page. Verified deletion requests are completed within 7 business days.'
    ]
  },
  {
    id: 'grievance-officer',
    number: '06',
    title: 'Grievance Redressal & Data Protection Officer',
    lead: 'Direct human escalation in Jaipur for any privacy or data-handling concern.',
    body: [
      `If you have questions, concerns, or grievances regarding how your personal data is handled on ${SITE_CONFIG.brandName}, please reach out directly to our designated Grievance Officer.`
    ]
  }
];

const RELATED_POLICIES = [
  { label: 'Terms of Use', href: '/terms-of-use' },
  { label: 'Refund & Cancellation', href: '/refund-policy' },
  { label: 'Pricing & Billing Policy', href: '/pricing-policy' },
  { label: 'Ethics & Disclaimer', href: '/disclaimer' }
];

export default function PrivacyPolicyContent() {
  const [activeSection, setActiveSection] = useState('birth-data');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24">
      {/* =========================================================
          1. EDITORIAL HEADER & EFFECTIVE DATE
         ========================================================= */}
      <div className="border-b border-stone-800 pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          <span>Legal &amp; Trust Directory / Privacy Policy</span>
          <span className="text-stone-400 font-normal tracking-normal">
            Last Revised: November 2026
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mt-4 leading-[1.06]">
          Privacy Policy.
        </h1>

        <p className="text-sm sm:text-base text-stone-300 max-w-3xl mt-5 leading-relaxed">
          At <strong>{SITE_CONFIG.brandName}</strong>, we recognize that seeking astrological guidance involves sharing deeply personal life questions and exact birth details. This document explains, in plain language, what information we collect, how we protect it, and what we will never do with your data.
        </p>

        {/* 4-Column Architectural Summary Ledger (Zero Icons, Pure Hairline Grid) */}
        <div className="mt-10 pt-8 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              01 / Call Privacy
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              100% Masked Phone Numbers
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Astrologers never see your mobile number during voice or chat sessions.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              02 / Kundli Data
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Used Only for Chart Calculation
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Birth time &amp; coordinates are never sold or shared with ad networks.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              03 / Chat History
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              End-to-End Confidential
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Your private conversations and remedies remain encrypted in your vault.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              04 / Data Control
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              One-Request Erasure
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Delete saved Kundli profiles or your full account history anytime.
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
              {POLICY_SECTIONS.map((sec) => {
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
          {POLICY_SECTIONS.map((section) => (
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

              {/* Special Grievance Officer Ledger inside Section 06 */}
              {section.id === 'grievance-officer' && (
                <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#111214] border border-stone-800/90 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                      Grievance &amp; Privacy Desk
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      Data Protection Officer — {SITE_CONFIG.brandName}
                    </p>
                   <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      SHOP NO. 6 & 7, GULAB VIHAR, AGRA ROAD, JAMDOLI,<br />
                      JAIPUR, RAJASTHAN – 302031, INDIA
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                        Official Email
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
                        Direct Helpline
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
              Need clarification on a specific clause or want to request data deletion?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:underline"
            >
              <span>Write to our Concierge Desk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}