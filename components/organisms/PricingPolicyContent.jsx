// components/organisms/PricingPolicyContent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const PRICING_SECTIONS = [
  {
    id: 'per-minute-model',
    number: '01',
    title: 'Per-Minute Consultation Tariff & Rate Tiers',
    lead: 'Every Acharya sets a transparent per-minute rate displayed clearly on their profile card before you initiate a chat or voice call.',
    body: [
      `On ${SITE_CONFIG.brandName}, live consultations are billed strictly by the minute. Depending on an Acharya’s seniority, scholarly lineage, and specialization (Parashari Jyotish, KP, Nadi, Tarot, or Vastu), rates typically range between ₹15/min and ₹75/min.`,
      'Before connecting, our system checks that your AstroWallet holds a minimum buffer balance equivalent to 5 minutes of the selected Acharya’s tariff. This ensures your conversation does not cut off abruptly in the middle of an important chart reading.',
      'Billing begins only when the Acharya accepts your chat request or when both parties are connected on the telephony bridge. Waiting time in the queue is never billed.'
    ]
  },
  {
    id: 'billing-cycle-rounding',
    number: '02',
    title: 'Minute Rounding & Grace Period Rules',
    lead: 'Calls dropping within the first 45 seconds due to technical latency are not billed; active sessions are metered in 60-second increments.',
    body: [
      'Once a live consultation crosses the initial connection handshake, usage is metered in standard 60-second blocks. You can view a live running timer at the top of your chat or call screen at all times.',
      'You are free to end the session at any moment. The exact amount corresponding to the elapsed minutes is deducted from your AstroWallet immediately upon disconnection, and the remaining balance stays safely in your account for future sessions.'
    ]
  },
  {
    id: 'wallet-packs-gst',
    number: '03',
    title: 'AstroWallet Recharge Packs & GST Invoicing',
    lead: 'All prepaid wallet recharges are subject to standard 18% Goods and Services Tax (GST) as per Government of India regulations.',
    body: [
      'When you select a recharge pack (for example, ₹100, ₹200, ₹500, or ₹1,000), the base consultation credit is added to your AstroWallet in full, while applicable 18% GST is collected at checkout.',
      'A downloadable GST-compliant tax invoice is generated automatically for every successful recharge and can be requested anytime via our Concierge Desk.'
    ]
  },
  {
    id: 'promotional-credits',
    number: '04',
    title: 'First-Session Free Minutes & Cashback Credits',
    lead: 'Welcome bonuses and promotional cashback credits are applied automatically to eligible consultations.',
    body: [
      `New seekers installing the ${SITE_CONFIG.brandName} mobile app or registering on the web receive promotional benefits—such as the first 5 minutes free on select Acharyas or ₹100 welcome cashback in AstroWallet.`,
      'Promotional credits are utilized solely for live consultations on the platform. They carry no cash surrender value, cannot be transferred between accounts, and are non-withdrawable to a bank account or UPI ID.'
    ]
  },
  {
    id: 'payment-methods',
    number: '05',
    title: 'Supported Payment Methods & International Cards',
    lead: 'Zero hidden gateway surcharges across UPI, RuPay, Visa, Mastercard, and Net Banking.',
    body: [
      'We support all major Indian UPI apps (Google Pay, PhonePe, Paytm, BHIM), Debit/Credit Cards, and Net Banking through RBI-authorized, PCI-DSS compliant payment aggregators.',
      'For NRI and international seekers across 45+ countries, international Visa, Mastercard, and Amex cards are supported. Currency conversion rates, if any, are governed by your issuing bank.'
    ]
  },
  {
    id: 'off-platform-warning',
    number: '06',
    title: 'Strict Prohibition on Off-Platform Payments',
    lead: 'Never transfer money directly to any astrologer’s personal UPI, bank account, or QR code.',
    body: [
      `All legitimate services on ${SITE_CONFIG.brandName}—including live consultations and remedies—are billed exclusively through your official AstroWallet. Our Acharyas are strictly forbidden from soliciting private fees for pujas, gemstones, or personal rituals.`,
      'Any payment made outside the official platform checkout voids your seeker protection guarantee, and our studio bears no liability for off-platform transactions.'
    ]
  }
];

const SAMPLE_PACKS = [
  { pack: '₹100 Starter', gst: '₹18 (18%)', payable: '₹118', bonus: '—', walletCredit: '₹100' },
  { pack: '₹250 Popular', gst: '₹45 (18%)', payable: '₹295', bonus: '+ ₹50 Bonus', walletCredit: '₹300' },
  { pack: '₹500 Value', gst: '₹90 (18%)', payable: '₹590', bonus: '+ ₹100 Bonus', walletCredit: '₹600' },
  { pack: '₹1,000 Deep Dive', gst: '₹180 (18%)', payable: '₹1,180', bonus: '+ ₹250 Bonus', walletCredit: '₹1,250' }
];

const RELATED_POLICIES = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
  { label: 'Refund & Cancellation', href: '/refund-policy' },
  { label: 'Ethics & Disclaimer', href: '/disclaimer' }
];

export default function PricingPolicyContent() {
  const [activeSection, setActiveSection] = useState('per-minute-model');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24">
      {/* =========================================================
          1. EDITORIAL HEADER & 4-COLUMN BILLING SUMMARY LEDGER
         ========================================================= */}
      <div className="border-b border-stone-800 pb-10 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
          <span>Legal &amp; Trust Directory / Pricing &amp; Billing</span>
          <span className="text-stone-400 font-normal tracking-normal">
            Effective Date: November 2026
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-tight mt-4 leading-[1.06]">
          Pricing &amp; Billing Policy.
        </h1>

        <p className="text-sm sm:text-base text-stone-300 max-w-3xl mt-5 leading-relaxed">
          We believe spiritual guidance should never come with hidden charges or confusing deductions. Here is a complete, transparent breakdown of how per-minute tariffs, AstroWallet recharges, GST, and promotional credits work on <strong>{SITE_CONFIG.brandName}</strong>.
        </p>

        {/* 4-Column Architectural Summary Ledger */}
        <div className="mt-10 pt-8 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              01 / Tariff Range
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              ₹15 to ₹75 Per Minute
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Fixed per-minute rates displayed upfront on every Acharya profile.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              02 / Lifetime Validity
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Zero Balance Expiry
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Prepaid funds in your AstroWallet never expire and roll over forever.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              03 / Tax Compliance
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              Standard 18% GST
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              100% base value credited to wallet; GST invoice issued on every order.
            </p>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
              04 / Queue Time
            </span>
            <p className="text-xs sm:text-sm font-bold text-white mt-1.5">
              ₹0 Waiting Charges
            </p>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              Billing starts only when the Acharya joins the live call or chat.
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
              {PRICING_SECTIONS.map((sec) => {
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

        {/* RIGHT 8 COLUMNS: Structured Billing Clauses & Sample Ledger */}
        <div className="lg:col-span-8 divide-y divide-stone-800/90">
          {PRICING_SECTIONS.map((section) => (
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

              {/* Architectural Sample Recharge Breakdown Table inside Section 03 */}
              {section.id === 'wallet-packs-gst' && (
                <div className="mt-6 rounded-2xl bg-[#111214] border border-stone-800/90 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-stone-800 flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                      Illustrative AstroWallet Recharge Ledger
                    </span>
                    <span className="text-[11px] text-stone-400">
                      SAC Code: 999799 • 18% GST
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-stone-800/80 text-[11px] uppercase tracking-wider text-stone-400">
                          <th className="py-3.5 px-5 font-semibold">Pack Selected</th>
                          <th className="py-3.5 px-4 font-semibold">GST (18%)</th>
                          <th className="py-3.5 px-4 font-semibold">Total Payable</th>
                          <th className="py-3.5 px-4 font-semibold">Promo Bonus</th>
                          <th className="py-3.5 px-5 font-semibold text-right">Wallet Balance</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-800/60">
                        {SAMPLE_PACKS.map((row) => (
                          <tr key={row.pack}>
                            <td className="py-3.5 px-5 font-bold text-white">{row.pack}</td>
                            <td className="py-3.5 px-4 text-stone-400">{row.gst}</td>
                            <td className="py-3.5 px-4 text-stone-300 font-medium">{row.payable}</td>
                            <td className="py-3.5 px-4 text-emerald-400 font-semibold">{row.bonus}</td>
                            <td className="py-3.5 px-5 text-right font-bold text-amber-400">
                              {row.walletCredit}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Direct Billing Desk Card inside Section 06 */}
              {section.id === 'off-platform-warning' && (
                <div className="mt-6 p-6 sm:p-8 rounded-2xl bg-[#111214] border border-stone-800/90 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                      GST &amp; Accounts Desk
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {SITE_CONFIG.brandName} Billing Concierge
                    </p>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                      Need a GST invoice copy or have a question about a wallet deduction?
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
              Ready to consult an Acharya or check live per-minute tariffs?
            </p>
            <Link
              href="/#astrologers"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:underline"
            >
              <span>Browse Verified Acharyas</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}