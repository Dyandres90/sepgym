import React, { useState, useEffect } from 'react';
import { fetchPlans } from '../services/api';
import { Check, Zap, Sparkles, ShieldCheck } from 'lucide-react';

export default function PlansEcommerce({ onSelectPlan }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    setLoading(true);
    const data = await fetchPlans();
    setPlans(data);
    setLoading(false);
  };

  return (
    <section id="plans" className="py-24 bg-[#0E131F] relative border-t border-gray-800">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FFD100]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161B26] border border-[#FFD100]/30 text-xs font-bold text-[#FFD100] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            E-Commerce & Asesoría Online
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Planes de Entrenamiento Personalizado
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Elige el nivel de acompañamiento ideal para ti. Todos los planes incluyen evaluación biométrica y seguimiento profesional.
          </p>
        </div>

        {/* Plans Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 bg-[#161B26] rounded-3xl animate-pulse border border-gray-800" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan) => {
              const isFeatured = plan.is_featured;

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                    isFeatured
                      ? 'bg-[#161B26] border-2 border-[#FFD100] shadow-2xl shadow-[#FFD100]/15 md:-translate-y-3'
                      : 'glass-card border border-gray-800 hover:border-gray-700'
                  }`}
                >
                  {/* Badge for Featured Plan */}
                  {isFeatured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFD100] text-black text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-black" />
                      MÁS POPULAR
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-white">{plan.title}</h3>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">{plan.description}</p>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1 pt-2 border-t border-gray-800">
                      <span className="text-4xl font-black text-white">
                        ${Number(plan.price).toLocaleString('es-AR')}
                      </span>
                      <span className="text-xs text-gray-400 font-semibold">/ {plan.period}</span>
                    </div>

                    {/* Features list */}
                    <ul className="space-y-3 pt-4 border-t border-gray-800">
                      {plan.features_json && plan.features_json.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs text-gray-300">
                          <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${isFeatured ? 'bg-[#FFD100] text-black' : 'bg-gray-800 text-[#FFD100]'}`}>
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Buy Button */}
                  <div className="pt-8">
                    <button
                      onClick={() => onSelectPlan(plan)}
                      className={`w-full py-4 rounded-2xl font-extrabold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                        isFeatured
                          ? 'bg-[#FFD100] hover:bg-[#E6BC00] text-black shadow-[#FFD100]/20 hover:scale-[1.02]'
                          : 'bg-gray-800 hover:bg-gray-700 text-white'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Contratar Plan Ahora
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
