import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { gptModels } from '../../data/models';

export const ModelComparisonChart: React.FC = () => {
  const data = gptModels.map((m) => ({
    name: m.name.replace(' (ChatGPT)', ''),
    MMLU: m.benchmarks.mmlu,
    HumanEval: m.benchmarks.humanEval,
    GSM8K: m.benchmarks.gsm8k,
    Reasoning: m.benchmarks.reasoning,
  }));

  return (
    <div className="glass-panel rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-1">Benchmark Evolution (GPT-1 → GPT-5)</h3>
      <p className="text-sm text-slate-400 mb-6">
        Performance progression across MMLU, HumanEval (Coding), GSM8K (Math), and Reasoning
      </p>
      <div className="h-[380px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0b1026',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
              }}
            />
            <Legend />
            <Bar dataKey="MMLU" fill="#22d3ee" radius={[4, 4, 0, 0]} />
            <Bar dataKey="HumanEval" fill="#a855f7" radius={[4, 4, 0, 0]} />
            <Bar dataKey="GSM8K" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Reasoning" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
