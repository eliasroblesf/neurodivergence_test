import { AssessmentQuestion, NeuroType } from './types';

export const NEURO_TRANSLATIONS: Record<NeuroType, string> = {
  Neurotypical: 'Neurotípico (Control)',
  ADHD: 'TDAH',
  Autism: 'Autismo',
  AuDHD: 'AuDHD',
  HSP: 'PAS (Sensibilidad)'
};

// Preguntas extraídas textualmente del documento proporcionado.
// Bloque 1 (1-10): Neurotípico
// Bloque 2 (11-20): TDAH
// Bloque 3 (21-30): Autismo
// Bloque 4 (31-40): AuDHD
// Bloque 5 (41-50): PAS

export const QUESTIONS: AssessmentQuestion[] = [
  // --- 1. Neurotípico / Control (Referencia) ---
  { id: 1, text: "¿Te resulta sencillo filtrar el ruido de fondo (conversaciones ajenas, tráfico) para concentrarte en tu trabajo o estudio?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 2, text: "¿Puedes adaptarte con facilidad a cambios repentinos en tu agenda sin sentir malestar físico o ansiedad intensa?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 3, text: "¿Sueles entender intuitivamente cuándo es tu turno de hablar en una conversación grupal sin tener que calcularlo mentalmente?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 4, text: "¿Eres capaz de iniciar y terminar tareas cotidianas (como limpiar o responder correos) sin necesidad de una fecha límite urgente?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 5, text: "¿Te sientes cómodo manteniendo el contacto visual durante una conversación sin que esto te distraiga de lo que se dice?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 6, text: "¿Entiendes las frases con doble sentido, sarcasmo o ironía de manera inmediata sin necesidad de que te las expliquen?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 7, text: "¿Puedes relajarte y \"no hacer nada\" durante un rato sin sentir inquietud, culpa o la necesidad imperiosa de buscar estímulos?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 8, text: "¿Tu nivel de energía es relativamente estable a lo largo del día, sin picos extremos de actividad o agotamiento súbito?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 9, text: "¿Te resulta fácil recordar instrucciones verbales de varios pasos sin tener que anotarlas inmediatamente?", categoryHint: ['Neurotypical'], type: 'scale' },
  { id: 10, text: "¿Disfrutas de eventos sociales concurridos y sientes que mantienes tu energía, en lugar de sentir agotamiento sensorial?", categoryHint: ['Neurotypical'], type: 'scale' },

  // --- 2. TDAH ---
  { id: 11, text: "¿Con qué frecuencia te encuentras cometiendo errores por descuido en tareas aburridas o repetitivas, a pesar de intentar prestar atención?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 12, text: "¿Sientes una inquietud interna o sensación de \"motor en marcha\" que te dificulta permanecer sentado o quieto en situaciones donde se espera que lo hagas?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 13, text: "¿Sueles interrumpir a los demás o terminar sus frases porque te cuesta esperar a que terminen de hablar?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 14, text: "¿Tiendes a posponer crónicamente las tareas que requieren esfuerzo mental sostenido hasta que la presión del tiempo es crítica?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 15, text: "¿Pierdes u olvidas con frecuencia objetos de uso diario (llaves, cartera, móvil) a pesar de intentar ser organizado?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 16, text: "¿Te resulta extremadamente difícil priorizar tareas, sintiendo que \"todo es igual de urgente\" o \"todo puede esperar\"?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 17, text: "¿Experimentas periodos de concentración intensa en temas de tu interés, perdiendo la noción del tiempo y olvidando necesidades básicas?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 18, text: "¿Te distraes fácilmente con estímulos externos (ruidos, movimiento) o internos (pensamientos propios) cuando intentas conversar o trabajar?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 19, text: "¿Sientes que tu mente va mucho más rápido de lo que puedes hablar o escribir?", categoryHint: ['ADHD'], type: 'scale' },
  { id: 20, text: "¿Sueles dejar proyectos a medias porque una vez que pasas la fase de novedad pierdes el interés o motivación?", categoryHint: ['ADHD'], type: 'scale' },

  // --- 3. Autismo / TEA ---
  { id: 21, text: "¿Sientes que tienes que \"actuar\" o seguir un guion aprendido para encajar socialmente?", categoryHint: ['Autism'], type: 'scale' },
  { id: 22, text: "¿Te genera una ansiedad intensa o bloqueo si tu rutina diaria se ve alterada inesperadamente?", categoryHint: ['Autism'], type: 'scale' },
  { id: 23, text: "¿Tienes intereses específicos muy profundos sobre los que podrías investigar o hablar durante horas, y que prefieres a otros temas más generales?", categoryHint: ['Autism'], type: 'scale' },
  { id: 24, text: "¿Encuentras ciertas texturas de ropa, sonidos o luces tan molestos que te causan malestar físico o la necesidad de escapar?", categoryHint: ['Autism'], type: 'scale' },
  { id: 25, text: "¿Te resulta confuso interpretar el lenguaje corporal o las expresiones faciales de los demás si no son muy evidentes?", categoryHint: ['Autism'], type: 'scale' },
  { id: 26, text: "¿Prefieres la comunicación directa y literal, y a menudo te dicen que eres \"demasiado honesto\" o \"rudo\" sin intención de serlo?", categoryHint: ['Autism'], type: 'scale' },
  { id: 27, text: "¿Realizas movimientos repetitivos (como mover las manos, balancearte o jugar con objetos) para calmarte o concentrarte?", categoryHint: ['Autism'], type: 'scale' },
  { id: 28, text: "¿Te agota excesivamente la interacción social (incluso si la disfrutas) y necesitas un tiempo considerable de aislamiento para recuperarte?", categoryHint: ['Autism'], type: 'scale' },
  { id: 29, text: "¿Tienes dificultades para entender las jerarquías sociales o las reglas no escritas de cortesía?", categoryHint: ['Autism'], type: 'scale' },
  { id: 30, text: "¿Prefieres la comida con texturas o sabores muy específicos y tiendes a comer lo mismo repetidamente?", categoryHint: ['Autism'], type: 'scale' },

  // --- 4. AuDHD (Comorbilidad Autismo + TDAH) ---
  { id: 31, text: "¿Sientes una lucha interna constante entre necesitar orden y estructura, pero ser incapaz de mantener ese orden?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 32, text: "¿Te aburres rápidamente de las rutinas pero te sientes ansioso y perdido sin ellas?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 33, text: "¿Tienes intereses intensos pero saltas de uno a otro con frecuencia sin llegar a dominarlos por completo?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 34, text: "¿Eres impulsivo socialmente al hablar pero luego analizas obsesivamente la interacción por miedo a haber cometido un error?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 35, text: "¿Tu entorno físico suele estar desordenado, pero ese desorden te causa una angustia visual severa?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 36, text: "¿Buscas estimulación nueva y emocionante, pero cuando estás en la situación te sientes abrumado sensorialmente y quieres irte?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 37, text: "¿Haces planes sociales con entusiasmo por la novedad, pero cuando llega el día sientes un fuerte rechazo a salir de tu zona de confort?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 38, text: "¿Puedes concentrarte profundamente, pero solo si el entorno cumple condiciones sensoriales muy específicas y estrictas?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 39, text: "¿Olvidas tareas importantes cotidianas, pero recuerdas datos o detalles extremadamente específicos de hace mucho tiempo?", categoryHint: ['AuDHD'], type: 'scale' },
  { id: 40, text: "¿Sientes que tu mente es caótica y ruidosa, pero externamente te muestras rígido o inflexible para intentar controlar ese caos?", categoryHint: ['AuDHD'], type: 'scale' },

  // --- 5. PAS (Persona Altamente Sensible) ---
  { id: 41, text: "¿Te sientes profundamente conmovido por las artes, la música o la belleza de la naturaleza de una manera que parece más intensa que en los demás?", categoryHint: ['HSP'], type: 'scale' },
  { id: 42, text: "¿Absorbes fácilmente los estados de ánimo de otras personas, sintiéndote triste o estresado simplemente por estar cerca de alguien que lo está?", categoryHint: ['HSP'], type: 'scale' },
  { id: 43, text: "¿Sueles necesitar retirarte a un lugar silencioso durante el día para aliviar la sobrecarga de estímulos, aunque no tengas ansiedad social?", categoryHint: ['HSP'], type: 'scale' },
  { id: 44, text: "¿Tienes una vida interior rica y compleja, y tiendes a reflexionar profundamente sobre cada experiencia?", categoryHint: ['HSP'], type: 'scale' },
  { id: 45, text: "¿Te asustas con facilidad ante ruidos fuertes repentinos?", categoryHint: ['HSP'], type: 'scale' },
  { id: 46, text: "¿Te afecta mucho el hambre o el frío, hasta el punto de no poder concentrarte en nada más o cambiar tu humor drásticamente?", categoryHint: ['HSP'], type: 'scale' },
  { id: 47, text: "¿Sientes una fuerte aversión a ver imágenes violentas en películas o noticias porque se quedan grabadas en tu mente con dolor?", categoryHint: ['HSP'], type: 'scale' },
  { id: 48, text: "¿Eres muy consciente de las sutilezas en tu entorno, como pequeños cambios en la decoración o en el tono de voz de alguien?", categoryHint: ['HSP'], type: 'scale' },
  { id: 49, text: "¿Tomas decisiones lentamente porque necesitas evaluar todas las posibles consecuencias y detalles antes de actuar?", categoryHint: ['HSP'], type: 'scale' },
  { id: 50, text: "¿Te esfuerzas mucho por no cometer errores ni olvidar cosas para evitar la crítica, la cual te afecta profundamente?", categoryHint: ['HSP'], type: 'scale' }
];

export const NEURO_COLORS: Record<NeuroType, string> = {
  ADHD: '#ef4444',     // Rojo
  Autism: '#eab308',   // Dorado
  AuDHD: '#a855f7',    // Púrpura
  HSP: '#22c55e',      // Verde
  Neurotypical: '#3b82f6', // Azul
};

export const MODEL_NAME = "gemini-3-flash-preview";