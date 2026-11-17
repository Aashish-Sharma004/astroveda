// components/organisms/RefundPolicyContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const REFUND_SECTIONS = [
  {
    id: 'call-drop-protection',
    number: '01',
    title: 'Technical Call Drops & Network Disconnections',
    lead: 'If a live voice or chat session disconnects within the first 60 seconds due to a platform or telephony bridge failure, you are eligible for an instant AstroWallet credit reversal.',
    body: [
      `At ${SITE_CONFIG.brandName}, live consultations are billed on a per-minute basis. If you experience severe audio lag, one-way voice issues, or an abrupt server drop during an active call, you may raise a ticket within 24 hours of the session.`,
      'Our quality audit system automatically verifies the telephony call logs (bridge latency, packet loss, and disconnection code). Once confirmed, the deducted minutes for the affected session are recredited directly to your AstroWallet within 2 hours.',
      'Please note that call drops caused by weak mobile network reception, Airplane mode, or low battery on the seeker’s handset fall outside platform-side technical failures, though our Concierge Desk reviews first-time occurrences sympathetically.'
    ]
  },
  {
    id: 'failed-recharges',
    number: '02',
    title: 'Failed Recharges & Duplicate UPI / Card Deductions',
    lead: 'Money debited from your bank account without an AstroWallet update is automatically reconciled and refunded.',
    body: [
      'When you recharge your AstroWallet via UPI, credit card, debit card, or net banking, network timeouts between your bank and our payment gateway can occasionally result in a "Pending" status.',
      'In 95% of cases, the payment gateway reconciles the transaction within 15 minutes and credits your AstroWallet automatically.',
      'If the transaction fails permanently at the gateway level after a bank debit, or if you were charged twice for the same order, the deducted amount is automatically refunded to your original source bank account or UPI ID within 3 to 5 business days as per RBI banking timelines.'
    ]
  },
  {
    id: 'completed-consultations',
    number: '03',
    title: 'Completed Consultations & Subjective Dissatisfaction',
    lead: 'Once a live consultation is completed, charges for the time spent with the Acharya are non-refundable.',
    body: [
      'Astrological readings (Parashari, KP, Nadi, Tarot, and Numerology) involve scholarly time, chart calculation, and interpretive spiritual counsel. Because the Acharya dedicates live time to analyze your Kundli, completed sessions cannot be refunded based on whether a prediction aligns with personal expectations.',
      'However, if an Acharya violates our ethical code—such as using fear-mongering tactics, demanding private off-platform payments, or behaving disrespectfully—please report the session immediately. Upon verification, we issue a 100% AstroWallet refund for that session and take strict disciplinary action against the practitioner.'
    ]
  },
  {
    id: 'incorrect-birth-details',
    number: '04',
    title: 'Inaccurate Birth Coordinates Provided by Seeker',
    lead: 'Vedic chart accuracy depends entirely on the date, exact time, and city of birth entered before the session.',
    body: [
      'Please double-check your birth date, AM/PM birth time, and birthplace before initiating a consultation or generating a paid Kundli report.',
      'Refunds or free repeat sessions cannot be claimed if the seeker provided incorrect birth details during the consultation, as the Acharya has already invested full time analyzing the chart generated from those inputs.'
    ]
  },
  {
    id: 'wallet-withdrawal',
    number: '05',
    title: 'Unused AstroWallet Balance & Promotional Credits',
    lead: 'Prepaid wallet recharges remain valid indefinitely with zero expiry, while promotional bonus credits are non-withdrawable.',
    body: [
      'Money added to your AstroWallet does not expire and can be used across any verified Acharya on our web or mobile app at your convenience.',
      'If you have recharged your AstroWallet by mistake and have not used any portion of the balance, you may request a source-account reversal within 48 hours of the transaction. Approved bank reversals are subject to a standard 2.5% payment gateway processing fee.',
      'Promotional credits (including the ₹100 app install bonus, first-session free minutes, or coupon cashback) hold no cash value and cannot be withdrawn to a bank account under any circumstances.'
    ]
  },
  {
    id: 'refund-timeline',
    number: '06',
    title: 'How to Request a Refund & Processing Timelines',
    lead: 'Every billing ticket is reviewed by a human specialist at our Jaipur Concierge Desk within 2 hours.',
    body: [
      'To request a session audit or payment reconciliation, visit our Contact page, select "Billing & Wallet", and share your registered 10-digit mobile number along with the Transaction ID (UTR) or Astrologer name.',
      'Approved AstroWallet credits reflect instantly upon ticket resolution. Approved bank/UPI source reversals are initiated within 24 hours and reflect in your bank statement within 3 to 5 working days.'
    ]
  }
];

const RELATED_POLICIES = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
  { label: 'Pricing & Billing Policy', href: '/pricing-policy' },
  { label: 'Ethics & Disclaimer', href: '/disclaimer' }
];

export default function RefundPolicyContent() {
  const [activeSection, setActiveSection] = useState('call-drop-protection');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24">
      {/* =========================================================
          1. EDITORIAL HEADER & 4-COLUMN REFUND SUMMARY LEDGER
         ========================================================= */}
      <div className="border-b border-stone-800 pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          <span>Legal &amp; Trust Directory / Refund Policy</span>
          <span className="text-stone-400 font-normal tracking-normal">
            Effective Date: November 2026
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mt-4 leading-[1.06]">
          Refund &amp; Cancellation.
        </h1>

        <p className="text-sm sm:text-base text-stone-300 max-w-3xl mt-5 leading-relaxed">
          At <strong>{SITE_CONFIG.brandName}</strong>, every rupee in your AstroWallet is backed by transparent per-minute billing. This policy outlines how we protect you against technical call drops, failed bank debits, and ethical violations—along with our clear timelines for wallet credits and bank reversals.
        </p>

        {/* 4-Column Architectural Summary Ledger */}
        <div className="mt-10 pt-8 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              01 / Call Drop Audit
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Instant Wallet Re-Credit
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              100% minute reversal within 2 hours for verified telephony server drops.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              02 / Failed UPI Debit
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              3–5 Days Bank Reversal
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Duplicate or failed gateway debits auto-refund to your source account.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              03 / Unused Recharge
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              48-Hour Reversal Window
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Unspent wallet recharges can be refunded to source within 48 hours.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              04 / Ethical Shield
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Zero Fear-Mongering Guarantee
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Full session refund if an Acharya violates our code of ethics.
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
              {REFUND_SECTIONS.map((sec) => {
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

        {/* RIGHT 8 COLUMNS: Structured Refund Clauses */}
        <div className="lg:col-span-8 divide-y divide-stone-800/90">
          {REFUND_SECTIONS.map((section) => (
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

              {/* Architectural Billing Desk Box inside Section 06 */}
              {section.id === 'refund-timeline' && (
                <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#111214] border border-stone-800/90 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                      Billing &amp; Refund Desk
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {SITE_CONFIG.brandName} Accounts Team
                    </p>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      Include your 10-digit mobile number &amp; UTR / Order ID for priority resolution within 2 hours.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                        Billing Support Email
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
                        24/7 Helpline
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
              Experienced a call drop or pending wallet recharge right now?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:underline"
            >
              <span>Raise a Billing Ticket</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}