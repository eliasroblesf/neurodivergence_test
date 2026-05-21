import React from 'react';
import { AnalysisResult, NeuroType } from '../types';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { RefreshCw, Sparkles, TrendingUp, Printer, FileText } from 'lucide-react';
import { NEURO_TRANSLATIONS } from '../constants';

interface ResultsProps {
  result: AnalysisResult;
  onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ result, onReset }) => {
  const radarData = result.composition.map(c => ({
    subject: NEURO_TRANSLATIONS[c.name as NeuroType] || c.name,
    A: c.value,
    fullMark: 100,
  }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto pb-20 print:pb-0 animate-fade-in">
      
      {/* Action Bar */}
      <div className="flex justify-between items-center mb-10 no-print border-b border-slate-100 pb-6">
        <div>
           <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1 block">Reporte Clínico</span>
           <h2 className="text-3xl font-extrabold text-slate-900">Perfil del Paciente</h2>
        </div>
        <div className="flex gap-3">
          <button onClick={onReset} className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-full text-slate-600 font-semibold hover:bg-slate-50 transition-all text-sm">
            <RefreshCw className="w-4 h-4" /> Nuevo
          </button>
          <button onClick={handlePrint} className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all shadow-lg text-sm">
            <Printer className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>

      {/* Print Header */}
      <div className="hidden print:block mb-8 border-b-2 border-slate-900 pb-4">
        <div className="flex justify-between items-end">
          <h1 className="text-4xl font-extrabold text-slate-900">SophiraHub</h1>
          <span className="text-slate-500 text-sm">NeuroSpectrum Analytics</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Composition Bars */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 print:shadow-none print:border-slate-300">
          <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
            <FileText className="w-5 h-5 text-slate-400" />
            Composición Diagnóstica
          </h3>
          <div className="space-y-8">
            {result.composition.map((item) => (
              <div key={item.name} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-slate-700 tracking-wide">
                    {NEURO_TRANSLATIONS[item.name as NeuroType] || item.name}
                  </span>
                  <span className="text-sm font-bold px-2 py-0.5 rounded bg-slate-50 text-slate-900 border border-slate-100">
                    {item.value}%
                  </span>
                </div>
                
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out print:print-color-adjust-exact"
                    style={{ 
                      width: `${item.value}%`, 
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-50">
             <p className="text-sm text-slate-500 leading-relaxed italic">
               "{result.summary}"
             </p>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="lg:col-span-5 bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center justify-center print:bg-white print:border-slate-300">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Topología Cognitiva</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                <PolarGrid stroke="#cbd5e1" strokeDasharray="3 3" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 700 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Paciente"
                  dataKey="A"
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                  fill="#6366f1"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 print:break-inside-avoid">
        {/* Superpowers */}
        <div className="bg-white p-8 rounded-3xl border border-indigo-100 shadow-lg shadow-indigo-100/50 print:shadow-none print:border-slate-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Fortalezas Identificadas</h3>
          </div>
          <div className="space-y-5">
            {result.superpowers.map((p, idx) => (
              <div key={idx} className="pb-4 border-b border-indigo-50 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-800 text-sm">{p.title}</h4>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Growth */}
        <div className="bg-white p-8 rounded-3xl border border-teal-100 shadow-lg shadow-teal-100/50 print:shadow-none print:border-slate-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Potencial de Crecimiento</h3>
          </div>
          <div className="space-y-5">
            {result.growthPotential.map((g, idx) => (
              <div key={idx} className="pb-4 border-b border-teal-50 last:border-0 last:pb-0">
                <h4 className="font-bold text-slate-800 text-sm mb-1">{g.strategy}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{g.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Observations */}
      <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200 print:bg-white print:border-slate-300 print:break-inside-avoid">
        <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">Análisis Clínico Detallado</h3>
        <div className="prose prose-slate max-w-none">
           <div className="whitespace-pre-line text-slate-600 leading-relaxed text-sm font-medium">
             {result.clinicalObservations}
           </div>
        </div>
      </div>
      
    </div>
  );
};

export default Results;