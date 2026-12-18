import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Cpu, Layers, Code2, Image, Mic, Video, Rocket, Search } from 'lucide-react';
import { GptDocumentaryPlayer } from '../components/animations/GptDocumentaryPlayer';

const toc = [
  { id: 'intro', label: 'Introduction' },
  { id: 'gpt-1', label: 'GPT-1 (2018)' },
  { id: 'gpt-2', label: 'GPT-2 (2019)' },
  { id: 'gpt-3', label: 'GPT-3 (2020)' },
  { id: 'gpt-3-5', label: 'GPT-3.5 & ChatGPT (2022)' },
  { id: 'gpt-4', label: 'GPT-4 (2023)' },
  { id: 'gpt-4o', label: 'GPT-4o & 4.x (2024–2025)' },
  { id: 'o-series', label: 'o-Series Reasoning' },
  { id: 'gpt-5', label: 'GPT-5 Generation (2025)' },
  { id: 'gpt-6', label: 'GPT-6 Generation (2026)' },
  { id: 'other-families', label: 'Codex, DALL-E, Whisper, Sora' },
  { id: 'evolution-stages', label: 'Evolution & Product Timeline' },
  { id: 'technologies', label: 'Core AI Technologies' },
  { id: 'architecture-features', label: 'Architecture & Features' },
  { id: 'limitations', label: 'Limitations of ChatGPT' },
  { id: 'comparison-table', label: 'GPT-1 to GPT-6 Matrix' },
  { id: 'future', label: 'Future & Conclusion' },
];

const SectionCard: React.FC<{ id: string; badge?: string; title: string; children: React.ReactNode }> = ({
  id,
  badge,
  title,
  children,
}) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.4 }}
    className="glass-panel rounded-3xl p-6 sm:p-8 scroll-mt-24"
  >
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 gradient-text">{title}</h2>
    <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">{children}</div>
  </motion.section>
);

const SubGrid: React.FC<{ items: [string, string][] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = React.useState<number | null>(null);

  return (
    <div className="grid sm:grid-cols-2 gap-3 pt-1">
      {items.map(([name, desc], idx) => {
        const isOpen = openIdx === idx;
        return (
          <button
            key={name}
            type="button"
            onClick={() => setOpenIdx(isOpen ? null : idx)}
            className={`text-left p-4 rounded-2xl border transition ${
              isOpen
                ? 'bg-cyan-500/10 border-cyan-400/50'
                : 'bg-cosmos-800/60 border-white/5 hover:border-cyan-400/30'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-bold text-cyan-300 text-sm">{name}</span>
              <span className="text-[10px] font-mono text-slate-400">
                {isOpen ? 'Hide' : 'Tap for purpose'}
              </span>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed">{desc}</div>
            {isOpen && (
              <div className="mt-2.5 pt-2.5 border-t border-white/10 text-[11px] text-emerald-300">
                <strong>Purpose &amp; Use Case:</strong> {desc}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const CompleteGuide: React.FC = () => {
  const [search, setSearch] = React.useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          THE COMPLETE JOURNEY (2018–2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3">
          ChatGPT <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 mb-6">
          From GPT-1 in 2018 to GPT-6 in 2026 — every generation, subdivision, reasoning model, and specialized AI family explained clearly.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapters (e.g. GPT-4o, RLHF, GPT-6)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden mb-6 overflow-x-auto pb-2 flex gap-2">
        {filteredToc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 px-3 py-1.5 rounded-full glass-panel text-xs text-slate-300 hover:text-cyan-300 whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="grid lg:grid-cols-4 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-1 sticky top-24 glass-panel rounded-2xl p-4 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3 px-2">
            Evolution Chapters
          </div>
          <nav className="space-y-1">
            {filteredToc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-cyan-300 hover:bg-white/5 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-3 space-y-8">
          <SectionCard id="intro" badge="Overview" title="Introduction to ChatGPT">
            <p>
              ChatGPT is an artificial intelligence conversational assistant developed by OpenAI, built on{' '}
              <strong className="text-white">Generative Pre-trained Transformer (GPT)</strong> technology. It learns
              patterns from vast training data to understand questions, generate text, write programs, summarize
              information, and assist users through natural conversation.
            </p>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm">
              <strong>Important Distinction:</strong> <strong>GPT-1, GPT-2, GPT-3, and GPT-4</strong> were{' '}
              <strong>GPT model generations</strong>, not separate versions of the ChatGPT application.{' '}
              <strong>ChatGPT itself launched on November 30, 2022</strong>, initially powered by{' '}
              <strong>GPT-3.5</strong>.
            </div>
            <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 bg-cosmos-950">
              <video
                src="/videos/intro-chatgpt.mp4"
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-auto max-h-[360px] object-cover block"
              />
            </div>
          </SectionCard>

          <SectionCard id="gpt-1" badge="Early Generation • June 2018" title="GPT-1 – First Generation">
            <p>
              Introduced in June 2018, GPT-1 proved that a Transformer language model could first learn general language
              patterns via unsupervised pre-training and then adapt to specific NLP tasks via supervised fine-tuning.
            </p>
            <SubGrid
              items={[
                ['Working Process', 'Learns grammar, vocabulary, and sentence structure from large text corpora, then fine-tunes for downstream tasks.'],
                ['Main Capabilities', 'Text generation, basic language understanding, question answering, classification, and sentence relationship prediction.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-1 Documentary (2018)"
              subtitle="Transformer & Unsupervised Pre-Training"
              themeColor="#38bdf8"
              captions={[
                '2018: Tiny glowing particles connect into a Transformer neural network.',
                'Words and sentences flow through interconnected neural layers.',
                'The model learns grammar and language patterns from large text corpora.',
                'The network expands, paving the way for GPT-2.',
              ]}
              prompt="Create a cinematic AI technology documentary about GPT-1, introduced in 2018. Start with a completely dark futuristic environment. Tiny glowing blue digital particles slowly appear and connect to form a neural network..."
            />
          </SectionCard>

          <SectionCard id="gpt-2" badge="Early Generation • February 2019" title="GPT-2 – Second Generation">
            <p>
              GPT-2 scaled up model size and diverse internet text training, demonstrating coherent multi-paragraph
              generation and zero-shot task performance without task-specific training.
            </p>
            <SubGrid
              items={[
                ['GPT-2 Small (~124M)', 'Smallest version designed for basic text generation and experimentation.'],
                ['GPT-2 Medium (~355M)', 'Improved language generation and longer text coherence.'],
                ['GPT-2 Large (~774M)', 'Stronger sentence structure and contextual understanding.'],
                ['GPT-2 XL (~1.5B)', 'Largest GPT-2 variant producing detailed, coherent paragraphs.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-2 Documentary (2019)"
              subtitle="Small → Medium → Large → XL"
              themeColor="#818cf8"
              captions={[
                'GPT-1 expands into four progressively larger glowing networks: Small, Medium, Large, and XL.',
                'Digital words flow into coherent paragraphs and long-form stories.',
                'Responsible AI discussions emerge around synthetic text.',
                'The network scales dramatically toward GPT-3.',
              ]}
              prompt="Create a futuristic documentary video about GPT-2 (2019). Show four sequential model-size visualizations: Small, Medium, Large, and XL..."
            />
          </SectionCard>

          <SectionCard id="gpt-3" badge="Early Generation • May 2020" title="GPT-3 – Third Generation (175B)">
            <p>
              With 175 billion parameters, GPT-3 unlocked <strong className="text-white">Zero-shot</strong> (no
              examples), <strong className="text-white">One-shot</strong> (one example), and{' '}
              <strong className="text-white">Few-shot</strong> (a few examples in the prompt) learning.
            </p>
            <SubGrid
              items={[
                ['Ada', 'Fast and computationally efficient for simple, low-latency tasks.'],
                ['Babbage', 'Balanced speed and capability for classification and text operations.'],
                ['Curie', 'Stronger processing for summarization, Q&A, and complex tasks.'],
                ['Davinci', 'Most capable original GPT-3 engine for complex generation and instruction following.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-3 Documentary (2020)"
              subtitle="175 Billion Parameters • Few-Shot Learning"
              themeColor="#a855f7"
              captions={[
                '2020: 175 billion parameters illuminate four branches: Ada, Babbage, Curie, and Davinci.',
                'Zero-shot, one-shot, and few-shot learning appear on holographic displays.',
                'A single model switches seamlessly between writing, coding, and translation.',
                'The network transforms into a conversational interface for ChatGPT.',
              ]}
              prompt="Create a cinematic documentary about GPT-3 (2020). Show the number 175 billion and four branches: Ada, Babbage, Curie, and Davinci..."
            />
          </SectionCard>

          <SectionCard id="gpt-3-5" badge="The Beginning of ChatGPT • Nov 30, 2022" title="GPT-3.5 & ChatGPT Launch">
            <p>
              GPT-3.5 introduced stronger instruction-following and conversational alignment using{' '}
              <strong className="text-white">Supervised Fine-Tuning (SFT)</strong> and{' '}
              <strong className="text-white">RLHF (Reinforcement Learning from Human Feedback)</strong> with{' '}
              <strong className="text-white">Proximal Policy Optimization (PPO)</strong>. A sibling model to{' '}
              <strong className="text-white">InstructGPT</strong>, ChatGPT launched on November 30, 2022, with a
              dialogue format able to answer follow-up questions, admit mistakes, challenge incorrect premises, and
              reject inappropriate requests.
            </p>
            <SubGrid
              items={[
                ['GPT-3.5 Base', 'Improved language understanding and conversational responses.'],
                ['GPT-3.5 Turbo', 'Faster, cost-effective model powering ChatGPT and API apps.'],
                ['GPT-3.5 Turbo Instruct', 'Optimized for direct instruction-following commands.'],
                ['RLHF Process', 'Model generates answers → humans rank them → reward model trains better responses.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-3.5 & ChatGPT Launch (Nov 30, 2022)"
              subtitle="RLHF & Conversational AI"
              themeColor="#10b981"
              captions={[
                'November 30, 2022: GPT-3.5 powers the public launch of ChatGPT.',
                'Supervised Fine-Tuning & RLHF align responses with human preferences.',
                'Dialogue format answers follow-ups, admits mistakes, and writes code.',
                'Conversational AI reaches millions worldwide.',
              ]}
              prompt="Create a cinematic historical documentary about GPT-3.5 and the launch of ChatGPT on November 30, 2022 with RLHF animations."
            />
          </SectionCard>

          <SectionCard id="gpt-4" badge="Advanced Generation • March 14, 2023" title="GPT-4 – Fifth Generation">
            <p>
              GPT-4 delivered a major leap in complex reasoning, accuracy, coding, and visual understanding—expanding AI
              from text-only chat to multimodal analysis.
            </p>
            <SubGrid
              items={[
                ['GPT-4', 'Advanced reasoning, writing, coding, and instruction following.'],
                ['GPT-4 32K', 'Extended context window for large documents and codebases.'],
                ['GPT-4 Turbo', 'Faster, cost-efficient API model with longer context.'],
                ['GPT-4 Vision', 'Analyzes photographs, diagrams, and screenshots.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-4 Documentary (2023)"
              subtitle="Multimodal Vision & Deep Reasoning"
              themeColor="#22d3ee"
              captions={[
                'March 14, 2023: GPT-4 elevates reasoning, coding, and reliability.',
                'GPT-4 32K & Turbo expand context windows for large documents.',
                'GPT-4 Vision unlocks photograph, diagram, and screenshot analysis.',
              ]}
              prompt="Create a futuristic documentary about GPT-4 (2023) showing mathematical reasoning, coding, and image understanding."
            />
          </SectionCard>

          <SectionCard id="gpt-4o" badge="Omni Generation • 2024–2025" title="GPT-4o & GPT-4.x Family">
            <p>
              Launched May 13, 2024, <strong className="text-white">GPT-4o (&ldquo;Omni&rdquo;)</strong> unified text,
              audio, and image processing for natural real-time voice and visual interaction.
            </p>
            <SubGrid
              items={[
                ['GPT-4o', 'Main multimodal model for text, image, and real-time voice.'],
                ['GPT-4o Mini', 'Smaller, faster, cost-efficient multimodal variant.'],
                ['GPT-4.1 / Mini / Nano (2025)', 'Improved coding, instruction following, and low-latency long-context tasks.'],
                ['GPT-4.5 (2025)', 'Research preview focused on writing, creativity, and broader knowledge.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-4o & GPT-4.x Documentary (2024–2025)"
              subtitle="Omni-Modal Text, Audio & Vision"
              themeColor="#ec4899"
              captions={[
                'May 13, 2024: GPT-4o unifies text, audio, and vision in one model.',
                'Real-time voice conversations respond with natural speed.',
                'GPT-4.1, Mini, Nano, and GPT-4.5 refine coding and creativity.',
              ]}
              prompt="Create a documentary about GPT-4o (2024) showing text, photographs, and audio waveforms merging into one AI system."
            />
          </SectionCard>

          <SectionCard id="o-series" badge="Reasoning Generation • 2024–2025" title="OpenAI o-Series Reasoning Models">
            <p>
              A separate reasoning-focused model family trained with reinforcement learning to spend extra computation
              thinking through difficult math, science, and coding problems before answering.
            </p>
            <SubGrid
              items={[
                ['o1 Preview / o1 / o1 Mini / o1 Pro', 'Introduced extended test-time reasoning for math, science, and complex coding.'],
                ['o3 Mini / o3 / o3 Pro & o4 Mini', 'Advanced reasoning with tool use, balancing speed, cost, and deep problem-solving.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="OpenAI o-Series Reasoning (2024–2025)"
              subtitle="Test-Time Compute & Multi-Step Analysis"
              themeColor="#f59e0b"
              captions={[
                '2024–2025: The o-series shifts AI toward deliberate problem solving.',
                'o1, o3, and o4-mini spend extra compute on math, science, and code.',
                'Complex problems are broken down into verified step-by-step pathways.',
              ]}
              prompt="Create a cinematic AI documentary about OpenAI o1, o3, and o4-mini reasoning models solving complex equations."
            />
          </SectionCard>

          <SectionCard id="gpt-5" badge="Next Generation • 2025" title="GPT-5 Generation (5.0 – 5.6)">
            <p>
              Introduced in August 2025, GPT-5 unified general intelligence, deep reasoning, agentic coding, and
              professional workflows across six iterative releases:
            </p>
            <SubGrid
              items={[
                ['GPT-5 / Mini / Nano / Pro', 'Flagship general intelligence, fast/lightweight tiers, and high-precision Pro.'],
                ['GPT-5.1 & Codex Series', 'GPT-5.1, Codex, Codex Max (long-running projects), and Codex Mini.'],
                ['GPT-5.2 (Dec 2025)', 'Stronger spreadsheets, presentations, long-context, and Codex workflows.'],
                ['GPT-5.3 & 5.4', 'Instant/Chat, Codex, and computer-use / subagent-ready Mini & Nano.'],
                ['GPT-5.5 & 5.5 Pro', 'Enhanced coding and demanding professional task completion.'],
                ['GPT-5.6 (Sol / Terra / Luna)', 'Sol (flagship reasoning & cybersecurity), Terra (balanced), Luna (high-volume).'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-5 Generation (2025)"
              subtitle="5.0 → 5.6 Unified Intelligence & Codex"
              themeColor="#a855f7"
              captions={[
                'August 2025: GPT-5 unifies general intelligence and deep reasoning.',
                'GPT-5.1 to 5.6 introduce Codex, computer-use, and Sol/Terra/Luna tiers.',
                'AI transitions into an active partner for software engineering and research.',
              ]}
              prompt="Create a cinematic documentary about GPT-5 (2025), GPT-5.1 Codex, and GPT-5.6 Sol/Terra/Luna."
            />
          </SectionCard>

          <SectionCard id="gpt-6" badge="Advanced Generation • 2026" title="GPT-6 Generation (6.0 – 6.3)">
            <p>
              GPT-6 advances AI into persistent, multimodal, computer-using, and agentic systems capable of executing
              complex multi-step workflows with human oversight.
            </p>
            <SubGrid
              items={[
                ['GPT-6 Astra / Sol / Luna', 'Astra for complex reasoning & browser/computer use; Sol for daily work; Luna for high volume.'],
                ['GPT-6.1 (Sol / Terra)', 'Sol for coding & reasoning; Terra for visual reasoning & computer use.'],
                ['GPT-6.2 (Astra / Sol)', 'Improved coding, document editing, and multi-step productivity.'],
                ['GPT-6.3 Astra (Dec 2026)', 'Long-project handling, image/audio/video understanding, and persistent workflows.'],
                ['GPT-6 Rosalind Research', 'Specialized for multi-step life-sciences research in approved organizations.'],
                ['GPT-6 Cyber', 'Specialized for authorized cybersecurity research and vulnerability verification.'],
              ]}
            />
            <GptDocumentaryPlayer
              title="GPT-6 Generation (2026)"
              subtitle="Astra, Sol, Luna & Persistent Agentic AI"
              themeColor="#06b6d4"
              captions={[
                '2026: GPT-6 Astra, Sol, and Luna power persistent agentic workflows.',
                'GPT-6.3 Astra unifies image, audio, video, and long-project reasoning.',
                'Rosalind Research and Cyber advance science and security with human oversight.',
              ]}
              prompt="Create a futuristic cinematic documentary about GPT-6 (2026) connecting to a digital globe."
            />
          </SectionCard>

          <SectionCard id="other-families" badge="Specialized Branches" title="Other OpenAI AI Model Families">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="flex items-center gap-2 font-bold text-cyan-300 mb-1">
                  <Code2 className="w-4 h-4" /> Codex
                </div>
                <p className="text-xs">Coding-focused models from 2021 Codex through GPT-5.3-Codex for multi-file software engineering.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="flex items-center gap-2 font-bold text-purple-300 mb-1">
                  <Image className="w-4 h-4" /> DALL-E (1, 2, 3)
                </div>
                <p className="text-xs">Text-to-image generation, artistic illustrations, and visual concept editing.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="flex items-center gap-2 font-bold text-emerald-300 mb-1">
                  <Mic className="w-4 h-4" /> Whisper
                </div>
                <p className="text-xs">Multilingual speech-to-text recognition, transcription, and audio understanding.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="flex items-center gap-2 font-bold text-pink-300 mb-1">
                  <Video className="w-4 h-4" /> Sora &amp; Sora 2
                </div>
                <p className="text-xs">Text-to-video generation creating realistic motion and visual storytelling.</p>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5 sm:col-span-2">
                <div className="flex items-center gap-2 font-bold text-amber-300 mb-1">
                  <Cpu className="w-4 h-4" /> Open-Weight Models (gpt-oss-120b &amp; gpt-oss-20b)
                </div>
                <p className="text-xs">Introduced in 2025 for local, self-hosted, and custom open-weight AI deployments.</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard id="evolution-stages" badge="2018 → 2026" title="Technological & Product Evolution">
            <SubGrid
              items={[
                ['2018–2019: Basic Language', 'Next-word prediction, grammar, and coherent paragraph generation.'],
                ['2020–2022: Scale & ChatGPT', 'Few-shot learning, RLHF alignment, and conversational ChatGPT launch.'],
                ['2023–2024: Multimodal', 'GPT-4 Vision, Plus, Browsing, Data Analysis, GPT-4o Voice, Canvas & Memory.'],
                ['2025–2026: Agentic Workflows', 'Deep Research, GPT-5 & GPT-6, computer use, and persistent agentic work.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="technologies" badge="Foundations" title="Core Technologies Behind ChatGPT">
            <div className="flex flex-wrap gap-2">
              {[
                'Artificial Intelligence (AI)',
                'Machine Learning (ML)',
                'Deep Learning (DL)',
                'Natural Language Processing (NLP)',
                'Transformer Architecture',
                'Generative AI',
                'RLHF',
                'Multimodal AI',
                'Reasoning Models',
                'Agentic AI',
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl bg-cosmos-800/80 border border-white/10 text-xs font-semibold text-cyan-200 flex items-center gap-1.5"
                >
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  {tech}
                </span>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="architecture-features" badge="Deep Dive" title="Architecture, Tokenization &amp; ChatGPT Features">
            <SubGrid
              items={[
                ['Tokenization', 'Splits text into sub-word units (tokens) using Byte-Pair Encoding (BPE) so models process language mathematically.'],
                ['Transformer & Self-Attention', '2017 architecture that weighs relationships between all tokens in context simultaneously.'],
                ['Neural Networks & Pre-Training', 'Multi-layer networks learn grammar, facts, and reasoning by predicting next tokens across massive corpora.'],
                ['ChatGPT Product Features', 'Memory across chats, Advanced Voice Mode, File & Image Uploads, Web Search, Canvas, and Data Analysis.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="limitations" badge="Responsible Use" title="Limitations of ChatGPT">
            <p>Although ChatGPT is powerful, it has important limitations:</p>
            <ul className="grid sm:grid-cols-2 gap-2 list-disc list-inside text-slate-300 text-xs sm:text-sm">
              <li>It can generate plausible-sounding but incorrect answers (hallucinations).</li>
              <li>Sensitive to prompt phrasing—small rewordings can change the answer.</li>
              <li>Can be overly verbose or overuse certain phrases.</li>
              <li>May guess user intent instead of asking clarifying questions.</li>
              <li>It can produce biased responses from training data.</li>
              <li>It does not always have access to real-time information.</li>
              <li>AI-generated answers require human verification.</li>
              <li>It cannot replace human judgment in every situation.</li>
            </ul>
          </SectionCard>

          <SectionCard id="comparison-table" badge="At a Glance" title="GPT-1 to GPT-6 Evolution Matrix">
            {/* Mobile Tap-Friendly Cards */}
            <div className="sm:hidden space-y-2.5">
              {[
                ['gpt-1', 'GPT-1', '2018', '117M params', 'Unsupervised pre-training + fine-tuning'],
                ['gpt-2', 'GPT-2', '2019', '124M – 1.5B', 'Coherent paragraphs & zero-shot transfer'],
                ['gpt-3', 'GPT-3', '2020', '175B params', 'In-context few-shot learning'],
                ['gpt-3-5', 'GPT-3.5', '2022', '175B + RLHF', 'ChatGPT conversational alignment'],
                ['gpt-4', 'GPT-4', '2023', 'MoE • 128K ctx', 'Complex reasoning & image input'],
                ['gpt-4o', 'GPT-4o', '2024', 'Omni Unified', 'Native real-time voice & vision'],
                ['o-series', 'o-Series', '2024–2025', 'Test-time compute', 'Deliberative multi-step reasoning'],
                ['gpt-5', 'GPT-5', '2025', '5.0 – 5.6', 'Unified intelligence & agentic coding'],
                ['gpt-6', 'GPT-6', '2026', '6.0 – 6.3', 'Autonomous workflows & persistent memory'],
              ].map(([targetId, gen, yr, scale, brk]) => (
                <a
                  key={gen}
                  href={`#${targetId}`}
                  className="block p-3.5 rounded-2xl bg-cosmos-800/70 border border-white/10 active:scale-[0.99] transition"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-cyan-300 underline">{gen}</span>
                    <span className="text-xs font-mono text-slate-400">{yr} • {scale}</span>
                  </div>
                  <div className="text-xs text-slate-300">{brk}</div>
                </a>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-cyan-300">
                    <th className="py-2.5 pr-4">Generation</th>
                    <th className="py-2.5 pr-4">Year</th>
                    <th className="py-2.5 pr-4">Scale / Focus</th>
                    <th className="py-2.5 pr-4">Modalities</th>
                    <th className="py-2.5">Key Breakthrough</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    ['gpt-1', 'GPT-1', '2018', '117M params', 'Text', 'Unsupervised pre-training + fine-tuning'],
                    ['gpt-2', 'GPT-2', '2019', '124M – 1.5B', 'Text', 'Coherent paragraphs & zero-shot transfer'],
                    ['gpt-3', 'GPT-3', '2020', '175B params', 'Text, Code', 'In-context few-shot learning'],
                    ['gpt-3-5', 'GPT-3.5', '2022', '175B + RLHF', 'Text, Code', 'ChatGPT conversational alignment'],
                    ['gpt-4', 'GPT-4', '2023', 'MoE • 128K ctx', 'Text, Vision', 'Complex reasoning & image input'],
                    ['gpt-4o', 'GPT-4o', '2024', 'Omni Unified', 'Text, Audio, Vision', 'Native real-time voice & vision'],
                    ['o-series', 'o-Series', '2024–2025', 'Test-time compute', 'Text, Code, Math', 'Deliberative multi-step reasoning'],
                    ['gpt-5', 'GPT-5', '2025', '5.0 – 5.6', 'Multimodal + Tools', 'Unified intelligence & agentic coding'],
                    ['gpt-6', 'GPT-6', '2026', '6.0 – 6.3', 'Text, Vision, Audio, Video', 'Autonomous workflows & persistent memory'],
                  ].map(([targetId, gen, yr, scale, mod, brk]) => (
                    <tr key={gen} className="hover:bg-white/5 transition">
                      <td className="py-2.5 pr-4 font-bold">
                        <a href={`#${targetId}`} className="text-cyan-300 underline decoration-cyan-500/40 hover:text-cyan-200">
                          {gen}
                        </a>
                      </td>
                      <td className="py-2.5 pr-4 text-cyan-300 font-mono">{yr}</td>
                      <td className="py-2.5 pr-4 text-slate-300">{scale}</td>
                      <td className="py-2.5 pr-4 text-slate-300">{mod}</td>
                      <td className="py-2.5 text-slate-300">{brk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          <SectionCard id="future" badge="Looking Ahead" title="The Future of ChatGPT & Conclusion">
            <p>
              Future AI will continue advancing in deep reasoning, real-time multimodal interaction, personalized
              learning, scientific discovery, software engineering, and safe human-AI collaboration.
            </p>
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-400/30 text-white font-semibold flex items-start gap-3">
              <Rocket className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                &ldquo;The journey of AI is not just about making models bigger. It is about making intelligence more
                useful, capable, responsible, and accessible to humanity.&rdquo;
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Official Reference:{' '}
              <a
                href="https://openai.com/index/chatgpt/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:underline"
              >
                Introducing ChatGPT &ndash; OpenAI
              </a>
            </p>
            <GptDocumentaryPlayer
              title="The Complete Evolution of GPT (2018–2026)"
              subtitle="Full Journey Documentary"
              themeColor="#22d3ee"
              captions={[
                '2018–2020: From GPT-1 pre-training to GPT-2 and 175B-parameter GPT-3.',
                '2022–2023: ChatGPT (GPT-3.5) launches; GPT-4 brings reasoning & vision.',
                '2024–2025: GPT-4o unifies omni-modal AI; o-series & GPT-5 expand reasoning.',
                '2026+: GPT-6 connects intelligence to the digital world. This is only the beginning.',
              ]}
              prompt="THE COMPLETE EVOLUTION OF GPT – 2018 TO 2026. Everything begins with an idea. In 2018, OpenAI introduced GPT-1... By 2026, the development of GPT technology continued..."
            />
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
