import React, { useState, useEffect } from 'react';
import { fetchRoutines } from '../services/api';
import { Dumbbell, Clock, Flame, Filter, ChevronRight, X } from 'lucide-react';

export default function BasicRoutines() {
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedLevel, setSelectedLevel] = useState('Todos');
  const [activeModalRoutine, setActiveModalRoutine] = useState(null);

  const categories = ['Todas', 'Fuerza', 'Hipertrofia', 'Movilidad', 'Resistencia'];
  const levels = ['Todos', 'Principiante', 'Intermedio', 'Avanzado'];

  useEffect(() => {
    loadRoutines();
  }, [selectedCategory, selectedLevel]);

  const loadRoutines = async () => {
    setLoading(true);
    const data = await fetchRoutines(
      selectedCategory === 'Todas' ? '' : selectedCategory,
      selectedLevel === 'Todos' ? '' : selectedLevel
    );
    setRoutines(data);
    setLoading(false);
  };

  return (
    <section id="routines" className="py-24 bg-[#0B0F17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[#FFD100] text-sm font-bold tracking-widest uppercase">
              Entrenamientos Abiertos
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Catálogo de Rutinas Básicas
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
              Explora ejemplos de nuestras rutinas estructurales. Al inscribirte en SEP, adaptamos cada serie y repetición a tu nivel.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-[#161B26] p-1.5 rounded-2xl border border-gray-800">
              <Filter className="w-4 h-4 text-[#FFD100] ml-2" />
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#FFD100] text-black shadow-md shadow-[#FFD100]/20'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Routines Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-[#161B26] rounded-3xl animate-pulse border border-gray-800" />
            ))}
          </div>
        ) : routines.length === 0 ? (
          <div className="text-center py-16 bg-[#161B26] rounded-3xl border border-gray-800">
            <Dumbbell className="w-12 h-12 text-gray-500 mx-auto mb-3" />
            <p className="text-lg font-bold text-white">No se encontraron rutinas para estos filtros</p>
            <button
              onClick={() => { setSelectedCategory('Todas'); setSelectedLevel('Todos'); }}
              className="mt-4 text-xs font-bold text-[#FFD100] underline"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {routines.map((routine) => (
              <div
                key={routine.id}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between group"
              >
                {/* Routine Cover Image */}
                <div className="relative h-48 overflow-hidden bg-gray-900">
                  <img
                    src={routine.image_url}
                    alt={routine.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161B26] via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#FFD100] text-black font-extrabold text-[11px] px-2.5 py-1 rounded-lg uppercase tracking-wider">
                      {routine.category}
                    </span>
                    <span className="bg-black/70 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg">
                      {routine.level}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-4 flex items-center gap-1 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-gray-200">
                    <Clock className="w-3.5 h-3.5 text-[#FFD100]" />
                    <span>{routine.duration_mins} min</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-white group-hover:text-[#FFD100] transition-colors">
                      {routine.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                      {routine.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-400">
                      {routine.exercises_json ? routine.exercises_json.length : 4} Ejercicios Clave
                    </span>
                    <button
                      onClick={() => setActiveModalRoutine(routine)}
                      className="text-xs font-bold text-[#FFD100] hover:text-white flex items-center gap-1 group-hover:translate-x-1 transition-all"
                    >
                      Ver Detalle <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Routine Detail Modal */}
      {activeModalRoutine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#161B26] border border-gray-700/80 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveModalRoutine(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-gray-800 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <span className="bg-[#FFD100] text-black text-xs font-extrabold px-3 py-1 rounded-lg uppercase">
                {activeModalRoutine.category}
              </span>
              <span className="text-xs font-semibold text-gray-400">
                Nivel: {activeModalRoutine.level}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {activeModalRoutine.title}
            </h3>
            <p className="text-sm text-gray-300">
              {activeModalRoutine.description}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Estructura de Ejercicios:
              </h4>

              <div className="space-y-2">
                {activeModalRoutine.exercises_json && activeModalRoutine.exercises_json.map((ex, idx) => (
                  <div key={idx} className="bg-[#0B0F17] p-3.5 rounded-2xl border border-gray-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-[#FFD100]/20 text-[#FFD100] font-black text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-sm text-white">{ex.name}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-medium text-gray-400">
                      <span className="bg-gray-800 px-2.5 py-1 rounded-lg text-gray-200 font-semibold">{ex.sets} Series</span>
                      <span className="bg-gray-800 px-2.5 py-1 rounded-lg text-[#FFD100] font-semibold">{ex.reps} Reps</span>
                      <span className="hidden sm:inline text-gray-500">Descanso: {ex.rest}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-800 flex justify-end">
              <button
                onClick={() => setActiveModalRoutine(null)}
                className="px-6 py-2.5 bg-[#FFD100] text-black font-bold text-sm rounded-xl hover:bg-[#E6BC00] transition-all"
              >
                Entendido
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
