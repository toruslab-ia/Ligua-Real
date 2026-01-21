
import React from 'react';
import { VerbInfo } from '../types';

interface VerbCardProps {
  verb: VerbInfo;
}

const VerbCard: React.FC<VerbCardProps> = ({ verb }) => {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h4 className="text-lg font-bold text-indigo-700 underline decoration-indigo-200 underline-offset-4">
          to {verb.infinitive}
        </h4>
        <span className="text-xs font-semibold px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
          {verb.tenseUsed}
        </span>
      </div>
      <p className="text-slate-700 font-medium mb-2">Significa: <span className="text-slate-900">{verb.meaning}</span></p>
      
      <div className="bg-indigo-50/50 p-3 rounded-lg mb-4">
        <p className="text-xs text-indigo-800 leading-relaxed italic">
          <span className="font-bold not-italic">Por que este tempo?</span> {verb.reason}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Exemplos extras</p>
        {verb.examples.map((ex, i) => (
          <div key={i} className="flex gap-2 items-start">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-300 mt-1.5 shrink-0" />
            <p className="text-sm text-slate-600 leading-relaxed">{ex}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VerbCard;
