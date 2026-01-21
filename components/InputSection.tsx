
import React, { useState } from 'react';
import { InputType } from '../types';

interface InputSectionProps {
  onProcess: (type: InputType, content: any) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onProcess, isLoading }) => {
  const [activeTab, setActiveTab] = useState<InputType>(InputType.TEXT);
  const [text, setText] = useState('');
  const [ytLink, setYtLink] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: InputType) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        onProcess(type, { data: base64, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: InputType.TEXT, label: 'TEXTO', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8' },
    { id: InputType.PDF, label: 'PDF', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M9 15h3 M9 18h6' },
    { id: InputType.IMAGE, label: 'IMAGEM', icon: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
    { id: InputType.YOUTUBE, label: 'YOUTUBE', icon: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z M9.75 15.02V8.48L15.45 11.75l-5.7 3.27z' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden">
      <div className="flex bg-slate-50/50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center gap-2 py-6 px-2 transition-all duration-200 ${
              activeTab === tab.id 
              ? 'bg-[#EEF2FF] text-[#4F46E5] border-b-[3px] border-[#4F46E5]' 
              : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600 border-b-[3px] border-transparent'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={tab.icon} />
            </svg>
            <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="p-10">
        {activeTab === InputType.TEXT && (
          <div className="space-y-6">
            <textarea
              className="w-full h-56 p-6 rounded-2xl bg-[#333333] border-none focus:ring-0 outline-none transition-all resize-none text-white text-lg font-medium placeholder:text-slate-400"
              placeholder="Cole ou digite o texto em inglês para gerar um guia de estudos."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              onClick={() => onProcess(InputType.TEXT, text)}
              disabled={!text || isLoading}
              className="w-full py-5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 disabled:from-slate-300 disabled:to-slate-300 text-white rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 transition-all flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <div className="w-7 h-7 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Gerar Aula Didática'
              )}
            </button>
          </div>
        )}

        {activeTab === InputType.PDF && (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl py-16 px-6 text-center hover:border-indigo-300 transition-colors cursor-pointer relative">
            <input
              type="file"
              accept=".pdf"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={(e) => handleFileUpload(e, InputType.PDF)}
              disabled={isLoading}
            />
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h3"/><path d="M9 18h6"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-700">Arraste seu PDF aqui</h3>
            <p className="text-slate-400 text-base mt-2">Ou clique para selecionar um arquivo</p>
          </div>
        )}

        {activeTab === InputType.IMAGE && (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl py-16 px-6 text-center hover:border-indigo-300 transition-colors cursor-pointer relative">
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={(e) => handleFileUpload(e, InputType.IMAGE)}
              disabled={isLoading}
            />
            <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="3"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-700">Tirar foto ou Upload de Print</h3>
            <p className="text-slate-400 text-base mt-2">Nossa IA fará o OCR e criará o estudo</p>
          </div>
        )}

        {activeTab === InputType.YOUTUBE && (
          <div className="space-y-6">
            <div className="relative">
              <input
                className="w-full p-5 pl-14 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all text-slate-700 text-lg"
                placeholder="https://youtube.com/watch?v=..."
                value={ytLink}
                onChange={(e) => setYtLink(e.target.value)}
              />
              <svg className="absolute left-5 top-5 text-red-500" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.45 11.75 9.75 8.48 9.75 15.02"/></svg>
            </div>
            <button
              onClick={() => onProcess(InputType.YOUTUBE, ytLink)}
              disabled={!ytLink || isLoading}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-2xl font-bold text-xl shadow-lg shadow-indigo-100 transition-all"
            >
              {isLoading ? 'Extraindo Transcrição...' : 'Transformar Vídeo em Aula'}
            </button>
            <p className="text-sm text-slate-400 text-center italic">Nota: No MVP, processaremos as legendas automáticas do vídeo.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputSection;
