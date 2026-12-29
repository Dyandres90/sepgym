import React from 'react';
import { Target, Users, TrendingUp, ShieldCheck } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: <Target className="w-7 h-7 text-[#FFD100]" />,
      title: "Planes Específicos",
      description: "Adaptamos la carga, el volumen y los ejercicios según tu nivel actual, lesiones previas y metas."
    },
    {
      icon: <TrendingUp className="w-7 h-7 text-[#FFD100]" />,
      title: "Evaluación Continua",
      description: "Medimos peso, % de grasa corporal, masa muscular y marcas de fuerza (1RM) periódicamente."
    },
    {
      icon: <Users className="w-7 h-7 text-[#FFD100]" />,
      title: "Comunidad & Guía",
      description: "No entrenas solo. Cuentas con la asistencia constante del entrenador en sala y por la app."
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-[#FFD100]" />,
      title: "Resultados Sostenibles",
      description: "Enfocados en salud articular, técnica pulcra y hábitos duraderos a largo plazo."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0E131F] relative border-t border-b border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-[#FFD100] text-sm font-bold tracking-widest uppercase">
            La Filosofía de SEP Gym
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            ¿Por qué una Sala de Entrenamiento Personalizado?
          </p>
          <p className="text-gray-300 text-base sm:text-lg">
            En un gimnasio tradicional eres un número más. En SEP, diseñamos un ecosistema de entrenamiento guiado donde cada repetición tiene una razón de ser.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover p-8 rounded-3xl space-y-4 relative overflow-hidden group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#0B0F17] border border-gray-700/80 flex items-center justify-center group-hover:border-[#FFD100] transition-colors">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#FFD100] transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
