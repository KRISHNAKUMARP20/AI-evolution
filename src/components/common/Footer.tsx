import React from 'react';
import { Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-cosmos-950/90 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="font-bold gradient-text">AI EVOLUTION</span>
          <span className="text-slate-500 text-sm">— Interactive Artificial Intelligence Platform</span>
        </div>
        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} AI EVOLUTION
        </div>
      </div>
    </footer>
  );
};
