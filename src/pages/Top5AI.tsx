import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Bot, Cpu, Search, Zap, Brain } from 'lucide-react';

const top5AIs = [
  {
    name: 'ChatGPT',
    maker: 'OpenAI',
    desc: 'Explore the complete GPT-1 to GPT-6 evolution, 3D architecture & AI documentaries.',
    icon: Sparkles,
    active: true,
    to: '/guide',
    gradient: 'from-cyan-500 to-purple-600',
  },
  {
    name: 'Claude',
    maker: 'Anthropic',
    desc: 'Constitutional AI & long-context reasoning assistant (Claude 1 to Claude 5.6).',
    icon: Brain,
    active: true,
    to: '/claude',
    gradient: 'from-[#D97757] to-[#B85637]',
  },
  {
    name: 'Gemini',
    maker: 'Google DeepMind',
    desc: 'Native multimodal AI from Gemini 1.0 to Gemini 4, Live Duplex & Nano Banana.',
    icon: Cpu,
    active: true,
    to: '/gemini',
    gradient: 'from-[#4285f4] via-[#9b72cb] to-[#d96570]',
  },
  {
    name: 'Perplexity',
    maker: 'Perplexity AI',
    desc: 'Real-time AI answer engine from PPLX Online to Sonar, Embeddings & Hydra 1 Flash.',
    icon: Search,
    active: true,
    to: '/perplexity',
    gradient: 'from-[#2fb5c5] to-[#20808d]',
  },
  {
    name: 'Grok',
    maker: 'xAI',
    desc: 'Real-time conversational AI with live X integration (Grok-0 to Grok 4.7, Imagine & Voice).',
    icon: Zap,
    active: true,
    to: '/grok',
    gradient: 'from-zinc-800 to-black border border-white/20',
  },
];

export const Top5AI: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Ambient Glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.3, 0.18] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-40 right-1/4 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-4"
          >
            <Bot className="w-3.5 h-3.5 animate-pulse" />
            TOP 5 AI PLATFORMS
          </motion.div>
          <h1 className="text-3xl sm:text-5xl font-black text-white mb-3">
            Choose an <span className="gradient-text">AI Evolution</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            Select <strong>ChatGPT</strong>, <strong>Claude</strong>, or <strong>Grok</strong> to explore each AI&apos;s signature theme &amp; complete evolution.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {top5AIs.map((ai, idx) => {
            const Icon = ai.icon;
            if (ai.active && ai.to) {
              return (
                <motion.div
                  key={ai.name}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.08, type: 'spring', stiffness: 180, damping: 18 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to={ai.to}
                    className="relative overflow-hidden block h-full glass-panel rounded-3xl p-6 border border-cyan-400/35 hover:border-cyan-300 transition group"
                  >
                    <div className={`pointer-events-none absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br ${ai.gradient} opacity-15 group-hover:opacity-35 blur-2xl transition-opacity duration-500`} />
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ai.gradient} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div className="flex items-center justify-between mb-1">
                      <h2 className="text-xl font-extrabold text-white">{ai.name}</h2>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        READY
                      </span>
                    </div>
                    <div className="text-xs text-cyan-300 mb-3">{ai.maker}</div>
                    <p className="text-sm text-slate-300 mb-4">{ai.desc}</p>
                    <div className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5 group-hover:translate-x-1.5 transition-transform">
                      Open {ai.name} Evolution <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              );
            }

            return (
              <motion.button
                key={ai.name}
                type="button"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 180, damping: 18 }}
                whileHover={{ y: -3 }}
                className="text-left h-full glass-panel rounded-3xl p-6 opacity-75 hover:opacity-95 hover:border-white/20 transition"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ai.gradient} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-xl font-extrabold text-white">{ai.name}</h2>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
                    COMING SOON
                  </span>
                </div>
                <div className="text-xs text-slate-400 mb-3">{ai.maker}</div>
                <p className="text-sm text-slate-400">{ai.desc}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
