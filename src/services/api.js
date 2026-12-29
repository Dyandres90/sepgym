// Service layer para comunicarse con el servidor Express o fallback mock

const API_BASE = '/api';

export const fetchRoutines = async (category = '', level = '') => {
  try {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (level) params.append('level', level);

    const res = await fetch(`${API_BASE}/routines?${params.toString()}`);
    if (!res.ok) throw new Error('Error al conectar con la API');
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('📌 Usando fallback local para rutinas:', error.message);
    // Mock Data Fallback
    const mock = [
      {
        id: 1,
        title: 'Iniciación Full Body SEP',
        category: 'Fuerza',
        level: 'Principiante',
        duration_mins: 45,
        description: 'Rutina integral para adaptar tus articulaciones y masa muscular con movimientos fundamentales.',
        exercises_json: [
          { name: 'Sentadillas Goblet', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Flexiones de Brazo (asistidas)', sets: 3, reps: '8-10', rest: '60s' },
          { name: 'Remo con Mancuerna', sets: 3, reps: '12 por lado', rest: '60s' },
          { name: 'Plancha Abdominal', sets: 3, reps: '30 seg', rest: '45s' }
        ],
        image_url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 2,
        title: 'Hipertrofia Torso-Pierna (Torso Día 1)',
        category: 'Hipertrofia',
        level: 'Intermedio',
        duration_mins: 60,
        description: 'Optimiza el crecimiento muscular enfocando fuerza máxima y tensión mecánica.',
        exercises_json: [
          { name: 'Press de Banca con Barra', sets: 4, reps: '6-8', rest: '90s' },
          { name: 'Dominadas o Jalón al Pecho', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Press Militar con Mancuernas', sets: 3, reps: '10', rest: '75s' },
          { name: 'Remo Gironda', sets: 3, reps: '12', rest: '60s' },
          { name: 'Super-serie Biceps/Triceps', sets: 3, reps: '12-15', rest: '60s' }
        ],
        image_url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 3,
        title: 'Movilidad Articular & Core Shield',
        category: 'Movilidad',
        level: 'Principiante',
        duration_mins: 35,
        description: 'Desbloquea tu cadera y hombros, elimina dolores lumbares y fortalece tu postura.',
        exercises_json: [
          { name: 'Cat-Cow & Thread the Needle', sets: 2, reps: '10', rest: '30s' },
          { name: 'Sentadilla World Greatest Stretch', sets: 3, reps: '6 por lado', rest: '45s' },
          { name: 'Bird-Dog Controlado', sets: 3, reps: '10 por lado', rest: '45s' },
          { name: 'Deadbug con Pausa', sets: 3, reps: '12', rest: '45s' }
        ],
        image_url: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 4,
        title: 'Potencia & HIIT Funcional SEP',
        category: 'Resistencia',
        level: 'Avanzado',
        duration_mins: 40,
        description: 'Circuito metabólico de alta intensidad para quemar grasa y maximizar tu VO2 max.',
        exercises_json: [
          { name: 'Kettlebell Swings', sets: 4, reps: '45 seg', rest: '15s' },
          { name: 'Burpees sobre Caja', sets: 4, reps: '45 seg', rest: '15s' },
          { name: 'Slam Ball Slam', sets: 4, reps: '45 seg', rest: '15s' },
          { name: 'Rower / Remergómetro', sets: 4, reps: '45 seg', rest: '15s' }
        ],
        image_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
      }
    ];

    let filtered = [...mock];
    if (category && category !== 'Todas') filtered = filtered.filter(r => r.category === category);
    if (level && level !== 'Todos') filtered = filtered.filter(r => r.level === level);
    return filtered;
  }
};

export const fetchPlans = async () => {
  try {
    const res = await fetch(`${API_BASE}/plans`);
    if (!res.ok) throw new Error('Error al consultar planes');
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.warn('📌 Usando fallback local para planes:', error.message);
    return [
      {
        id: 1,
        title: 'Plan Esencial SEP',
        price: 18000.00,
        period: 'Mes',
        description: 'Ideal para quienes inician y buscan una rutina guiada con ajustes semanales.',
        features_json: [
          'Rutina personalizada mes a mes',
          'Acceso a la app de seguimiento de progreso',
          'Corrección de técnica por video',
          'Soporte por WhatsApp de Lunes a Viernes'
        ],
        is_featured: false
      },
      {
        id: 2,
        title: 'Plan Pro Personalizado',
        price: 29000.00,
        period: 'Mes',
        description: 'El programa estrella para máxima transformación con evaluaciones quincenales.',
        features_json: [
          'Todo lo del Plan Esencial',
          'Evaluación física presencial / online cada 15 días',
          'Plan de nutrición y macros orientativo',
          'Ajuste semanal continuo de cargas y volumen',
          'Atención prioritaria del entrenador'
        ],
        is_featured: true
      },
      {
        id: 3,
        title: 'Plan Elite VIP (1 a 1)',
        price: 45000.00,
        period: 'Mes',
        description: 'Entrenamiento presencial exclusivo y seguimiento integral diario.',
        features_json: [
          'Sesiones 1 a 1 en la Sala SEP',
          'Evaluaciones biométricas semanales',
          'Optimización de descanso y suplementación',
          'Acceso total a catálogo completo de rutinas',
          'Contacto directo 24/7 con el entrenador'
        ],
        is_featured: false
      }
    ];
  }
};

export const createOrder = async (orderData) => {
  try {
    const res = await fetch(`${API_BASE}/plans/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    if (!res.ok) throw new Error('Error al crear orden');
    return await res.json();
  } catch (error) {
    console.warn('📌 Simulando orden en cliente:', error.message);
    return {
      success: true,
      message: '¡Plan contratado con éxito! Bienvenido a SEP Gym.',
      orderId: Math.floor(Math.random() * 89999) + 10000
    };
  }
};

export const fetchStudents = async () => {
  try {
    const res = await fetch(`${API_BASE}/evaluations/students`);
    if (!res.ok) throw new Error('Error al obtener alumnos');
    const data = await res.json();
    return data.data;
  } catch (error) {
    return [
      { id: 2, name: 'Lucas Alumno', email: 'lucas@gmail.com', phone: '+54 9 11 1234-5678', plan: 'Plan Pro Personalizado' },
      { id: 3, name: 'Mariana Gómez', email: 'mariana@gmail.com', phone: '+54 9 11 5555-4444', plan: 'Plan Esencial SEP' }
    ];
  }
};

export const fetchStudentEvaluations = async (studentId) => {
  try {
    const res = await fetch(`${API_BASE}/evaluations/student/${studentId}`);
    if (!res.ok) throw new Error('Error al obtener historial');
    const data = await res.json();
    return data.data;
  } catch (error) {
    return [
      {
        id: 1,
        student_id: 2,
        student_name: 'Lucas Alumno',
        evaluator_name: 'Prof. Santiago Entrenador',
        evaluation_date: '2026-07-10',
        weight_kg: 82.50,
        height_cm: 178.00,
        body_fat_pct: 21.40,
        muscle_mass_kg: 36.20,
        bench_press_rm: 80.00,
        squat_rm: 110.00,
        deadlift_rm: 130.00,
        goals_notes: 'Objetivo: Bajar porcentaje de grasa al 16% y subir fuerza en Sentadilla.',
        trainer_feedback: 'Buen inicio. Mejorar la profundidad en la sentadilla y mantener constancia en los macros.',
        next_review_date: '2026-08-10'
      },
      {
        id: 2,
        student_id: 2,
        student_name: 'Lucas Alumno',
        evaluator_name: 'Prof. Santiago Entrenador',
        evaluation_date: '2026-08-10',
        weight_kg: 79.80,
        height_cm: 178.00,
        body_fat_pct: 18.90,
        muscle_mass_kg: 37.10,
        bench_press_rm: 85.00,
        squat_rm: 120.00,
        deadlift_rm: 140.00,
        goals_notes: 'Revisión mensual: Excelente baja de grasa y ganancia de masa magra.',
        trainer_feedback: 'Progreso destacable. Aumentamos carga en press de banca y mantenemos la dieta en déficit controlado.',
        next_review_date: '2026-09-10'
      }
    ];
  }
};

export const saveEvaluation = async (evalData) => {
  try {
    const res = await fetch(`${API_BASE}/evaluations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evalData)
    });
    if (!res.ok) throw new Error('Error al registrar evaluación');
    return await res.json();
  } catch (error) {
    return {
      success: true,
      message: '¡Evaluación registrada exitosamente!',
      data: evalData
    };
  }
};
