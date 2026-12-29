import React from 'react';
import Logo from './Logo';
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, ArrowUp } from 'lucide-react';

export default function ContactFooter() {
  const whatsappUrl = "https://wa.me/5492604481315?text=Hola%20SEP%20Gym!%20Me%20interesa%20consultar%20por%20los%20planes%20de%20entrenamiento%20personalizado.";

  return (
    <footer id="contact" className="bg-[#080B11] text-gray-400 relative pt-20 pb-12 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Brand & WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6">
            <Logo size="normal" />
            
            <p className="text-sm text-gray-300 leading-relaxed max-w-md">
              SEP (Sala de Entrenamiento Personalizado). Tu espacio exclusivo para transformar tu fuerza, salud física y rendimiento con profesionalismo.
            </p>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:scale-[1.02]"
              >
                <MessageCircle className="w-5 h-5 fill-black" />
                Contactar por WhatsApp Directo
              </a>
            </div>
          </div>

          {/* Center Column: Hours & Address */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider">
              Ubicación & Horarios
            </h4>

            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" />
                <span>Belgrano 944, San Rafael - Mendoza, Argentina</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span>+54 9 260 448-1315</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span>contacto@sepgym.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300 pt-1">
                <Clock className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Lunes a Viernes: 08:00 a 22:00 hs</p>
                  <p className="text-gray-400">Sábados: 09:00 a 14:00 hs</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column: Fast Links & Map Placeholder */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider">
              Enlaces Rápido
            </h4>

            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-[#FFD100] transition-colors">Inicio</a></li>
              <li><a href="#about" className="hover:text-[#FFD100] transition-colors">Sobre la Sala SEP</a></li>
              <li><a href="#routines" className="hover:text-[#FFD100] transition-colors">Rutinas Gratuitas</a></li>
              <li><a href="#plans" className="hover:text-[#FFD100] transition-colors">Planes E-Commerce</a></li>
              <li><a href="#evaluations" className="hover:text-[#FFD100] transition-colors">Portal de Alumnos</a></li>
            </ul>

            <div className="pt-2 flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-xl bg-[#161B26] border border-gray-800 text-gray-300 hover:text-[#FFD100] hover:border-[#FFD100] flex items-center justify-center transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-[#161B26] border border-gray-800 text-gray-300 hover:text-[#FFD100] hover:border-[#FFD100] flex items-center justify-center transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} SEP - Sala de Entrenamiento Personalizado. Todos los derechos reservados.</p>
          <a href="#hero" className="flex items-center gap-1 hover:text-[#FFD100] transition-colors">
            Volver Arriba <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
