// app/talk-to-astrologer/page.jsx
'use client';

import React, { useState } from 'react';
import Navbar from '@/layout/Navbar';
import Footer from '@/layout/Footer';
import ServiceAppShowcase from '@/components/organisms/ServiceAppShowcase';
import ConsultationModal from '@/components/organisms/ConsultationModal';

export default function TalkToAstrologerPage() {
  const [walletBalance, setWalletBalance] = useState(0);
  const [modalData, setModalData] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      <Navbar
        walletBalance={walletBalance}
        onRechargeClick={() => setModalData({ astro: { name: 'Wallet' }, mode: 'Wallet' })}
      />
      <main>
        <ServiceAppShowcase serviceKey="talk-to-astrologer" />
      </main>
      <Footer />
      <ConsultationModal
        activeAstro={modalData?.astro ?? null}
        mode={modalData?.mode || 'Wallet'}
        onClose={() => setModalData(null)}
        onAddMoney={(amt) => setWalletBalance((p) => p + amt)}
      />
    </div>
  );
}