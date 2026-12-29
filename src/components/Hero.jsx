import React from 'react';
import { Zap, Activity, Award, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Hero({ onSelectPlanClick }) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden bg-[#0B0F17]">
      
      {/* Visual Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD100]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d15_1px,transparent_1px),linear-gradient(to_bottom,#1f293d15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Pill Tagline */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161B26] border border-[#FFD100]/30 text-xs font-semibold text-[#FFD100]">
              <Zap className="w-4 h-4 fill-[#FFD100]" />
              <span>SALA DE ENTRENAMIENTO PERSONALIZADO</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Tu cuerpo no necesita una rutina genérica. <br />
              <span className="text-gradient-gold">Necesita un plan hecho a tu medida.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              Evaluamos tu condición física, diseñamos tus rutinas y medimos tu evolución mes a mes con análisis biométricos reales.
            </p>

            {/* Key benefits list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto lg:mx-0 pt-2 text-left">
              {[
                "Planes 100% personalizados",
                "Evaluaciones biométricas periódicas",
                "Monitoreo directo del entrenador",
                "Acceso a tienda e-commerce de planes"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Buttons CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#plans"
                onClick={onSelectPlanClick}
                className="w-full sm:w-auto px-8 py-4 bg-[#FFD100] hover:bg-[#E6BC00] text-black font-extrabold rounded-2xl transition-all duration-300 shadow-xl shadow-[#FFD100]/25 hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-3 text-base"
              >
                <span>Contratar Plan Personalizado</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#routines"
                className="w-full sm:w-auto px-7 py-4 bg-[#161B26] hover:bg-[#1f293d] text-gray-200 border border-gray-700/80 font-bold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 text-base"
              >
                <Activity className="w-5 h-5 text-[#FFD100]" />
                <span>Ver Rutinas Gratis</span>
              </a>
            </div>

            {/* Stats Row */}
            <div className="pt-8 border-t border-gray-800/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">+500</p>
                <p className="text-xs text-gray-400 font-medium">Alumnos Evaluados</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-[#FFD100]">98%</p>
                <p className="text-xs text-gray-400 font-medium">Objetivos Cumplidos</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">100%</p>
                <p className="text-xs text-gray-400 font-medium">Guiado Profesional</p>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            
            {/* Card Background Glow */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Image Container with Custom Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-gray-700/80 shadow-2xl bg-[#161B26]">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
                  alt="SEP Gym Entrenamiento"
                  className="w-full h-[450px] object-cover object-center filter brightness-90 contrast-105 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent opacity-90" />

                {/* Floating Metric Badge 1 */}
                <div className="absolute top-6 left-6 bg-[#0B0F17]/90 backdrop-blur-md p-3.5 rounded-2xl border border-gray-700/80 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FFD100]/20 flex items-center justify-center text-[#FFD100]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Método SEP</p>
                    <p className="text-sm font-bold text-white">Evaluación Física 360°</p>
                  </div>
                </div>

                {/* Floating Metric Badge 2 */}
                <div className="absolute bottom-6 right-6 bg-[#0B0F17]/90 backdrop-blur-md p-4 rounded-2xl border border-gray-700/80 shadow-xl max-w-[240px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-300 font-semibold">Progreso Alumno</span>
                    <span className="text-xs font-extrabold text-[#FFD100]">+14.5% Fuerza</span>
                  </div>
                  <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#FFD100] h-full w-[82%] rounded-full shadow-[0_0_10px_#FFD100]" />
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
