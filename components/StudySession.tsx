
import React from 'react';
import { StudyPlan } from '../types';
import VerbCard from './VerbCard';

interface StudySessionProps {
  plan: StudyPlan;
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onRestart: () => void;
}

const StudySession: React.FC<StudySessionProps> = ({ plan, currentIndex, onPrev, onNext, onRestart }) => {
  const sentence = plan.sentences[currentIndex];
  const progress = ((currentIndex + 1) / plan.sentences.length) * 100;

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <button 
            onClick={onRestart}
            className="text-slate-500 hover:text-indigo-600 font-medium flex items-center gap-1 text-sm mb-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
            Voltar para Início
          </button>
          <div className="flex items-center gap-3">
             <h2 className="text-2xl font-bold text-slate-800">{plan.theme}</h2>
             <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
               plan.complexity === 'Iniciante' ? 'bg-green-100 text-green-700' :
               plan.complexity === 'Intermediário' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
             }`}>
               {plan.complexity}
             </span>
          </div>
        </div>
        
        <div className="w-full md:w-64">
           <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
             <span>Progresso</span>
             <span>{currentIndex + 1} de {plan.sentences.length}</span>
           </div>
           <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
             <div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: `${progress}%` }} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
             <div className="mb-8">
               <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 block">Frase Original</span>
               <p className="text-3xl md:text-4xl font-semibold leading-tight text-slate-900 serif">
                 {sentence.original}
               </p>
             </div>

             <div className="mb-8">
               <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 block">Tradução Natural</span>
               <p className="text-xl text-slate-600 italic leading-relaxed">
                 "{sentence.translation}"
               </p>
             </div>

             <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
               <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                 Entendendo a Construção (Gramática)
               </h3>
               <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                 {sentence.grammarExplanation}
               </p>
             </div>
          </div>

          <div className="flex justify-between items-center gap-4 sticky bottom-8 bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-slate-100 shadow-xl">
            <button 
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="flex-1 py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-30 border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              Anterior
            </button>
            <button 
              onClick={onNext}
              disabled={currentIndex === plan.sentences.length - 1}
              className="flex-1 py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-30 bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
            >
              Próxima Frase
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>

        {/* Verbs Side Bar */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-4">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16.5 9.4 4.5 4.5-4.5 4.5"/><path d="M3 5v14"/><path d="M21 14H7.5"/></svg>
               </div>
               <h3 className="font-bold text-slate-800">Verbos da Frase</h3>
            </div>
            {sentence.verbs.map((verb, idx) => (
              <VerbCard key={idx} verb={verb} />
            ))}
            {sentence.verbs.length === 0 && (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                <p className="text-slate-400 text-sm italic">Nenhum verbo principal destacado nesta frase.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudySession;
