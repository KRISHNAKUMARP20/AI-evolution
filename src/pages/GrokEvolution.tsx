import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowLeft } from 'lucide-react';

const grokGenerations = [
  {
    name: 'Grok 0 & Grok 1',
    models: ['Grok-0', 'Grok-1', 'Grok-1 Open Source', 'Grok-1.5', 'Grok-1.5V'],
  },
  {
    name: 'Grok 2 & Aurora',
    models: ['Grok-2', 'Grok-2 mini', 'Grok-2 Vision', 'Aurora'],
  },
  {
    name: 'Grok 3',
    models: [
      'Grok 3',
      'Grok 3 mini',
      'Grok 3 Fast',
      'Grok 3 Mini Fast',
      'Grok 3 Think',
      'Grok 3 mini Think',
    ],
  },
  {
    name: 'Grok 4',
    models: [
      'Grok 4',
      'Grok 4 Heavy',
      'Grok 4 Fast',
      'Grok 4 Fast Reasoning',
      'Grok 4 Fast Non-Reasoning',
      'Grok Code Fast 1',
    ],
  },
  {
    name: 'Grok 4.1 – 4.3 & Build',
    models: [
      'Grok 4.1',
      'Grok 4.1 Fast',
      'Grok 4.20',
      'Grok 4.20 Reasoning',
      'Grok 4.20 Non-Reasoning',
      'Grok 4.20 Multi-Agent',
      'Grok 4.3',
      'Grok 4.3 Reasoning',
      'Grok Build 0.1',
    ],
  },
  {
    name: 'Grok 4.5 – 4.7',
    models: [
      'Grok 4.5',
      'Grok 4.5 Fast',
      'Grok 4.6',
      'Grok 4.6 Fast',
      'Grok 4.7',
      'Grok 4.7 Fast',
    ],
  },
  {
    name: 'Grok Imagine (Image & Video)',
    models: [
      'Grok Imagine Image',
      'Grok Imagine Image Pro',
      'Grok Imagine Image Quality',
      'Grok Imagine Image 2.0',
      'Grok Imagine Video',
      'Grok Imagine Video 1.5',
      'Grok Imagine Video 1.5 Lite',
    ],
  },
  {
    name: 'Grok Voice',
    models: [
      'Grok Voice',
      'Grok Voice 2.0',
      'Grok Voice 3.0',
      'Grok Voice Transcribe',
      'Grok Voice Transcribe 2.0',
      'Grok Voice Agent',
    ],
  },
];

export const GrokEvolution: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        to="/top-ai"
        className="inline-flex items-center gap-2 text-cyan-300 hover:underline mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-slate-200 text-xs font-semibold mb-4">
          <Zap className="w-3.5 h-3.5 text-cyan-300" />
          xAI • GROK AI
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Grok AI <span className="gradient-text">Model Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Complete model structure from Grok-0 to Grok 4.7, Grok Imagine, and Grok Voice.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {grokGenerations.map((gen, idx) => (
          <motion.div
            key={gen.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/10 hover:border-cyan-400/40 transition"
          >
            <h2 className="text-lg sm:text-xl font-extrabold text-cyan-300 mb-4">{gen.name}</h2>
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
