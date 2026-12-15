import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Cpu, Brain } from 'lucide-react';
import { NeuralNetwork3D } from '../architecture/NeuralNetwork3D';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/30 via-cosmos-950 to-cosmos-950 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>2018 → 2026 • FROM GPT-1 TO GPT-5</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-6">
            The Complete{' '}
            <span className="gradient-text">Evolution of ChatGPT</span>
          </h1>

          <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
            Explore how 117 million parameters evolved into omni-modal, reasoning-capable
            intelligence. Experience interactive 3D neural networks, GSAP-powered timelines,
            and live model benchmarks.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              to="/timeline"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:scale-[1.02] transition"
            >
              Launch Evolution Timeline
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/architecture"
              className="px-6 py-3.5 rounded-xl glass-panel text-slate-200 font-semibold hover:border-cyan-400/40 transition"
            >
              Explore 3D Transformer
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md">
            {[
              { icon: Cpu, label: 'Scale Leap', value: '25,000x+' },
              { icon: Zap, label: 'Voice Latency', value: '232 ms' },
              { icon: Brain, label: 'Context Window', value: '1M+ Tokens' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass-panel rounded-xl p-3.5">
                  <Icon className="w-4 h-4 text-cyan-400 mb-1.5" />
                  <div className="text-lg font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative h-[420px] lg:h-[500px] glass-panel rounded-3xl overflow-hidden"
        >
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-cosmos-950/80 border border-white/10 text-xs text-cyan-300 font-mono">
            Interactive 3D Neural Network (Drag / Hover)
          </div>
          <NeuralNetwork3D />
        </motion.div>
      </div>
    </section>
  );
};
