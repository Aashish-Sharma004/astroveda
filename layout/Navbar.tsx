// layout/Navbar.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from '@/components/atoms/BrandLogo';
import Button from '@/components/atoms/Button';
import ThemeToggle from '@/components/atoms/ThemeToggle';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/85 dark:bg-slate-950/85 border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-17 flex items-center justify-between">
        <BrandLogo size="md" />

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700 dark:text-slate-300">
          <Link
            href="/"
            className={`hover:text-amber-500 dark:hover:text-amber-400 transition-colors ${
              pathname === '/' ? 'text-amber-600 dark:text-amber-400 font-semibold' : ''
            }`}
          >
            Home
          </Link>
          <Link
            href="/talk-to-astrologer"
            className={`hover:text-amber-500 dark:hover:text-amber-400 transition-colors ${
              pathname === '/talk-to-astrologer'
                ? 'text-amber-600 dark:text-amber-400 font-semibold'
                : ''
            }`}
          >
            Chat with Astrologer
          </Link>
          <Link
            href="/daily-horoscope"
            className={`hover:text-amber-500 dark:hover:text-amber-400 transition-colors ${
              pathname === '/daily-horoscope'
                ? 'text-amber-600 dark:text-amber-400 font-semibold'
                : ''
            }`}
          >
            Daily Horoscope
          </Link>
          <Link
            href="/free-kundli"
            className={`hover:text-amber-500 dark:hover:text-amber-400 transition-colors ${
              pathname === '/free-kundli' || pathname === '/kundli-matching'
                ? 'text-amber-600 dark:text-amber-400 font-semibold'
                : ''
            }`}
          >
            Free Kundli &amp; Matching
          </Link>
          <Link
            href="/blog"
            className={`hover:text-amber-500 dark:hover:text-amber-400 transition-colors ${
              pathname === '/blog'
                ? 'text-amber-600 dark:text-amber-400 font-semibold'
                : ''
            }`}
          >
            Journal
          </Link>
          <Link
            href="/about-us"
            className={`hover:text-amber-500 dark:hover:text-amber-400 transition-colors ${
              pathname === '/about-us'
                ? 'text-amber-600 dark:text-amber-400 font-semibold'
                : ''
            }`}
          >
            About Us
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* ☀️ / 🌙 Dark & Light Mode Switcher */}
          <ThemeToggle />

          <Link href="/contact">
            <Button variant="primary" size="sm">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}