import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { gptModels } from '../data/models';
import { ArrowLeft } from 'lucide-react';

export const ModelDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const model = gptModels.find((m) => m.id === id) || gptModels[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <Link to="/models" className="inline-flex items-center gap-2 text-cyan-400 hover:underline mb-8 text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Model Explorer
      </Link>

      <div className="glass-panel rounded-3xl p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${model.gradient} text-white`}>
              {model.releaseDate}
            </span>
            <h1 className="text-4xl font-black text-white mt-3">{model.name}</h1>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400">Parameters</div>
            <div className="text-2xl font-bold text-cyan-300 font-mono">{model.parameters}</div>
          </div>
        </div>

        <p className="text-slate-300 text-lg mb-8">{model.description}</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-cosmos-800/70 border border-white/5">
            <div className="text-xs text-slate-400 mb-1">Architecture</div>
            <div className="font-semibold text-white">{model.architecture}</div>
          </div>
          <div className="p-4 rounded-xl bg-cosmos-800/70 border border-white/5">
            <div className="text-xs text-slate-400 mb-1">Context Window</div>
            <div className="font-semibold text-white">{model.contextWindow}</div>
          </div>
          <div className="p-4 rounded-xl bg-cosmos-800/70 border border-white/5">
            <div className="text-xs text-slate-400 mb-1">Training Data</div>
            <div className="font-semibold text-white">{model.trainingData}</div>
          </div>
          <div className="p-4 rounded-xl bg-cosmos-800/70 border border-white/5">
            <div className="text-xs text-slate-400 mb-1">Key Breakthrough</div>
            <div className="font-semibold text-emerald-300">{model.keyBreakthrough}</div>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-4">Benchmarks</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(model.benchmarks).map(([key, val]) => (
            <div key={key} className="p-4 rounded-xl bg-cosmos-950/80 border border-white/10 text-center">
              <div className="text-xs uppercase text-slate-400 mb-1">{key}</div>
              <div className="text-2xl font-black text-cyan-400">{val}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
