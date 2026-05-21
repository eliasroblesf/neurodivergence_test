import React, { useState, useEffect } from 'react';
import { QUESTIONS } from '../constants';
import { AssessmentAnswer, AssessmentQuestion } from '../types';
import { ArrowRight, ArrowLeft, CheckCircle2, ListFilter } from 'lucide-react';

interface AssessmentProps {
  onComplete: (answers: AssessmentAnswer[], notes: string) => void;
}

const ITEMS_PER_PAGE = 10;

const Assessment: React.FC<AssessmentProps> = ({ onComplete }) => {
  const [shuffledQuestions, setShuffledQuestions] = useState<AssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [notes, setNotes] = useState('');
  const [step, setStep] = useState<'intro' | 'questions' | 'notes'>('intro');
  const [page, setPage] = useState(0);

  // Mezclar preguntas al montar el componente para evitar sesgo por bloques
  useEffect(() => {
    const shuffled = [...QUESTIONS].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page, step]);

  const handleRate = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // Usar shuffledQuestions en lugar de QUESTIONS para la lógica de paginación
  const totalPages = Math.ceil(shuffledQuestions.length / ITEMS_PER_PAGE);
  const currentQuestions = shuffledQuestions.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);
  const isPageComplete = currentQuestions.every(q => answers[q.id] !== undefined);

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      setPage(prev => prev + 1);
    } else {
      setStep('notes');
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      setPage(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Mapeamos las respuestas usando el ID original para que la lógica de análisis funcione
    const formattedAnswers: AssessmentAnswer[] = shuffledQuestions.map(q => ({
      questionId: q.id,
      questionText: q.text,
      value: answers[q.id] || 3
    }));
    onComplete(formattedAnswers, notes);
  };

  if (step === 'intro') {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50 mt-6 text-center">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <ListFilter className="w-8 h-8 text-slate-800" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Instrucciones del Protocolo</h2>
        <div className="text-slate-600 mb-10 space-y-4 text-lg leading-relaxed max-w-2xl mx-auto font-medium">
          <p>
            Este cuestionario contiene <strong>{QUESTIONS.length} preguntas</strong> diseñadas para identificar patrones cognitivos y sensoriales.
          </p>
          <p className="text-slate-500 text-base font-normal">
            Las preguntas se presentarán en orden aleatorio para garantizar la objetividad. Responda con honestidad basándose en su frecuencia habitual.
          </p>
        </div>
        <button 
          onClick={() => setStep('questions')}
          className="sophira-btn py-4 px-10 rounded-full font-bold text-lg flex items-center justify-center mx-auto gap-3"
        >
          Comenzar Cuestionario <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  if (step === 'questions') {
    return (
      <div className="max-w-3xl mx-auto pb-28">
        <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-sm py-4 border-b border-slate-100 mb-8 transition-all">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-slate-900 uppercase tracking-wider">Progreso</span>
            <span className="text-sm font-bold text-indigo-600">
              {Math.round((Object.keys(answers).length / QUESTIONS.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-500 ease-out rounded-full"
              style={{ width: `${(Object.keys(answers).length / QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-8">
          {currentQuestions.map((q) => (
            <div key={q.id} className="group bg-white p-0 md:p-4 rounded-2xl transition-all">
              <h3 className="text-xl font-semibold text-slate-900 mb-6 leading-relaxed">
                {/* Ocultamos el ID visual para no revelar el bloque, o lo dejamos solo como referencia interna si se desea. 
                    Aquí lo quitamos del UI para mejorar la aleatoriedad percibida. */}
                {q.text}
              </h3>
              
              <div className="bg-slate-50/50 p-2 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center w-full px-2 mb-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nunca</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Siempre</span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      onClick={() => handleRate(q.id, val)}
                      className={`
                        flex-1 h-14 rounded-xl font-bold text-lg transition-all duration-200 border-2
                        ${answers[q.id] === val 
                          ? 'bg-slate-900 border-slate-900 text-white shadow-lg transform -translate-y-1' 
                          : 'bg-white border-transparent text-slate-400 hover:border-slate-200 hover:text-slate-600'}
                      `}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 p-4 z-50">
          <div className="max-w-3xl mx-auto flex justify-between items-center gap-4">
             <button
               onClick={handlePrevPage}
               disabled={page === 0}
               className={`
                 h-12 w-12 rounded-full flex items-center justify-center transition-all
                 ${page === 0 ? 'text-slate-200 cursor-default' : 'text-slate-600 hover:bg-slate-100 border border-slate-200'}
               `}
             >
               <ArrowLeft className="w-5 h-5" />
             </button>

             <button
               disabled={!isPageComplete}
               onClick={handleNextPage}
               className={`
                 flex-1 h-12 rounded-full font-bold flex items-center justify-center gap-2 transition-all shadow-md
                 ${isPageComplete 
                   ? 'sophira-btn' 
                   : 'bg-slate-100 text-slate-400 cursor-not-allowed'}
               `}
             >
               {page === totalPages - 1 ? 'Finalizar' : 'Siguiente'} 
               <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-8 md:p-12 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 mt-8 text-center">
      <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-8 h-8" />
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Evaluación Completa</h2>
      <p className="text-slate-500 mb-8">Los datos han sido registrados correctamente.</p>
      
      <div className="mb-10 text-left">
        <label className="block text-sm font-bold text-slate-900 mb-2">
          Notas Clínicas (Opcional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none text-slate-700 transition-all font-medium"
          placeholder="Escriba aquí observaciones adicionales relevantes para el diagnóstico..."
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => setStep('questions')}
          className="px-6 py-4 rounded-full font-semibold text-slate-600 hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
        >
          Revisar Respuestas
        </button>
        <button 
          onClick={handleSubmit}
          className="flex-1 sophira-btn py-4 px-8 rounded-full font-bold text-lg shadow-xl"
        >
          Generar Análisis Sophira
        </button>
      </div>
    </div>
  );
};

export default Assessment;