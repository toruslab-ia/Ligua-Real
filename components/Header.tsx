
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8 flex justify-between items-center bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">Lingua<span className="text-indigo-600">Real</span></h1>
      </div>
      <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
        <a href="#" className="hover:text-indigo-600 transition-colors">Histórico</a>
        <a href="#" className="hover:text-indigo-600 transition-colors">Perfil</a>
        <a href="#" className="hover:text-indigo-600 transition-colors">Configurações</a>
      </nav>
    </header>
  );
};

export default Header;
