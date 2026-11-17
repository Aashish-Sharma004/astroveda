// app/privacy-policy/page.jsx
'use client';

import React, { useState } from 'react';
import Navbar from '@/layout/Navbar';
import Footer from '@/layout/Footer';
import PrivacyPolicyContent from '@/components/organisms/PrivacyPolicyContent';
import ConsultationModal from '@/components/organisms/ConsultationModal';

export default function PrivacyPolicyPage() {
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
        <PrivacyPolicyContent />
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