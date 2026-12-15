import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gptModels } from '../data/models';
import { Search, ArrowRight } from 'lucide-react';

export const ModelExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [modality, setModality] = useState('All');

  const filtered = gptModels.filter((m) => {
    const matchesQuery =
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.description.toLowerCase().includes(query.toLowerCase());
    const matchesModality = modality === 'All' || m.modalities.includes(modality);
    return matchesQuery && matchesModality;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <h1 className="text-4xl font-black gradient-text mb-3">GPT Model Explorer</h1>
        <p className="text-slate-400">Filter and inspect every generation of OpenAI&apos;s GPT family.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search models, architectures, breakthroughs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl glass-panel text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', 'Text', 'Vision', 'Audio', 'Code'].map((mod) => (
            <button
              key={mod}
              onClick={() => setModality(mod)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                modality === mod
                  ? 'bg-cyan-500 text-slate-950'
                  : 'glass-panel text-slate-300 hover:text-white'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((model, idx) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-400/40 transition"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${model.gradient} text-white`}>
                  v{model.version}
                </span>
                <span className="text-xs text-slate-400">{model.releaseDate}</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">{model.name}</h2>
              <p className="text-sm text-slate-300 mb-4">{model.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {model.modalities.map((m) => (
                  <span key={m} className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-cyan-300">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <Link
              to={`/models/${model.id}`}
              className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-sm font-semibold text-cyan-400 hover:text-cyan-300"
            >
              <span>Inspect Architecture &amp; Benchmarks</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
