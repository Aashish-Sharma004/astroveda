// app/vastu/page.jsx
'use client';

import React, { useState } from 'react';
import Navbar from '@/layout/Navbar';
import Footer from '@/layout/Footer';
import VastuContent from '@/components/organisms/VastuContent';
import ConsultationModal from '@/components/organisms/ConsultationModal';

export default function VastuPage() {
  const [walletBalance, setWalletBalance] = useState(0);
  const [modalData, setModalData] = useState(null);

  const handleWalletRecharge = () => {
    setModalData({ astro: { name: 'Wallet' }, mode: 'Wallet' });
  };

  const handleAddMoney = (amount) => {
    setWalletBalance((prev) => prev + amount);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      <Navbar walletBalance={walletBalance} onRechargeClick={handleWalletRecharge} />

      <main>
        <VastuContent />
      </main>

      <Footer />

      <ConsultationModal
        activeAstro={modalData?.astro ?? null}
        mode={modalData?.mode || 'Wallet'}
        onClose={() => setModalData(null)}
        onAddMoney={handleAddMoney}
      />
    </div>
  );
}