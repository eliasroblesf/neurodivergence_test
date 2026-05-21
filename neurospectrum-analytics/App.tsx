import React, { useState } from 'react';
import { AppState, AssessmentAnswer, AnalysisResult } from './types';
import Assessment from './components/Assessment';
import Results from './components/Results';
import { analyzePatientProfile } from './services/geminiService';
import { Sparkles, Activity, ChevronRight, Layers } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startAssessment = () => {
    setAppState(AppState.ASSESSMENT);
  };

  const handleAssessmentComplete = async (answers: AssessmentAnswer[], notes: string) => {
    setAppState(AppState.ANALYZING);
    try {
      const analysis = await analyzePatientProfile(answers, notes);
      setResult(analysis);
      setAppState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      setError("Error al procesar el perfil. Por favor, verifique su conexión e intente nuevamente.");
      setAppState(AppState.ASSESSMENT);
    }
  };

  const resetApp = () => {
    setResult(null);
    setAppState(AppState.WELCOME);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans flex flex-col">
      {/* SophiraHub Seamless Header */}
      <header className="bg-white sticky top-0 z-50 border-b border-slate-100/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-10">
            {/* SophiraHub Logo Construction */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={resetApp}>
               <div className="w-9 h-9 bg-slate-900 rounded-full flex items-center justify-center text-white">
                  <Layers className="w-5 h-5" />
               </div>
               <div className="flex flex-col justify-center">
                 <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">
                   Sophira<span className="text-indigo-600">Hub</span>
                 </h1>
               </div>
            </div>
            
            {/* Divider */}
            <div className="hidden md:block h-6 w-px bg-slate-200"></div>

            {/* Tool Name */}
            <div className="hidden md:flex items-center gap-2 text-slate-500 font-medium text-sm">
              <Activity className="w-4 h-4 text-slate-400" />
              <span>NeuroSpectrum Tool</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {appState !== AppState.WELCOME && (
               <button onClick={resetApp} className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors">
                 Salir
               </button>
             )}
             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
               DR
             </div>
          </div>
        </div>
      </header>

      {/* Main Content Area - Seamless Integration Wrapper */}
      <main className="flex-grow w-full max-w-5xl mx-auto px-6 py-12">
        
        {appState === AppState.WELCOME && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-3xl mx-auto animate-fade-in py-10">
             
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 text-sm font-semibold mb-8">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                <span>Diagnóstico Asistido por IA v2.0</span>
             </div>

             <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
               Análisis Clínico del <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                 Espectro Neurodivergente
               </span>
             </h1>
             
             <p className="text-xl text-slate-500 mb-10 max-w-2xl leading-relaxed font-normal">
               Herramienta exclusiva de <strong>SophiraHub</strong> para profesionales. 
               Identifique fortalezas y perfiles cognitivos en TDAH, Autismo, AuDHD y PAS con precisión.
             </p>
             
             <button 
               onClick={startAssessment}
               className="sophira-btn px-8 py-4 rounded-full text-lg font-bold flex items-center gap-3 shadow-xl"
             >
               Iniciar Evaluación
               <ChevronRight className="w-5 h-5" />
             </button>

             {/* Trust Indicators */}
             <div className="mt-16 pt-8 border-t border-slate-100 w-full flex justify-center gap-8 md:gap-16 text-slate-400 grayscale opacity-70">
                <span className="font-semibold text-sm uppercase tracking-widest flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Análisis Multiaxial
                </span>
                <span className="font-semibold text-sm uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Enfoque Positivo
                </span>
                <span className="font-semibold text-sm uppercase tracking-widest flex items-center gap-2">
                  <Layers className="w-4 h-4" /> Reporte PDF
                </span>
             </div>
          </div>
        )}

        {appState === AppState.ASSESSMENT && (
          <Assessment onComplete={handleAssessmentComplete} />
        )}

        {appState === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
             <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-indigo-600 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                   <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
                </div>
             </div>
             <h2 className="text-2xl font-bold text-slate-900 mb-3">Generando Perfil Sophira</h2>
             <p className="text-slate-500 max-w-md">
               Nuestra IA está sintetizando los patrones clínicos para crear el reporte integral...
             </p>
          </div>
        )}

        {appState === AppState.RESULTS && result && (
          <Results result={result} onReset={resetApp} />
        )}

        {error && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50">
             <span className="font-bold">Sistema:</span> {error}
             <button onClick={() => setError(null)} className="ml-4 text-sm font-semibold text-red-600 hover:text-red-900">Cerrar</button>
          </div>
        )}

      </main>
      
      <footer className="py-6 text-center text-slate-400 text-xs border-t border-slate-50 mt-auto">
        &copy; {new Date().getFullYear()} SophiraHub. Todos los derechos reservados.
      </footer>
    </div>
  );
};

export default App;