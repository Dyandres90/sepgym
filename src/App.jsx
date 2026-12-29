import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BasicRoutines from './components/BasicRoutines';
import PlansEcommerce from './components/PlansEcommerce';
import StudentEvaluationPortal from './components/StudentEvaluationPortal';
import ContactFooter from './components/ContactFooter';
import PurchaseModal from './components/PurchaseModal';

export default function App() {
  const [activePortal, setActivePortal] = useState('landing'); // 'landing' | 'trainer'
  const [selectedPlanForPurchase, setSelectedPlanForPurchase] = useState(null);

  return (
    <div className="min-h-screen bg-[#0B0F17] text-gray-100 flex flex-col font-sans">
      
      {/* Navigation Header */}
      <Navbar
        activePortal={activePortal}
        setActivePortal={setActivePortal}
      />

      {/* Main Content Areas */}
      <main className="flex-1">
        
        {/* Landing Hero */}
        <Hero
          onSelectPlanClick={() => {
            const el = document.getElementById('plans');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Philosophy & Pillars */}
        <About />

        {/* Free / Basic Workouts Showcase */}
        <BasicRoutines />

        {/* E-Commerce Customized Plans */}
        <PlansEcommerce
          onSelectPlan={(plan) => setSelectedPlanForPurchase(plan)}
        />

        {/* Student Physical Evaluation Dashboard (Trainer/Student demo switcher) */}
        <StudentEvaluationPortal
          activePortal={activePortal}
        />

      </main>

      {/* Footer & WhatsApp contact */}
      <ContactFooter />

      {/* Purchase Modal */}
      {selectedPlanForPurchase && (
        <PurchaseModal
          plan={selectedPlanForPurchase}
          onClose={() => setSelectedPlanForPurchase(null)}
        />
      )}

    </div>
  );
}
