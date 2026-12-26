import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  ArrowLeft,
  Cpu,
  Layers,
  Brain,
  GraduationCap,
  Play,
  CheckCircle2,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { NeuralNetwork3D } from '../components/architecture/NeuralNetwork3D';
import { BrandLogo } from '../components/common/BrandLogo';
import { useAuth } from '../context/AuthContext';

interface TutorialLesson {
  id: string;
  title: string;
  tag: string;
  summary: string;
  points: string[];
  examplePrompt: string;
  exampleOutput: string;
  note: string;
}

const tutorialLessons: TutorialLesson[] = [
  {
    id: 'ai-basics',
    title: '1. AI Basics & Types',
    tag: 'MODULE 01 • FOUNDATIONS',
    summary:
      'Artificial Intelligence (AI) is the science of building computer systems capable of performing tasks that normally require human intelligence—such as learning, reasoning, language understanding, and perception.',
    points: [
      'ANI (Artificial Narrow AI): Specialized AI built for specific tasks like chat, translation, or chess (all current AI).',
      'AGI (Artificial General Intelligence): Theoretical AI able to learn and perform any intellectual task a human can.',
      'ASI (Artificial Superintelligence): Hypothetical future intelligence surpassing human capability across all domains.',
    ],
    examplePrompt: 'Explain Artificial Intelligence to a 10-year-old in 2 sentences.',
    exampleOutput:
      'AI is like teaching a computer to learn from examples, just like you learn by practicing. Once it practices enough, it can answer questions, write stories, and help solve puzzles!',
    note: 'Every modern assistant—ChatGPT, Claude, Gemini, Perplexity, and Grok—is an example of Narrow AI powered by large-scale neural networks.',
  },
  {
    id: 'machine-learning',
    title: '2. Machine Learning (ML)',
    tag: 'MODULE 02 • CORE PARADIGMS',
    summary:
      'Machine Learning is a subset of AI where algorithms learn patterns directly from data instead of following manually programmed if-else rules.',
    points: [
      'Supervised Learning: Learns from labeled input-output pairs (e.g., spam vs. non-spam emails).',
      'Unsupervised Learning: Finds hidden clusters and structure in unlabeled data.',
      'Reinforcement Learning (RL): Learns through trial, feedback, and reward signals (used in RLHF).',
    ],
    examplePrompt: 'Classify this email: "Congratulations! Claim your free prize now."',
    exampleOutput:
      'Prediction: SPAM (Confidence: 98.4%) — Detected promotional trigger words ("Congratulations", "Claim", "free prize").',
    note: 'Modern chatbots combine Unsupervised Pre-training (predicting next words) with Reinforcement Learning from Human Feedback (RLHF).',
  },
  {
    id: 'deep-learning',
    title: '3. Deep Learning & Neural Nets',
    tag: 'MODULE 03 • NEURAL ARCHITECTURES',
    summary:
      'Deep Learning uses multi-layered Artificial Neural Networks (ANNs) inspired by biological neurons to learn hierarchical representations from text, images, and audio.',
    points: [
      'Input Layer: Receives raw numbers, image pixels, or text token embeddings.',
      'Hidden Layers: Transform features step-by-step from simple patterns to abstract concepts.',
      'Parameters (Weights): Tunable numerical values (from millions to hundreds of billions) adjusted during training.',
    ],
    examplePrompt: 'How does a neural network recognize a handwritten digit "7"?',
    exampleOutput:
      'Layer 1 detects edges → Layer 2 combines top horizontal & diagonal strokes → Output Layer assigns 99.1% probability to digit "7".',
    note: 'Scaling model parameters, training data, and compute together unlocked emergent reasoning capabilities in modern LLMs.',
  },
  {
    id: 'transformers',
    title: '4. Transformers & LLMs',
    tag: 'MODULE 04 • ARCHITECTURE',
    summary:
      'Introduced in 2017 ("Attention Is All You Need"), the Transformer architecture uses Self-Attention to process entire sentences in parallel and capture long-range context.',
    points: [
      'Tokenization: Splits text into sub-word units called tokens (~4 characters in English).',
      'Self-Attention: Weighs how strongly each word relates to every other word in the context window.',
      'Context Window: The maximum number of tokens a model can read and remember in one conversation.',
    ],
    examplePrompt: 'In "The trophy didn’t fit in the suitcase because it was too big", what does "it" refer to?',
    exampleOutput:
      'Self-Attention links "it" → "trophy" (89% weight) because "too big" logically explains why the trophy did not fit.',
    note: 'GPT stands for Generative Pre-trained Transformer—the architecture behind ChatGPT and most modern frontier models.',
  },
  {
    id: 'prompt-engineering',
    title: '5. Prompt Engineering',
    tag: 'MODULE 05 • PRACTICAL SKILL',
    summary:
      'Prompt Engineering is the practice of writing clear, structured instructions so an AI model produces accurate, reliable, and well-formatted results.',
    points: [
      'Zero-Shot Prompting: Asking a task directly without giving any examples.',
      'Few-Shot Prompting: Providing 2–5 input/output examples so the model follows your exact format.',
      'Chain-of-Thought (CoT): Asking the model to reason step by step before giving the final answer.',
    ],
    examplePrompt: 'Role: Python Tutor. Task: Explain list comprehension with 1 short example.',
    exampleOutput:
      'squares = [x**2 for x in range(5)]  # Output: [0, 1, 4, 9, 16]\nIt creates a new list in one clean line instead of a multi-line for-loop.',
    note: 'Specifying Role + Context + Format + Constraints consistently produces higher-quality AI responses.',
  },
  {
    id: 'multimodal-agents',
    title: '6. Multimodal & Agentic AI',
    tag: 'MODULE 06 • MODERN ERA',
    summary:
      'Modern AI systems go beyond text-only chat: Multimodal models understand images, audio, and video natively, while AI Agents plan multi-step tasks using tools.',
    points: [
      'Multimodal AI: Processes text, screenshots, PDFs, live voice, and video in one unified model.',
      'Tool Use & Function Calling: Connects models to web search, code execution, databases, and APIs.',
      'Agentic Workflows: AI breaks a goal into steps, executes tools, verifies results, and iterates.',
    ],
    examplePrompt: 'Goal: Research today’s top 3 AI releases and summarize them in a table.',
    exampleOutput:
      'Step 1: Search live web → Step 2: Cross-check official release notes → Step 3: Format verified summary table with citations.',
    note: 'From 2024 to 2026, ChatGPT, Claude, Gemini, Perplexity, and Grok all evolved from chatbots into tool-using agents.',
  },
  {
    id: 'safety-ethics',
    title: '7. AI Safety & Limitations',
    tag: 'MODULE 07 • RESPONSIBLE AI',
    summary:
      'Understanding what AI cannot reliably do is just as important as knowing its strengths. Responsible learners always verify critical outputs.',
    points: [
      'Hallucinations: Models predict likely tokens and can occasionally generate confident but false facts.',
      'Training Cutoff & Bias: Without live search, knowledge stops at the training date and can reflect data biases.',
      'Safety Alignment: Techniques like RLHF and Constitutional AI guide models to be helpful, honest, and harmless.',
    ],
    examplePrompt: 'Should I trust AI medical or legal advice without checking?',
    exampleOutput:
      'No—use AI to learn concepts and draft questions, then always verify critical medical, legal, or financial decisions with qualified sources.',
    note: 'Sign in above to unlock the full interactive encyclopedias for ChatGPT, Claude, Gemini, Perplexity, and Grok.',
  },
];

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

const roadmapStages = [
  {
    stage: 'STAGE 01',
    title: 'Foundations & Math',
    items: ['What is AI, ML & DL', 'Python & Data Structures', 'Linear Algebra & Probability'],
  },
  {
    stage: 'STAGE 02',
    title: 'Machine & Deep Learning',
    items: ['Supervised & Unsupervised ML', 'Neural Networks & Backprop', 'Training, Loss & Evaluation'],
  },
  {
    stage: 'STAGE 03',
    title: 'Transformers & LLMs',
    items: ['Tokenization & Embeddings', 'Self-Attention Mechanism', 'Zero/Few-Shot & CoT Prompting'],
  },
  {
    stage: 'STAGE 04',
    title: 'Agents & Real-World Apps',
    items: ['RAG & Vector Search', 'Tool Calling & Computer Use', 'Multimodal Voice, Image & Video'],
  },
];

const glossaryFlashcards = [
  {
    term: 'Token',
    short: 'Basic unit of text an AI reads/writes',
    detail: 'About 4 characters or ¾ of an English word. Limits and API costs are measured in tokens.',
  },
  {
    term: 'Context Window',
    short: 'Model’s active working memory',
    detail: 'Maximum tokens (e.g., 128K to 2M) an AI can read and remember in one conversation.',
  },
  {
    term: 'RLHF',
    short: 'Reinforcement Learning from Human Feedback',
    detail: 'Training method where human preference ratings teach AI to be helpful, safe, and accurate.',
  },
  {
    term: 'Hallucination',
    short: 'Confident but incorrect AI output',
    detail: 'Occurs when a model predicts plausible-sounding text that is factually wrong—always verify!',
  },
  {
    term: 'Embedding',
    short: 'Numeric vector representing meaning',
    detail: 'Maps words or sentences into numbers so semantic search can match ideas, not just keywords.',
  },
  {
    term: 'RAG',
    short: 'Retrieval-Augmented Generation',
    detail: 'Fetches live web or document facts before answering, reducing errors and outdated info.',
  },
];

const quickQuizQuestions = [
  {
    q: 'What does "GPT" stand for in ChatGPT?',
    options: [
      'General Processing Terminal',
      'Generative Pre-trained Transformer',
      'Global Pattern Tracker',
    ],
    answer: 1,
    explain: 'GPT stands for Generative Pre-trained Transformer, introduced by OpenAI in 2018.',
  },
  {
    q: 'Which mechanism lets Transformers weigh relationships between all words in a sentence at once?',
    options: ['Self-Attention', 'Bubble Sort', 'Manual If-Else Rules'],
    answer: 0,
    explain: 'Self-Attention connects every token to every other token in parallel.',
  },
  {
    q: 'What is the purpose of RLHF in training modern AI assistants?',
    options: [
      'To delete all training data',
      'To align responses with human preferences and helpfulness',
      'To compress video files',
    ],
    answer: 1,
    explain: 'RLHF uses human preference comparisons to make AI responses more helpful and reliable.',
  },
];

export const Home: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [showExampleOutput, setShowExampleOutput] = useState(true);
  const [openCardIdx, setOpenCardIdx] = useState<number | null>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (user) {
      navigate('/top-ai', { replace: true });
    }
  }, [user, navigate]);

  const currentLesson = tutorialLessons[activeLessonIdx];

  const handleSelectLesson = (idx: number) => {
    setActiveLessonIdx(idx);
    setShowExampleOutput(false);
  };

  return (
    <div className="relative overflow-x-clip">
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
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl glass-panel mb-6"
            >
              <BrandLogo className="w-9 h-9" />
              <div>
                <div className="text-sm font-black tracking-wide gradient-text">AI EVOLUTION</div>
                <div className="text-xs text-slate-400">Interactive AI Study &amp; Learning Hub</div>
              </div>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] mb-5">
              Master the{' '}
              <span className="gradient-text">Evolution of AI</span>
            </h1>

            <p className="text-cyan-300/90 font-semibold text-base sm:text-lg mb-4">
              &ldquo;Explore AI EVOLUTION &ndash; Discover the technology, understand the models, and follow the evolution of Artificial Intelligence.&rdquo;
            </p>

            <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-xl">
              A structured, beginner-friendly AI learning platform—covering core AI tutorials, neural architectures,
              interactive prompt examples, and the complete evolution of modern AI systems.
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

              <a
                href="#ai-tutorial"
                className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl glass-panel text-slate-200 font-semibold hover:border-cyan-400/40 transition"
              >
                Start AI Tutorial
              </a>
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

      {/* W3Schools / GeeksforGeeks Style Interactive AI Tutorial */}
      <section id="ai-tutorial" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-3xl p-5 sm:p-8 border border-cyan-400/20"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
                <BookOpen className="w-4 h-4" />
                <span>Interactive AI Learning Course</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Learn <span className="gradient-text">Artificial Intelligence</span> Step-by-Step
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-400">
              Lesson {activeLessonIdx + 1} of {tutorialLessons.length}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Syllabus Sidebar / Mobile Horizontal Tabs */}
            <aside className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {tutorialLessons.map((lesson, idx) => {
                const active = idx === activeLessonIdx;
                return (
                  <motion.button
                    key={lesson.id}
                    type="button"
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectLesson(idx)}
                    className={`shrink-0 lg:w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300 shadow-lg'
                        : 'bg-cosmos-800/60 border-white/5 text-slate-300 hover:border-cyan-400/30 hover:text-white'
                    }`}
                  >
                    <span className="whitespace-nowrap lg:whitespace-normal">{lesson.title}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 hidden sm:block" />}
                  </motion.button>
                );
              })}
            </aside>

            {/* Active Lesson Content */}
            <div className="lg:col-span-8 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentLesson.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-5"
                >
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-mono mb-2">
                      {currentLesson.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                      {currentLesson.title}
                    </h3>
                    <p className="text-slate-300 text-base leading-relaxed">{currentLesson.summary}</p>
                  </div>

                  {/* Key Concepts List */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-cosmos-800/60 border border-white/5 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      Key Concepts
                    </div>
                    <ul className="space-y-2 text-sm sm:text-base text-slate-300">
                      {currentLesson.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* W3Schools-style Try It Yourself Example Box */}
                  <div className="rounded-2xl border border-cyan-400/25 bg-cosmos-950/75 overflow-hidden">
                    <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/5">
                      <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                        <Terminal className="w-4 h-4" />
                        <span>Example — Try It Yourself</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowExampleOutput((prev) => !prev)}
                        className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 hover:opacity-90 transition"
                      >
                        <Play className="w-3.5 h-3.5" />
                        {showExampleOutput ? 'Hide Output' : 'Run Example'}
                      </button>
                    </div>
                    <div className="p-4 space-y-3 font-mono text-xs sm:text-sm">
                      <div>
                        <span className="text-purple-300 font-bold">Prompt: </span>
                        <span className="text-slate-200">{currentLesson.examplePrompt}</span>
                      </div>
                      <AnimatePresence initial={false}>
                        {showExampleOutput && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden pt-3 border-t border-white/10"
                          >
                            <span className="text-emerald-300 font-bold">AI Output: </span>
                            <span className="text-slate-300 whitespace-pre-line">{currentLesson.exampleOutput}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* GeeksforGeeks-style Study Note */}
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                    <div className="text-sm text-slate-200 leading-relaxed">
                      <strong className="text-emerald-300">Study Note: </strong>
                      {currentLesson.note}
                    </div>
                  </div>

                  {/* Previous / Next Navigation */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      disabled={activeLessonIdx === 0}
                      onClick={() => handleSelectLesson(activeLessonIdx - 1)}
                      className="px-4 py-2 rounded-xl glass-panel text-sm font-semibold text-slate-200 flex items-center gap-1.5 disabled:opacity-40 hover:border-cyan-400/40 transition"
                    >
                      <ArrowLeft className="w-4 h-4" /> Previous
                    </button>
                    <button
                      type="button"
                      disabled={activeLessonIdx === tutorialLessons.length - 1}
                      onClick={() => handleSelectLesson(activeLessonIdx + 1)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-semibold flex items-center gap-1.5 disabled:opacity-40 hover:opacity-90 transition"
                    >
                      Next Lesson <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-panel rounded-2xl p-6 hover:border-purple-400/40 transition"
              >
                <Icon className="w-8 h-8 text-purple-400 mb-3" />
                <h3 className="font-bold text-lg text-white mb-2">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Quick Study Reference Table */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            AI Concepts <span className="gradient-text">Quick Reference</span>
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            Compare the core layers of modern Artificial Intelligence at a glance.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300">
                  <th className="py-3 pr-4">Field</th>
                  <th className="py-3 pr-4">How It Works</th>
                  <th className="py-3">Real-World Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr className="hover:bg-white/5 transition">
                  <td className="py-3 pr-4 font-bold text-white">Artificial Intelligence (AI)</td>
                  <td className="py-3 pr-4">Broad field of building smart systems that reason, learn, and act.</td>
                  <td className="py-3">Voice assistants, game agents, recommendation engines</td>
                </tr>
                <tr className="hover:bg-white/5 transition">
                  <td className="py-3 pr-4 font-bold text-white">Machine Learning (ML)</td>
                  <td className="py-3 pr-4">Algorithms learn patterns from historical data without explicit rules.</td>
                  <td className="py-3">Spam filters, fraud detection, price forecasting</td>
                </tr>
                <tr className="hover:bg-white/5 transition">
                  <td className="py-3 pr-4 font-bold text-white">Deep Learning (DL)</td>
                  <td className="py-3 pr-4">Multi-layer neural networks extract complex features automatically.</td>
                  <td className="py-3">Image recognition, speech-to-text, medical imaging</td>
                </tr>
                <tr className="hover:bg-white/5 transition">
                  <td className="py-3 pr-4 font-bold text-white">Generative AI (LLMs)</td>
                  <td className="py-3 pr-4">Transformers trained on massive text/media to generate new content.</td>
                  <td className="py-3">ChatGPT, Claude, Gemini, Perplexity, Grok</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* How AI Works (6-Step Pipeline) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl font-extrabold text-white mb-2">
              How <span className="gradient-text">AI</span> Works
            </h2>
            <p className="text-slate-400 text-sm">
              From your prompt to a generated response in 6 computational steps.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pipelineSteps.map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -4, scale: 1.015 }}
                className="p-5 rounded-2xl bg-cosmos-800/60 border border-white/5 hover:border-cyan-400/35 transition"
              >
                <div className="text-xs font-mono text-cyan-400 mb-1">STEP {s.step}</div>
                <div className="font-bold text-white text-base mb-1">{s.title}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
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
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -4, scale: 1.015 }}
                className="glass-panel rounded-2xl p-6 hover:border-cyan-400/40 transition"
              >
                <Icon className="w-7 h-7 text-cyan-400 mb-3" />
                <h3 className="font-bold text-lg text-white mb-1.5">{item.title}</h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* AI Learning Roadmap (GeeksforGeeks / Roadmap Style) */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="glass-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              AI Learning <span className="gradient-text">Roadmap</span>
            </h2>
            <p className="text-slate-400 text-sm">
              Follow this 4-stage study path from beginner fundamentals to building AI agents.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roadmapStages.map((stage, idx) => (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="p-5 rounded-2xl bg-cosmos-800/60 border border-white/5 hover:border-purple-400/35 transition"
              >
                <div className="text-xs font-mono text-purple-300 mb-1">{stage.stage}</div>
                <h3 className="font-bold text-white text-base mb-3">{stage.title}</h3>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {stage.items.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Interactive AI Glossary Flashcards */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            Key AI <span className="gradient-text">Flashcards</span>
          </h2>
          <p className="text-slate-400 text-sm">
            Tap any term to expand its definition and practical meaning.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {glossaryFlashcards.map((card, idx) => {
            const isOpen = openCardIdx === idx;
            return (
              <motion.button
                key={card.term}
                type="button"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => setOpenCardIdx(isOpen ? null : idx)}
                className={`text-left p-5 rounded-2xl glass-panel border transition ${
                  isOpen ? 'border-cyan-400/50 bg-cyan-500/10' : 'border-white/10 hover:border-cyan-400/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-extrabold text-cyan-300 text-lg">{card.term}</span>
                  <span className="text-xs font-mono text-slate-400">{isOpen ? 'Hide' : 'Flip'}</span>
                </div>
                <div className="text-sm text-slate-200 font-medium">{card.short}</div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2.5 pt-2.5 border-t border-white/10 text-sm text-emerald-300 leading-relaxed">
                        {card.detail}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* W3Schools-style Quick Practice Quiz */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="glass-panel rounded-3xl p-6 sm:p-8 border border-emerald-400/20"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Test Yourself: <span className="gradient-text">Quick AI Quiz</span>
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Check your understanding right on the Home page.
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
              Score:{' '}
              {quickQuizQuestions.filter((q, idx) => quizAnswers[idx] === q.answer).length} /{' '}
              {quickQuizQuestions.length}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            {quickQuizQuestions.map((item, qIdx) => {
              const selected = quizAnswers[qIdx];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === item.answer;
              return (
                <div key={item.q} className="p-5 rounded-2xl bg-cosmos-800/60 border border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono text-cyan-300 mb-1.5">QUESTION 0{qIdx + 1}</div>
                    <h3 className="font-bold text-white text-base mb-3 leading-snug">{item.q}</h3>
                    <div className="space-y-2">
                      {item.options.map((opt, oIdx) => {
                        const chosen = selected === oIdx;
                        const rightOption = oIdx === item.answer;
                        let style = 'bg-cosmos-950/60 border-white/10 text-slate-300 hover:border-cyan-400/40';
                        if (isAnswered && chosen && isCorrect) {
                          style = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                        } else if (isAnswered && chosen && !isCorrect) {
                          style = 'bg-rose-500/20 border-rose-400 text-rose-200';
                        } else if (isAnswered && rightOption) {
                          style = 'bg-emerald-500/10 border-emerald-400/50 text-emerald-300';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {isAnswered && (
                    <div className={`mt-3 pt-2.5 border-t border-white/10 text-xs leading-relaxed ${isCorrect ? 'text-emerald-300' : 'text-amber-300'}`}>
                      <strong>{isCorrect ? 'Correct! ' : 'Note: '}</strong>
                      {item.explain}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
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
