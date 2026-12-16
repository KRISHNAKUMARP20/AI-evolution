import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-cosmos-950/90 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="font-bold gradient-text">AI EVOLUTION</span>
          <span className="text-slate-500 text-sm">— Interactive Artificial Intelligence Platform</span>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-slate-400">
          <Link to="/timeline" className="hover:text-cyan-300 transition">Timeline</Link>
          <Link to="/models" className="hover:text-cyan-300 transition">Models</Link>
          <Link to="/architecture" className="hover:text-cyan-300 transition">Architecture</Link>
          <Link to="/comparison" className="hover:text-cyan-300 transition">Compare</Link>
          <Link to="/glossary" className="hover:text-cyan-300 transition">Glossary</Link>
          <Link to="/quiz" className="hover:text-cyan-300 transition">Quiz</Link>
        </div>
      </div>
    </footer>
  );
};
