import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Lock,
  BookOpen,
  Code2,
  Languages,
  FileText,
  Lightbulb,
  BarChart3,
  Mail,
  Linkedin,
  Github,
  ArrowRight,
  Cpu,
  Layers,
  Brain,
  GraduationCap,
} from 'lucide-react';
import { NeuralNetwork3D } from '../components/architecture/NeuralNetwork3D';
import { useAuth } from '../context/AuthContext';

const basicUses = [
  {
    icon: BookOpen,
    title: 'Learning & Education',
    desc: 'Explain complex subjects, prepare study notes, and practice concepts.',
  },
  {
    icon: FileText,
    title: 'Writing & Summarising',
    desc: 'Draft essays, emails, reports, and summarise long articles.',
  },
  {
    icon: Code2,
    title: 'Coding & Debugging',
    desc: 'Write, explain, and debug Java, Python, JavaScript, SQL, and more.',
  },
  {
    icon: Languages,
    title: 'Translation',
    desc: 'Translate between languages and explain subtle meanings.',
  },
  {
    icon: BarChart3,
    title: 'Data & Math Analysis',
    desc: 'Solve mathematical problems and interpret datasets.',
  },
  {
    icon: Lightbulb,
    title: 'Brainstorming & Planning',
    desc: 'Generate ideas, plan projects, and complete multi-step tasks.',
  },
];

const pipelineSteps = [
  { step: '01', title: 'User Input', desc: 'You enter a question or prompt in natural language.' },
  { step: '02', title: 'Tokenization', desc: 'Text is split into sub-word units called tokens.' },
  { step: '03', title: 'Embeddings', desc: 'Tokens convert into numerical vectors capturing meaning.' },
  { step: '04', title: 'Self-Attention', desc: 'Neural layers weigh relationships between words.' },
  { step: '05', title: 'Next-Token Prediction', desc: 'Model scores probabilities for the next token.' },
  { step: '06', title: 'Response Generation', desc: 'Tokens stream into a clear, structured answer.' },
];

const studyPillars = [
  {
    icon: Brain,
    title: 'What Is Artificial Intelligence?',
    desc: 'Systems capable of learning patterns, reasoning, understanding language, and assisting humans.',
  },
  {
    icon: Cpu,
    title: 'ANI → AGI → ASI',
    desc: 'Modern AI is Narrow AI (ANI). AGI (human-level) and ASI (superintelligence) remain future research concepts.',
  },
  {
    icon: Layers,
    title: 'AI Evolution (2018–2026)',
    desc: 'From early language models in 2018 to multimodal, reasoning, and autonomous agentic AI systems.',
  },
];

export const Home: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/top-ai', { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="relative overflow-hidden">
      {/* Full-Page Fixed Looping Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/videos/hero-bg.mp4"
        className="fixed inset-0 w-full h-full object-cover opacity-35 z-0 pointer-events-none"
      />
      <div className="fixed inset-0 bg-cosmos-950/45 z-0 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl glass-panel mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-purple-500 to-emerald-400 p-[2px]">
                <div className="w-full h-full bg-cosmos-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <div className="text-sm font-black tracking-wide gradient-text">AI EVOLUTION</div>
                <div className="text-[11px] text-slate-400">Interactive AI Study &amp; Learning Hub</div>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-5">
              Master the{' '}
              <span className="gradient-text">Evolution of AI</span>
            </h1>

            <p className="text-cyan-300/90 font-semibold text-base sm:text-lg mb-4">
              &ldquo;Explore AI EVOLUTION &ndash; Discover the technology, understand the models, and follow the evolution of Artificial Intelligence.&rdquo;
            </p>

            <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-xl">
              A modern, structured study platform covering Artificial Intelligence, neural architectures,
              human-feedback training, and the complete evolution of modern AI systems.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              {user ? (
                <Link
                  to="/top-ai"
                  className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:scale-[1.02] transition"
                >
                  <Sparkles className="w-4 h-4" />
                  Open Top 5 AI
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="w-full sm:w-auto justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:scale-[1.02] transition"
                >
                  <Lock className="w-4 h-4" />
                  Sign In to Unlock Full Guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              <Link
                to="/timeline"
                className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl glass-panel text-slate-200 font-semibold hover:border-cyan-400/40 transition"
              >
                View Timeline
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative h-[400px] lg:h-[480px] glass-panel rounded-3xl overflow-hidden"
          >
            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-cosmos-950/80 border border-white/10 text-xs text-cyan-300 font-mono">
              Interactive 3D Neural Network
            </div>
            <NeuralNetwork3D />
          </motion.div>
        </div>
      </section>

      {/* Core AI Study Pillars */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-3">
          <GraduationCap className="w-4 h-4" />
          <span>Core Study Foundations</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {studyPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel rounded-2xl p-6 hover:border-purple-400/40 transition"
              >
                <Icon className="w-8 h-8 text-purple-400 mb-3" />
                <h3 className="font-bold text-lg text-white mb-2">{pillar.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How ChatGPT Works (6-Step Pipeline) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="glass-panel rounded-3xl p-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl font-extrabold text-white mb-2">
              How <span className="gradient-text">AI</span> Works
            </h2>
            <p className="text-slate-400 text-sm">
              From your prompt to a generated response in 6 computational steps.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pipelineSteps.map((s) => (
              <div
                key={s.step}
                className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5 hover:border-cyan-400/30 transition"
              >
                <div className="text-xs font-mono text-cyan-400 mb-1">STEP {s.step}</div>
                <div className="font-bold text-white mb-1">{s.title}</div>
                <p className="text-xs text-slate-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Basic Uses of AI */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-extrabold text-white mb-2">
            What Can <span className="gradient-text">AI</span> Do?
          </h2>
          <p className="text-slate-400 text-sm">
            Everyday study, writing, coding, and problem-solving capabilities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {basicUses.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="glass-panel rounded-2xl p-6 hover:border-cyan-400/40 transition"
              >
                <Icon className="w-7 h-7 text-cyan-400 mb-3" />
                <h3 className="font-bold text-lg text-white mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Downside Icon-Only Social & Portfolio Links */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 flex justify-center">
        <div className="inline-flex items-center gap-4 px-6 py-3.5 rounded-2xl glass-panel">
          <a
            href="mailto:kk6308608@gmail.com"
            aria-label="Email"
            title="Email"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/50 flex items-center justify-center text-purple-300 transition hover:scale-110"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/pkrishnakumar-kk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/50 flex items-center justify-center text-sky-300 transition hover:scale-110"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/KRISHNAKUMARP20"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-400/50 flex items-center justify-center text-emerald-300 transition hover:scale-110"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
};
