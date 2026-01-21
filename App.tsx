
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputSection from './components/InputSection';
import StudySession from './components/StudySession';
import { AppState, InputType, StudyPlan } from './types';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    view: 'landing',
    studyPlan: null,
    currentIndex: 0,
  });

  const [error, setError] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('Analisando conteúdo...');

  const handleProcess = async (type: InputType, content: any) => {
    setState(prev => ({ ...prev, view: 'processing' }));
    setError(null);
    
    // Changing messages for better UX
    const messages = [
      'Extraindo texto...',
      'Identificando tema e nível...',
      'Construindo plano didático...',
      'Explicando gramática...',
      'Quase lá, o professor está revisando...'
    ];
    let msgIndex = 0;
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % messages.length;
      setLoadingMsg(messages[msgIndex]);
    }, 2500);

    try {
      let plan: StudyPlan;
      if (type === InputType.TEXT || type === InputType.YOUTUBE) {
        plan = await geminiService.processContent(content as string);
      } else {
        // IMAGE or PDF (simplified as image for Gemini 2.5 flash logic)
        plan = await geminiService.processContent(content, true);
      }
      
      setState({
        view: 'study',
        studyPlan: plan,
        currentIndex: 0
      });
    } catch (err: any) {
      console.error(err);
      setError("Ops! Não conseguimos processar este conteúdo. Verifique se o texto está em inglês e tente novamente.");
      setState(prev => ({ ...prev, view: 'landing' }));
    } finally {
      clearInterval(interval);
    }
  };

  const nextSentence = useCallback(() => {
    if (state.studyPlan && state.currentIndex < state.studyPlan.sentences.length - 1) {
      setState(prev => ({ ...prev, currentIndex: prev.currentIndex + 1 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [state.currentIndex, state.studyPlan]);

  const prevSentence = useCallback(() => {
    if (state.currentIndex > 0) {
      setState(prev => ({ ...prev, currentIndex: prev.currentIndex - 1 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [state.currentIndex]);

  const restart = () => {
    setState({
      view: 'landing',
      studyPlan: null,
      currentIndex: 0
    });
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 flex flex-col">
        {state.view === 'landing' && (
          <div className="py-12 px-4 md:py-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                Powered by AI & Pedagogical Design
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-6 leading-tight">
                você <span className="text-[#6366F1]">já consome.</span>
              </h2>
              <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-8 font-medium">
                Transforme PDFs, textos, imagens ou vídeos do YouTube em aulas guiadas. 
                Entenda a gramática e os verbos sem sofrimento.
              </p>
              
              {error && (
                <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl mb-8 flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {error}
                </div>
              )}
            </div>

            <InputSection onProcess={handleProcess} isLoading={false} />
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4">
               {[
                 { title: 'Além da Tradução', desc: 'Explicações gramaticais detalhadas de cada frase, como se houvesse um professor ao seu lado.', icon: '🎓' },
                 { title: 'Foco em Verbos', desc: 'Análise profunda dos tempos verbais e por que cada forma foi escolhida pelo autor.', icon: '⚡' },
                 { title: 'Estudo sob Demanda', desc: 'O seu dia a dia é o seu material didático. Do trabalho à diversão.', icon: '📱' }
               ].map((feature, i) => (
                 <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                    <div className="text-5xl mb-6">{feature.icon}</div>
                    <h4 className="font-bold text-slate-800 mb-3 text-lg">{feature.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        )}

        {state.view === 'processing' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
             <div className="relative mb-12">
               <div className="w-32 h-32 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
               <div className="absolute inset-0 flex items-center justify-center text-4xl">📚</div>
             </div>
             <h3 className="text-3xl font-black text-slate-800 mb-2">{loadingMsg}</h3>
             <p className="text-slate-400">Nossa IA está estruturando o melhor caminho para você aprender.</p>
          </div>
        )}

        {state.view === 'study' && state.studyPlan && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <StudySession 
              plan={state.studyPlan} 
              currentIndex={state.currentIndex}
              onNext={nextSentence}
              onPrev={prevSentence}
              onRestart={restart}
            />
          </div>
        )}
      </main>

      <footer className="py-8 text-center text-slate-400 text-xs font-medium border-t border-slate-100 bg-white mt-auto">
        &copy; {new Date().getFullYear()} LinguaReal - Product Architecture & Educational AI.
      </footer>
    </div>
  );
};

export default App;
