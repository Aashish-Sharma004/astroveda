// components/organisms/ContactUsContent.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Plus,
  Minus,
  Check,
  MapPin,
  Clock
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const DEPARTMENTS = [
  { id: 'support', label: 'Seeker Support' },
  { id: 'wallet', label: 'Billing & Wallet' },
  { id: 'acharya', label: 'Join as Acharya' },
  { id: 'press', label: 'Media & Partnerships' }
];

const FAQS = [
  {
    q: 'My wallet recharge was deducted, when will it reflect?',
    a: '99% of UPI and card recharges reflect instantly in your AstroWallet. If your bank server experiences a delay, the amount is either auto-credited within 15 minutes or refunded to your source account within 3–5 business days.'
  },
  {
    q: 'How do I apply to join as a verified astrologer?',
    a: 'Select "Join as Acharya" in the form above and mention your primary discipline (Vedic, KP, Tarot, Numerology, or Vastu) along with years of experience. Our onboarding panel reviews applications every Tuesday and Friday.'
  },
  {
    q: 'Are my birth details and consultation recordings private?',
    a: 'Strictly confidential. Your phone number is masked during calls, and neither your birth chart nor your chat history is ever shared with third parties.'
  },
  {
    q: 'Can I request a callback from customer support?',
    a: 'Yes. Drop your 10-digit registered mobile number in the form and our support desk will call you back within 45 minutes during working hours.'
  }
];

export default function ContactUsContent() {
  const [department, setDepartment] = useState('support');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-24">
      {/* =========================================================
          1. EDITORIAL HEADER (Clean Typography, Zero Clutter)
         ========================================================= */}
      <div className="border-b border-stone-800 pb-10 sm:pb-14">
        <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
          
          <span>Direct Concierge &amp; Support</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4 items-end">
          <h1 className="lg:col-span-8 text-4xl sm:text-6xl font-bold text-white tracking-tight leading-[1.06]">
            Let&apos;s start a conversation.
          </h1>
          <p className="lg:col-span-4 text-sm sm:text-base text-stone-400 leading-relaxed">
            Whether you need help with an active consultation, billing, or wish to join {SITE_CONFIG.brandName} as an Acharya—our team in Jaipur reads every message personally.
          </p>
        </div>
      </div>

      {/* =========================================================
          2. ASYMMETRIC SPLIT LAYOUT (Left Directory + Right Studio Form)
         ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 sm:pt-16 items-start">
        {/* LEFT 5 COLUMNS: Clean Hairline Directory */}
        <div className="lg:col-span-5 divide-y divide-stone-800/90">
          {/* Direct Voice Desk */}
          <div className="pb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400 block">
               Direct Helpline
            </span>
            <a
              href={`tel:${SITE_CONFIG.supportPhone}`}
              className="mt-2 inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold text-white hover:text-amber-400 transition-colors group"
            >
              <span>{SITE_CONFIG.supportPhone}</span>
              <ArrowUpRight className="w-5 h-5 text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <p className="text-xs sm:text-sm text-stone-400 mt-1.5">
              Available 24/7 for live consultation assistance and urgent wallet queries.
            </p>
          </div>

          {/* Direct Email */}
          <div className="py-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400 block">
               Electronic Mail
            </span>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="mt-2 inline-flex items-center gap-2 text-xl sm:text-2xl font-bold text-white hover:text-amber-400 transition-colors break-all group"
            >
              <span>{SITE_CONFIG.supportEmail}</span>
              <ArrowUpRight className="w-5 h-5 text-amber-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <p className="text-xs sm:text-sm text-stone-400 mt-1.5">
              Average response time under 2 hours. Ideal for receipts, feedback &amp; media.
            </p>
          </div>

          {/* Office Address */}
          <div className="py-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-400 block">
               Studio &amp; Headquarters
            </span>
            <h3 className="text-lg font-bold text-white mt-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              Jaipur, Rajasthan
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 mt-1.5 leading-relaxed">
              {SITE_CONFIG.brandName} Digital Pvt. Ltd.<br />
             SHOP NO. 6 & 7, GULAB VIHAR, AGRA ROAD, JAMDOLI, JAIPUR, RAJASTHAN – 302031, INDIA
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs text-stone-400">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Mon – Sat, 10:00 AM to 7:30 PM IST</span>
            </div>
          </div>

          {/* Minimalist Acharya Onboarding Callout */}
          <div className="pt-8">
            <div className="p-6 rounded-2xl bg-[#111214] border border-stone-800/90">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                For Vedic Scholars
              </span>
              <h4 className="text-base sm:text-lg font-bold text-white mt-1">
                Are you a practicing Acharya or Tarot Reader?
              </h4>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                We onboard only the top 3% of applicants through our 4-step blind chart audition.
              </p>
              <button
                type="button"
                onClick={() => setDepartment('acharya')}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline cursor-pointer"
              >
                Select &ldquo;Join as Acharya&rdquo; on the right <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT 7 COLUMNS: Handcrafted Architectural Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#111214] border border-stone-800/90 p-7 sm:p-12 shadow-xl">
            {submitted ? (
              <div className="py-16 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mt-5">
                  We&apos;ve received your note.
                </h3>
                <p className="text-sm text-stone-400 mt-2 leading-relaxed">
                  Thank you, <strong className="text-white">{form.name}</strong>. A member of our{' '}
                  {DEPARTMENTS.find((d) => d.id === department)?.label} team will reach out to you on{' '}
                  <strong className="text-amber-400">+91 {form.phone}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', email: '', message: '' });
                  }}
                  className="mt-8 text-xs font-bold uppercase tracking-widest text-amber-400 hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Department Selector */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">
                    Select Department
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {DEPARTMENTS.map((dept) => {
                      const active = department === dept.id;
                      return (
                        <button
                          key={dept.id}
                          type="button"
                          onClick={() => setDepartment(dept.id)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold text-left border transition-all cursor-pointer flex items-center justify-between ${
                            active
                              ? 'bg-amber-400/15 border-amber-400 text-amber-400 font-bold'
                              : 'bg-transparent border-stone-800 text-stone-400 hover:border-stone-700 hover:text-white'
                          }`}
                        >
                          <span className="truncate">{dept.label}</span>
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              active ? 'bg-amber-400' : 'bg-stone-700'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Minimalist Bottom-Border Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-medium text-stone-400">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Rahul SHarma"
                      className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-3 text-sm sm:text-base text-white placeholder:text-stone-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-400">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="flex items-center border-b border-stone-800 focus-within:border-amber-400 transition-colors">
                      <span className="text-sm text-stone-400 pr-2.5 select-none">+91</span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })
                        }
                        placeholder="98765 43210"
                        className="w-full bg-transparent py-3 text-sm sm:text-base text-white placeholder:text-stone-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-400">
                    Email Address <span className="text-stone-500">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-3 text-sm sm:text-base text-white placeholder:text-stone-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-400">
                    {department === 'acharya'
                      ? 'Share your discipline (Vedic/Tarot/KP), years of experience & city *'
                      : 'How can we help you today? *'}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={
                      department === 'acharya'
                        ? 'e.g., 8 years experience in Parashari Vedic Astrology, based in Jaipur...'
                        : 'Write your message or transaction ID here...'
                    }
                    className="w-full bg-transparent border-b border-stone-800 focus:border-amber-400 py-3 text-sm sm:text-base text-white placeholder:text-stone-600 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-stone-400">
                    Protected by {SITE_CONFIG.brandName} privacy guarantee.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer active:scale-95"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================
          3. CLEAN ACCORDION FAQ SECTION (Minimalist Horizontal Rows)
         ========================================================= */}
      <div className="mt-24 pt-16 border-t border-stone-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 tracking-tight">
              Quick answers before you write in.
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
              Need immediate astrological guidance instead?{' '}
              <Link href="/#astrologers" className="text-amber-400 font-semibold hover:underline">
                Browse live Acharyas →
              </Link>
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-800 border-y border-stone-800">
            {FAQS.map((item, idx) => {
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
                    <span className="w-7 h-7 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 group-hover:border-amber-400 group-hover:text-amber-400 shrink-0 transition-colors">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-stone-400 leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}