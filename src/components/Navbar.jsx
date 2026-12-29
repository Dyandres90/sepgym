import React, { useState } from 'react';
import Logo from './Logo';
import { Dumbbell, UserCheck, ShoppingBag, Menu, X, Shield, PhoneCall } from 'lucide-react';

export default function Navbar({ activePortal, setActivePortal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Sobre SEP', href: '#about' },
    { name: 'Rutinas Básicas', href: '#routines' },
    { name: 'Planes & Precios', href: '#plans' },
    { name: 'Portal Evaluaciones', href: '#evaluations' },
    { name: 'Contacto', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F17]/85 backdrop-blur-md border-b border-gray-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <Logo size="normal" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-[#FFD100] transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls & Mode Switcher */}
        <div className="hidden lg:flex items-center gap-4">
          
          {/* Switcher Demo Portal */}
          <div className="bg-[#161B26] p-1 rounded-xl border border-gray-700/60 flex items-center gap-1">
            <button
              onClick={() => setActivePortal('landing')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activePortal === 'landing'
                  ? 'bg-[#FFD100] text-black shadow-md shadow-[#FFD100]/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              Landing / Tienda
            </button>

            <button
              onClick={() => setActivePortal('trainer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activePortal === 'trainer'
                  ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              Modo Entrenador
            </button>
          </div>

          <a
            href="#plans"
            className="bg-[#FFD100] hover:bg-[#E6BC00] text-black font-bold px-4 py-2 rounded-xl text-sm transition-all duration-200 shadow-lg shadow-[#FFD100]/20 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Ver Planes
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-[#161B26] text-gray-300 hover:text-white border border-gray-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161B26] border-b border-gray-800 px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-gray-200 hover:text-[#FFD100] py-2"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 border-t border-gray-800 space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Modo de Demostración:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setActivePortal('landing'); setMobileMenuOpen(false); }}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1 ${
                  activePortal === 'landing' ? 'bg-[#FFD100] text-black' : 'bg-gray-800 text-gray-300'
                }`}
              >
                <Dumbbell className="w-4 h-4" /> Landing/Alumno
              </button>
              <button
                onClick={() => { setActivePortal('trainer'); setMobileMenuOpen(false); }}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1 ${
                  activePortal === 'trainer' ? 'bg-emerald-500 text-black' : 'bg-gray-800 text-gray-300'
                }`}
              >
                <Shield className="w-4 h-4" /> Entrenador
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
