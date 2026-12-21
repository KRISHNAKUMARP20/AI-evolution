import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, ArrowLeft } from 'lucide-react';

const claudeGenerations = [
  {
    name: 'Claude 1',
    models: ['Claude 1.0', 'Claude 1.1', 'Claude 1.2', 'Claude 1.3'],
  },
  {
    name: 'Claude 2',
    models: ['Claude 2', 'Claude 2.1'],
  },
  {
    name: 'Claude 3',
    models: ['Claude 3 Haiku', 'Claude 3 Sonnet', 'Claude 3 Opus'],
  },
  {
    name: 'Claude 3.5',
    models: ['Claude 3.5 Sonnet', 'Claude 3.5 Haiku'],
  },
  {
    name: 'Claude 3.7',
    models: ['Claude 3.7 Sonnet'],
  },
  {
    name: 'Claude 4',
    models: ['Claude Opus 4', 'Claude Sonnet 4', 'Claude Opus 4.1'],
  },
  {
    name: 'Claude 4.5',
    models: ['Claude Sonnet 4.5', 'Claude Haiku 4.5', 'Claude Opus 4.5'],
  },
  {
    name: 'Claude 4.6',
    models: ['Claude Opus 4.6', 'Claude Sonnet 4.6'],
  },
];

export const ClaudeEvolution: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to="/top-ai"
        className="inline-flex items-center gap-2 text-amber-300 hover:underline mb-8 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4">
          <Brain className="w-3.5 h-3.5" />
          ANTHROPIC • CLAUDE AI
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3">
          Claude AI <span className="text-amber-300">Model Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Complete model lineage from Claude 1 to Claude 4.6.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {claudeGenerations.map((gen, idx) => (
          <motion.div
            key={gen.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="glass-panel rounded-3xl p-6 border border-amber-400/20 hover:border-amber-400/50 transition"
          >
            <h2 className="text-xl font-extrabold text-amber-300 mb-4">{gen.name}</h2>
            <div className="flex flex-wrap gap-2">
              {gen.models.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1.5 rounded-xl bg-cosmos-800/70 border border-white/10 text-xs sm:text-sm font-semibold text-slate-200"
                >
                  {m}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
