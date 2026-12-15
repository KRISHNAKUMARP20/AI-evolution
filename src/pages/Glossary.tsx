import React from 'react';
import { glossaryTerms } from '../data/glossary';

export const Glossary: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-4xl font-black gradient-text mb-3">AI &amp; GPT Glossary</h1>
      <p className="text-slate-400 mb-10">Key terminology behind modern large language models.</p>
      <div className="grid md:grid-cols-2 gap-5">
        {glossaryTerms.map((item) => (
          <div key={item.term} className="glass-panel rounded-2xl p-6">
            <div className="text-xs font-mono text-cyan-400 mb-1">{item.category}</div>
            <h3 className="text-lg font-bold text-white mb-2">{item.term}</h3>
            <p className="text-sm text-slate-300">{item.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
