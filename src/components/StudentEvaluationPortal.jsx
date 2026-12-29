import React, { useState, useEffect } from 'react';
import { fetchStudents, fetchStudentEvaluations, saveEvaluation } from '../services/api';
import { Shield, User, Scale, Activity, TrendingUp, Calendar, PlusCircle, Save, CheckCircle, FileText } from 'lucide-react';

export default function StudentEvaluationPortal({ activePortal }) {
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState(2); // ID default
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewEvalForm, setShowNewEvalForm] = useState(false);
  const [successBanner, setSuccessBanner] = useState('');

  // Form State
  const [weightKg, setWeightKg] = useState('78.5');
  const [heightCm, setHeightCm] = useState('178');
  const [bodyFatPct, setBodyFatPct] = useState('18.2');
  const [muscleMassKg, setMuscleMassKg] = useState('37.5');
  const [benchPressRm, setBenchPressRm] = useState('87.5');
  const [squatRm, setSquatRm] = useState('125');
  const [deadliftRm, setDeadliftRm] = useState('145');
  const [goalsNotes, setGoalsNotes] = useState('Superar los 130kg en Sentadilla y mantener porcentaje de grasa estable.');
  const [trainerFeedback, setTrainerFeedback] = useState('Excelente postura. Continuar con la fase de sobrecarga progresiva.');
  const [nextReviewDate, setNextReviewDate] = useState('2026-09-24');

  useEffect(() => {
    loadStudentsData();
  }, []);

  useEffect(() => {
    if (selectedStudentId) {
      loadEvaluations(selectedStudentId);
    }
  }, [selectedStudentId]);

  const loadStudentsData = async () => {
    const list = await fetchStudents();
    setStudents(list);
    if (list.length > 0) setSelectedStudentId(list[0].id);
  };

  const loadEvaluations = async (id) => {
    setLoading(true);
    const data = await fetchStudentEvaluations(id);
    setEvaluations(data);
    setLoading(false);
  };

  const handleCreateEvaluation = async (e) => {
    e.preventDefault();
    const payload = {
      student_id: selectedStudentId,
      weight_kg: weightKg,
      height_cm: heightCm,
      body_fat_pct: bodyFatPct,
      muscle_mass_kg: muscleMassKg,
      bench_press_rm: benchPressRm,
      squat_rm: squatRm,
      deadlift_rm: deadliftRm,
      goals_notes: goalsNotes,
      trainer_feedback: trainerFeedback,
      next_review_date: nextReviewDate
    };

    const res = await saveEvaluation(payload);
    if (res.success) {
      setSuccessBanner('¡Evaluación registrada correctamente!');
      setShowNewEvalForm(false);
      loadEvaluations(selectedStudentId);
      setTimeout(() => setSuccessBanner(''), 4000);
    }
  };

  const currentStudent = students.find(s => s.id === parseInt(selectedStudentId, 10)) || { name: 'Alumno Seleccionado' };
  const latestEval = evaluations.length > 0 ? evaluations[evaluations.length - 1] : null;

  return (
    <section id="evaluations" className="py-24 bg-[#0B0F17] relative border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Switcher explanation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161B26] border border-emerald-500/30 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              Módulo de Evaluación Biométrica & Alumnos
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {activePortal === 'trainer' ? 'Panel de Evaluación del Entrenador' : 'Portal del Alumno: Tu Progreso SEP'}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-1">
              {activePortal === 'trainer'
                ? 'Registra métricas físicas, RMs de fuerza y feedback directo para tus alumnos pagos.'
                : 'Visualiza tus evaluaciones biométricas pasadas, evolución de masa/grasa y notas del profesor.'}
            </p>
          </div>

          {/* Student Picker Selector */}
          <div className="bg-[#161B26] p-3 rounded-2xl border border-gray-800 flex items-center gap-3">
            <User className="w-5 h-5 text-[#FFD100]" />
            <div className="text-xs">
              <p className="text-gray-400 font-medium">Alumno Seleccionado:</p>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(parseInt(e.target.value, 10))}
                className="bg-transparent font-bold text-white focus:outline-none text-sm cursor-pointer"
              >
                {students.map((st) => (
                  <option key={st.id} value={st.id} className="bg-[#161B26] text-white">
                    {st.name} ({st.plan || 'Plan Activo'})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {successBanner && (
          <div className="mb-8 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-sm flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            {successBanner}
          </div>
        )}

        {/* Dashboard Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Summary & Biometric Cards */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Student Profile Card */}
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFD100] text-black font-black text-xl flex items-center justify-center shadow-lg shadow-[#FFD100]/20">
                  {currentStudent.name ? currentStudent.name.charAt(0) : 'A'}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{currentStudent.name}</h3>
                  <p className="text-xs text-gray-400">{currentStudent.email}</p>
                  <span className="inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#FFD100]/20 text-[#FFD100]">
                    {currentStudent.plan || 'Plan Pro Personalizado'}
                  </span>
                </div>
              </div>

              {latestEval && (
                <div className="pt-4 border-t border-gray-800 grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                    <p className="text-gray-400">Último Peso</p>
                    <p className="text-lg font-bold text-white mt-0.5">{latestEval.weight_kg} kg</p>
                  </div>
                  <div className="bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                    <p className="text-gray-400">% Grasa BodyFat</p>
                    <p className="text-lg font-bold text-[#FFD100] mt-0.5">{latestEval.body_fat_pct}%</p>
                  </div>
                </div>
              )}
            </div>

            {/* Force Metrics Cards (RM) */}
            {latestEval && (
              <div className="glass-card p-6 rounded-3xl space-y-4">
                <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#FFD100]" />
                  RMs de Fuerza Máxima
                </h4>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                    <span className="font-medium text-gray-300">Sentadilla (Squat)</span>
                    <span className="font-black text-sm text-white">{latestEval.squat_rm} kg</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                    <span className="font-medium text-gray-300">Press de Banca (Bench)</span>
                    <span className="font-black text-sm text-white">{latestEval.bench_press_rm} kg</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                    <span className="font-medium text-gray-300">Peso Muerto (Deadlift)</span>
                    <span className="font-black text-sm text-white">{latestEval.deadlift_rm} kg</span>
                  </div>
                </div>
              </div>
            )}

            {/* Action for Trainer: Add Evaluation */}
            {activePortal === 'trainer' && (
              <button
                onClick={() => setShowNewEvalForm(!showNewEvalForm)}
                className="w-full py-3.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold rounded-2xl transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-500/20"
              >
                <PlusCircle className="w-5 h-5" />
                {showNewEvalForm ? 'Cancelar Nueva Evaluación' : 'Registrar Nueva Evaluación'}
              </button>
            )}

          </div>

          {/* Right Column: History Timeline or New Evaluation Form */}
          <div className="lg:col-span-8">
            
            {showNewEvalForm && activePortal === 'trainer' ? (
              /* FORM: Registrar Nueva Evaluación */
              <form onSubmit={handleCreateEvaluation} className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-400" />
                    Nueva Ficha de Evaluación Física
                  </h3>
                  <span className="text-xs text-gray-400">Alumno: {currentStudent.name}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Peso (kg) *</label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={weightKg}
                      onChange={(e) => setWeightKg(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Altura (cm) *</label>
                    <input
                      type="number"
                      required
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">% Grasa (BF)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={bodyFatPct}
                      onChange={(e) => setBodyFatPct(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Masa Muscular (kg)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={muscleMassKg}
                      onChange={(e) => setMuscleMassKg(e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-800 space-y-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Marcas de Fuerza Estimadas (1RM en kg)</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] text-gray-300 mb-1">Press Banca</label>
                      <input
                        type="number"
                        value={benchPressRm}
                        onChange={(e) => setBenchPressRm(e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-300 mb-1">Sentadilla</label>
                      <input
                        type="number"
                        value={squatRm}
                        onChange={(e) => setSquatRm(e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-300 mb-1">Peso Muerto</label>
                      <input
                        type="number"
                        value={deadliftRm}
                        onChange={(e) => setDeadliftRm(e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Objetivos & Notas del Alumno</label>
                    <textarea
                      rows="2"
                      value={goalsNotes}
                      onChange={(e) => setGoalsNotes(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-xs focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Devolución & Recomendaciones del Entrenador</label>
                    <textarea
                      rows="2"
                      value={trainerFeedback}
                      onChange={(e) => setTrainerFeedback(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#0B0F17] border border-gray-700 text-white text-xs focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNewEvalForm(false)}
                    className="px-5 py-2.5 rounded-xl bg-gray-800 text-gray-300 font-bold text-xs hover:bg-gray-700"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20"
                  >
                    <Save className="w-4 h-4" /> Guardar Evaluación
                  </button>
                </div>

              </form>
            ) : (
              /* EVALUATIONS HISTORY TIMELINE */
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-white">Historial de Evaluaciones Biométricas</h3>
                  <span className="text-xs text-gray-400">{evaluations.length} Revisiones Registradas</span>
                </div>

                {loading ? (
                  <div className="h-64 bg-[#161B26] rounded-3xl animate-pulse border border-gray-800" />
                ) : evaluations.length === 0 ? (
                  <div className="text-center py-16 bg-[#161B26] rounded-3xl border border-gray-800 text-gray-400">
                    No hay evaluaciones registradas aún para este alumno.
                  </div>
                ) : (
                  <div className="space-y-6">
                    {evaluations.map((ev, idx) => (
                      <div
                        key={ev.id || idx}
                        className="glass-card p-6 rounded-3xl space-y-4 border border-gray-800 hover:border-gray-700 transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-800 pb-3 gap-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#FFD100]" />
                            <span className="font-bold text-white text-sm">
                              Evaluación del {ev.evaluation_date}
                            </span>
                          </div>
                          <span className="text-xs text-gray-400">
                            Evaluador: <strong className="text-gray-200">{ev.evaluator_name || 'Prof. Santiago'}</strong>
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div className="bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                            <span className="text-gray-400">Peso Corporal</span>
                            <p className="text-base font-bold text-white mt-0.5">{ev.weight_kg} kg</p>
                          </div>
                          <div className="bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                            <span className="text-gray-400">% Grasa</span>
                            <p className="text-base font-bold text-[#FFD100] mt-0.5">{ev.body_fat_pct || '--'}%</p>
                          </div>
                          <div className="bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                            <span className="text-gray-400">Masa Muscular</span>
                            <p className="text-base font-bold text-emerald-400 mt-0.5">{ev.muscle_mass_kg || '--'} kg</p>
                          </div>
                          <div className="bg-[#0B0F17] p-3 rounded-xl border border-gray-800">
                            <span className="text-gray-400">Sentadilla 1RM</span>
                            <p className="text-base font-bold text-white mt-0.5">{ev.squat_rm || '--'} kg</p>
                          </div>
                        </div>

                        {ev.trainer_feedback && (
                          <div className="bg-[#0B0F17] p-4 rounded-2xl border border-gray-800 text-xs space-y-1">
                            <p className="font-bold text-[#FFD100]">Devolución del Entrenador:</p>
                            <p className="text-gray-300 italic leading-relaxed">"{ev.trainer_feedback}"</p>
                          </div>
                        )}

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
