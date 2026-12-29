import React from 'react';

export default function Logo({ className = "", size = "normal" }) {
  // Configuración de escalas según el tamaño solicitado
  const isSmall = size === "small";
  
  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <div className="relative flex items-center tracking-tighter font-extrabold text-white">
        <span className={`${isSmall ? 'text-2xl' : 'text-4xl md:text-5xl'} font-black tracking-widest leading-none font-sans text-white`}>
          SEP
        </span>
        {/* Rayo amarillo distintivo SEP */}
        <svg 
          className={`${isSmall ? 'w-6 h-6 -ml-1' : 'w-10 h-10 md:w-12 md:h-12 -ml-2'} text-[#FFD100] drop-shadow-[0_0_8px_rgba(255,209,0,0.5)] transform -rotate-6`}
          viewBox="0 0 24 24" 
          fill="currentColor"
        >
          <path d="M13 2L3 14h7v8l11-12h-8l5-8z" />
        </svg>
      </div>
      <span className={`${isSmall ? 'text-[9px]' : 'text-[11px] md:text-[13px]'} font-semibold tracking-wider uppercase text-gray-300 -mt-1`}>
        Sala de Entrenamiento Personalizado
      </span>
    </div>
  );
}
