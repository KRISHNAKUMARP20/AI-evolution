import React from 'react';
import { NeuralNetwork3D } from '../components/architecture/NeuralNetwork3D';

export const TransformerArchitecture: React.FC = () => {
  const steps = [
    { title: '1. Tokenization', desc: 'Text is split into sub-word tokens using Byte-Pair Encoding (BPE).' },
    { title: '2. Embeddings & Positional Encoding', desc: 'Tokens map to high-dimensional vectors with sequence order.' },
    { title: '3. Multi-Head Self-Attention', desc: 'Every token attends to relevant context tokens in parallel.' },
    { title: '4. Feed-Forward & LayerNorm', desc: 'Non-linear transformations refine token representations.' },
    { title: '5. Autoregressive Decoding', desc: 'Softmax predicts the next token probability distribution.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-4xl font-black gradient-text mb-4">Transformer Architecture</h1>
      <p className="text-slate-400 mb-10 max-w-2xl">
        Explore the 3D neural network and the 5-stage pipeline that powers every GPT response.
      </p>

      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="h-[440px] glass-panel rounded-3xl overflow-hidden">
          <NeuralNetwork3D />
        </div>
        <div className="space-y-4">
          {steps.map((s) => (
            <div key={s.title} className="glass-panel rounded-2xl p-5 hover:border-cyan-400/40 transition">
              <h3 className="font-bold text-lg text-white mb-1">{s.title}</h3>
              <p className="text-sm text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
