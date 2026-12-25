import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ArrowLeft, Search, Sparkles, ExternalLink } from 'lucide-react';

interface GeminiModelItem {
  name: string;
  release: string;
  overview: string;
  details: string;
}

const toc = [
  { id: 'part-1', label: 'Part 01: Gemini 1.0 (2023–2024)' },
  { id: 'part-2', label: 'Part 02: Gemini 1.5 (2024)' },
  { id: 'part-3', label: 'Part 03: Gemini 2.0 (2024–2025)' },
  { id: 'part-4', label: 'Part 04: Gemini 2.5 (2025)' },
  { id: 'part-5', label: 'Part 05: Gemini 3 (2025)' },
  { id: 'part-6', label: 'Part 06: Gemini 3.1 (2026)' },
  { id: 'part-7', label: 'Part 07: Gemini 3.5 (2026)' },
  { id: 'part-8', label: 'Part 08: Gemini 3.6–3.8 (2026)' },
  { id: 'part-9', label: 'Part 09: Gemini 4 (2026)' },
  { id: 'part-10', label: 'Part 10: Specialized & Live' },
  { id: 'summary-matrix', label: '52-Model Evolution Matrix' },
  { id: 'final-chapter', label: 'Final Chapter: The Future' },
];

const SectionCard: React.FC<{
  id: string;
  badge?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ id, badge, title, subtitle, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 24, scale: 0.985 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
    className="glass-panel rounded-3xl p-5 sm:p-8 scroll-mt-24 border border-blue-400/20 hover:border-blue-400/40 transition-colors"
  >
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-mono mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-xl sm:text-3xl font-extrabold text-blue-300 mb-1.5 leading-snug">{title}</h2>
    {subtitle && <p className="text-xs sm:text-sm text-purple-300 font-semibold mb-4">{subtitle}</p>}
    <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">{children}</div>
  </motion.section>
);

const ModelGrid: React.FC<{ items: GeminiModelItem[] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="grid sm:grid-cols-2 gap-3 pt-1">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <motion.button
            key={item.name}
            type="button"
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => setOpenIdx(isOpen ? null : idx)}
            className={`text-left p-4 rounded-2xl border transition ${
              isOpen
                ? 'bg-blue-500/10 border-blue-400/50 shadow-lg'
                : 'bg-cosmos-800/60 border-white/5 hover:border-blue-400/30'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <span className="font-bold text-blue-300 text-sm sm:text-base leading-snug">{item.name}</span>
              <span className="text-[11px] font-mono text-slate-400 shrink-0 pt-0.5">
                {isOpen ? 'Hide' : 'Key Details'}
              </span>
            </div>
            <div className="text-[11px] font-mono text-purple-300 mb-2">Release: {item.release}</div>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.overview}</div>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-emerald-300 leading-relaxed">
                    <strong>Key Details:</strong> {item.details}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
};

const matrixRows: [string, string, string, string][] = [
  ['part-1', 'Gemini 1.0 (01–04)', 'Dec 2023 – Feb 2024', 'Native multimodality (Nano, Pro, Pro Vision, Ultra) — retired'],
  ['part-2', 'Gemini 1.5 (05–07)', 'Feb – Late 2024', 'MoE architecture, 1M–2M context & Flash tier — retired'],
  ['part-3', 'Gemini 2.0 (08–10)', 'Dec 2024 – Feb 2025', 'Agentic era, Multimodal Live API & Flash-Lite — retired'],
  ['part-4', 'Gemini 2.5 (11–16)', 'Mar – Dec 2025', 'Native thinking, Deep Think, Nano Banana & Computer Use'],
  ['part-5', 'Gemini 3.0 (17–20)', 'Nov – Late 2025', 'Upgraded sparse MoE, 1M/64K, Deep Think & Nano Banana Pro'],
  ['part-6', 'Gemini 3.1 (21–26)', 'Early 2026', 'Sharper reasoning, Nano Banana 2, Flash Live & Flash TTS'],
  ['part-7', 'Gemini 3.5–3.8 (27–39)', 'May – Sep 2026', 'Built-in computer use, Cyber variants, Live Translate & TTS'],
  ['part-9', 'Gemini 4 (40–44)', 'Oct – Dec 2026', 'Element naming (Argon, Carbon, Hydrogen, Neon, Helium) & 1M long decode'],
  ['part-10', 'Specialized 2026 (45–52)', '2026', 'Live Duplex 1, Gemini 4 Live, Transcribe 1, Nano Banana 3 & Omni 1.2 Flash'],
];

export const GeminiEvolution: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="gemini-theme relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.16, 0.28, 0.16] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] rounded-full bg-gradient-to-tr from-[#4285f4]/25 via-[#9b72cb]/25 to-[#d96570]/20 blur-3xl"
      />

      <Link
        to="/top-ai"
        className="relative z-10 inline-flex items-center gap-2 text-blue-300 hover:underline mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-8 sm:mb-10 text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold mb-4">
          <Cpu className="w-3.5 h-3.5 animate-pulse" />
          COMPLETE 52-MODEL GUIDE (DEC 2023 – DEC 2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Google Gemini <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          Every single model from Gemini 1.0 Nano in 2023 to Gemini 4 Carbon, Helium, Live Duplex 1, Nano Banana 3, and Gemini Omni 1.2 Flash in 2026. Tap any model card to view its key details.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Gemini chapters (e.g. 2.5, 3.8, Gemini 4)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
          />
        </div>
      </motion.div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden -mx-4 px-4 mb-6 overflow-x-auto pb-2 flex gap-2 relative z-10">
        {filteredToc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 px-3 py-1.5 rounded-full glass-panel text-xs text-slate-300 hover:text-blue-300 whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-1 sticky top-24 glass-panel rounded-2xl p-4 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-3 px-2">
            Gemini Chapters
          </div>
          <nav className="space-y-1">
            {filteredToc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-blue-300 hover:bg-white/5 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-3 min-w-0 space-y-6 sm:space-y-8">
          <SectionCard
            id="part-1"
            badge="PART 01 • DEC 2023 – FEB 2024"
            title="The First Generation of Gemini"
            subtitle="Chapter 01: The Beginning of Google's Gemini AI"
          >
            <p>
              The first natively multimodal AI generation from Google, built from the ground up to understand text,
              images, audio, and video together. (All 1.0 models are now retired.)
            </p>
            <ModelGrid
              items={[
                {
                  name: '01. Gemini 1.0 Nano',
                  release: 'December 2023',
                  overview:
                    'The smallest and most efficient model in the 1.0 family, engineered specifically to run locally on mobile devices without requiring a cloud connection.',
                  details:
                    'Debuted on the Google Pixel 8 Pro to power offline features like Recorder summarization and Smart Reply in Gboard, prioritizing low latency, privacy, and minimal battery impact.',
                },
                {
                  name: '02. Gemini 1.0 Pro',
                  release: 'December 2023',
                  overview:
                    'The balanced, general-purpose workhorse of the 1.0 generation, replacing PaLM 2 across Google Bard (later renamed Gemini) and developer APIs.',
                  details:
                    'Designed to scale across a wide range of everyday text, coding, brainstorming, and summarization tasks with a strong balance of speed and reasoning quality.',
                },
                {
                  name: '03. Gemini 1.0 Pro Vision',
                  release: 'February 2024',
                  overview:
                    'A dedicated multimodal API endpoint for Gemini 1.0 Pro that enabled developers to combine text prompts with image and video inputs.',
                  details:
                    'Allowed applications to analyze charts, read text inside photos, describe scenes, and answer visual questions before unified multimodal endpoints became standard in 1.5.',
                },
                {
                  name: '04. Gemini 1.0 Ultra',
                  release: 'February 2024',
                  overview:
                    'The largest and most capable flagship model of the original 1.0 generation, powering the initial launch of Gemini Advanced.',
                  details:
                    'Built for highly complex tasks including nuanced reasoning, advanced coding, academic research, and multi-step instruction following.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-2"
            badge="PART 02 • FEB – LATE 2024"
            title="The Gemini 1.5 Generation"
            subtitle="Chapter 02: Long Context and Multimodal Intelligence"
          >
            <p>
              Introduced the Mixture-of-Experts (MoE) architecture, massive 1M–2M token context windows, and the fast
              &ldquo;Flash&rdquo; tier. (All 1.5 models are now retired.)
            </p>
            <ModelGrid
              items={[
                {
                  name: '05. Gemini 1.5 Pro',
                  release: 'February 2024',
                  overview:
                    'A breakthrough long-context flagship model that introduced a 1-million-token context window at launch (later expanded to 2 million tokens).',
                  details:
                    'Enabled users to upload entire codebases, hour-long videos, multi-hour audio files, or hundreds of pages of PDFs in a single prompt while maintaining high recall accuracy.',
                },
                {
                  name: '06. Gemini 1.5 Flash',
                  release: 'May 2024',
                  overview:
                    'The inaugural model in Google’s "Flash" tier—distilled from 1.5 Pro to deliver much faster response times and significantly lower operating costs.',
                  details:
                    'Retained native multimodality and a 1-million-token context window, making it ideal for high-frequency tasks like chat, data extraction, and captioning at scale.',
                },
                {
                  name: '07. Gemini 1.5 Flash-8B',
                  release: 'Late 2024',
                  overview:
                    'A compact, 8-billion-parameter variant of 1.5 Flash built for ultra-low-cost, high-throughput workloads.',
                  details:
                    'Tailored for lightweight tasks such as real-time classification, simple translation, and high-volume summarization where speed and minimal token cost mattered most.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-3"
            badge="PART 03 • DEC 2024 – FEB 2025"
            title="The Gemini 2.0 Generation"
            subtitle="Chapter 03: The Beginning of Agentic AI"
          >
            <p>
              Marked the shift into the &ldquo;agentic era,&rdquo; introducing the Multimodal Live API for real-time
              streaming and the budget &ldquo;Flash-Lite&rdquo; tier. (All 2.0 models are now retired.)
            </p>
            <ModelGrid
              items={[
                {
                  name: '08. Gemini 2.0 Flash',
                  release: 'Dec 2024 (Exp) / Feb 2025 (GA)',
                  overview:
                    'The fast, agent-ready default workhorse of the 2.0 generation, outperforming 1.5 Pro on many benchmarks at twice the speed.',
                  details:
                    'Introduced native tool use, Google Search grounding, and support for the Multimodal Live API for real-time audio and video streaming.',
                },
                {
                  name: '09. Gemini 2.0 Pro',
                  release: 'February 2025',
                  overview:
                    'The higher-capability experimental/pro tier of the 2.0 family, designed for complex coding, world knowledge, and demanding prompts.',
                  details:
                    'Featured a 2-million-token context window and stronger performance on multi-step software engineering and analytical tasks.',
                },
                {
                  name: '10. Gemini 2.0 Flash-Lite',
                  release: 'February 2025',
                  overview:
                    'The first model in the "Flash-Lite" tier, succeeding 1.5 Flash-8B as Google’s most cost-efficient option.',
                  details:
                    'Delivered higher quality than 1.5 Flash at the same speed and lower cost, built for massive-scale developer pipelines.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-4"
            badge="PART 04 • MAR – DEC 2025"
            title="The Gemini 2.5 Generation"
            subtitle="Chapter 04: Advanced Reasoning and Multimodal Capabilities"
          >
            <p>
              Introduced native &ldquo;thinking&rdquo; (internal chain-of-thought reasoning before answering), Deep Think
              mode, native image generation, and Computer Use.
            </p>
            <ModelGrid
              items={[
                {
                  name: '11. Gemini 2.5 Pro',
                  release: 'March 2025',
                  overview:
                    'Google’s first flagship "thinking" model, capable of reasoning through complex problems step-by-step before producing a final answer.',
                  details:
                    'Excelled at competitive coding, math, science, and large repository analysis, and later introduced an enhanced "Deep Think" mode for the hardest reasoning challenges.',
                },
                {
                  name: '12. Gemini 2.5 Flash',
                  release: 'April 2025',
                  overview:
                    'A fast, hybrid reasoning model that allowed developers to control a "thinking budget"—dialing reasoning depth up or down per call.',
                  details:
                    'Balanced low latency and affordability with strong coding and multimodal reasoning for everyday production apps.',
                },
                {
                  name: '13. Gemini 2.5 Flash-Lite',
                  release: 'June 2025',
                  overview:
                    'The high-throughput, lowest-cost model in the 2.5 lineup with optional lightweight thinking capabilities.',
                  details:
                    'Optimized for latency-sensitive tasks like routing, structured extraction, and real-time classification at scale.',
                },
                {
                  name: '14. Gemini 2.5 Flash Image (Nano Banana)',
                  release: 'August 2025',
                  overview:
                    'A specialized native image generation and conversational editing model built on the 2.5 Flash architecture.',
                  details:
                    'Enabled consistent character preservation, targeted local edits via natural language, and multi-image blending directly inside the model.',
                },
                {
                  name: '15. Gemini 2.5 Computer Use',
                  release: 'October 2025',
                  overview:
                    'A specialized preview model trained to visually inspect graphical user interfaces (GUIs) and operate web browsers or apps.',
                  details:
                    'Could click buttons, type text, scroll, and navigate multi-step web workflows autonomously by reading screenshots.',
                },
                {
                  name: '16. Gemini Live 2.5 Flash Native Audio',
                  release: 'December 2025',
                  overview:
                    'A dedicated real-time audio streaming model that processed and generated speech natively without an intermediate text-to-speech layer.',
                  details:
                    'Delivered more natural tone, emotional inflection, lower latency, and smoother conversational interruptions.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-5"
            badge="PART 05 • NOV – LATE 2025"
            title="The Gemini 3 Generation"
            subtitle="Chapter 05: The Next Era of Intelligent AI"
          >
            <p>
              A major generational leap built on an upgraded sparse MoE architecture, expanding reasoning, native image
              quality, and real-time voice/TTS models.
            </p>
            <ModelGrid
              items={[
                {
                  name: '17. Gemini 3 Pro',
                  release: 'November 2025',
                  overview:
                    'The foundational flagship reasoning model of the Gemini 3 generation, featuring a 1M-token input window and 64K-token output limit.',
                  details:
                    'Brought major gains in software engineering, multimodal understanding, and configurable thinking levels (low, medium, high).',
                },
                {
                  name: '18. Gemini 3 Flash',
                  release: 'December 2025',
                  overview:
                    'The fast, high-efficiency workhorse of the 3.0 series, combining Pro-level intelligence from prior generations with Flash speed.',
                  details:
                    'Served as the default engine for rapid everyday queries, coding assistance, and high-volume agentic tool calling.',
                },
                {
                  name: '19. Gemini 3 Deep Think',
                  release: 'Late 2025',
                  overview:
                    'An extended-reasoning variant of Gemini 3 engineered to spend significantly more compute exploring multiple solution paths.',
                  details:
                    'Targeted frontier math, theoretical science, algorithmic competitions, and complex architectural debugging.',
                },
                {
                  name: '20. Gemini 3 Pro Image (Nano Banana Pro)',
                  release: 'Late 2025',
                  overview:
                    'A high-fidelity native image generation and editing model built on Gemini 3 Pro.',
                  details:
                    'Improved photorealism, complex typography rendering inside images, and fine-grained composition control for design workflows.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-6"
            badge="PART 06 • EARLY 2026"
            title="The Gemini 3.1 Generation"
            subtitle="Chapter 06: Advanced Intelligence, Image Generation and Real-Time Communication"
          >
            <ModelGrid
              items={[
                {
                  name: '21. Gemini 3.1 Pro',
                  release: 'Early 2026 (Feb–Jun 2026)',
                  overview:
                    'A refined upgrade to 3 Pro with sharper multi-step reasoning, better instruction adherence, and stronger long-context reliability.',
                  details:
                    'Became the go-to 3.x model for enterprise knowledge work, deep code refactoring, and complex document synthesis.',
                },
                {
                  name: '22. Gemini 3.1 Flash-Lite',
                  release: 'Early 2026',
                  overview:
                    'The lightweight, budget-friendly tier of the 3.1 release.',
                  details:
                    'Built for ultra-fast API responses, simple automation, and high-concurrency workloads where token cost is the primary constraint.',
                },
                {
                  name: '23. Gemini 3.1 Flash Image (Nano Banana 2)',
                  release: 'Early 2026',
                  overview:
                    'The second-generation fast native image model, bringing major upgrades in speed, prompt adherence, and editing accuracy.',
                  details:
                    'Widely used for rapid visual iteration, marketing graphics, and multi-turn photo editing.',
                },
                {
                  name: '24. Gemini 3.1 Flash-Lite Image (Nano Banana 2 Lite)',
                  release: 'Early 2026',
                  overview:
                    'An ultra-fast, lower-cost variant of Nano Banana 2.',
                  details:
                    'Designed for high-volume image generation pipelines, thumbnails, and real-time visual previews.',
                },
                {
                  name: '25. Gemini 3.1 Flash Live',
                  release: 'Early 2026',
                  overview:
                    'Real-time conversational voice and video model for the 3.1 generation.',
                  details:
                    'Improved low-latency audio/video streaming, camera/screen understanding, and multilingual responsiveness.',
                },
                {
                  name: '26. Gemini 3.1 Flash TTS',
                  release: 'Early 2026',
                  overview:
                    'A dedicated text-to-speech (TTS) synthesis model in the 3.1 family.',
                  details:
                    'Produced expressive, natural-sounding speech with control over pacing, tone, and style for narration and voice apps.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-7"
            badge="PART 07 • MAY – JUL 2026"
            title="The Gemini 3.5 Generation"
            subtitle="Chapter 07: Specialized Intelligence and AI Processing"
          >
            <p>
              Rapid, focused Flash iterations introducing built-in computer use, cybersecurity defense variants, live
              translation, and stronger agentic coding.
            </p>
            <ModelGrid
              items={[
                {
                  name: '27. Gemini 3.5 Flash',
                  release: 'May–Jul 2026',
                  overview:
                    'A major mid-cycle Flash upgrade that integrated native computer use and stronger agentic execution directly into the core fast model.',
                  details:
                    'Improved multi-step tool orchestration and visual UI reasoning without sacrificing Flash-tier speed.',
                },
                {
                  name: '28. Gemini 3.5 Flash-Lite',
                  release: 'May–Jul 2026',
                  overview:
                    'The ultra-fast, lowest-cost execution model of the 3.5 series, still widely used as a high-throughput routing and lightweight model.',
                  details:
                    'Supports a 1M-token input window and 64K-token output while minimizing latency and cost for massive-scale deployments.',
                },
                {
                  name: '29. Gemini 3.5 Flash Cyber',
                  release: 'May–Jul 2026',
                  overview:
                    'A specialized cybersecurity defense variant of 3.5 Flash.',
                  details:
                    'Tuned for vulnerability analysis, threat detection, log triage, and defensive security workflows.',
                },
                {
                  name: '30. Gemini 3.5 Transcribe',
                  release: 'May–Jul 2026',
                  overview:
                    'A dedicated speech-to-text transcription model.',
                  details:
                    'Optimized for high-accuracy transcription across accents, noisy environments, technical terminology, and multi-speaker audio.',
                },
                {
                  name: '31. Gemini 3.5 Live Translate',
                  release: 'May–Jul 2026',
                  overview:
                    'A real-time speech-to-speech translation model.',
                  details:
                    'Enabled near-instantaneous multilingual conversations while preserving speaker intent and natural cadence.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-8"
            badge="PART 08 • JUL – SEP 2026"
            title="The Gemini 3.6, 3.7 and 3.8 Generations"
            subtitle="Chapter 08: Expanding AI Intelligence and Specialized Capabilities"
          >
            <ModelGrid
              items={[
                {
                  name: '32. Gemini 3.6 Flash',
                  release: 'July 2026',
                  overview:
                    'An efficiency-focused Flash iteration that delivered higher reasoning quality per token.',
                  details:
                    'Strengthened agentic planning and reduced unnecessary token overhead in multi-turn developer workflows.',
                },
                {
                  name: '33. Gemini 3.7 Flash',
                  release: 'August 2026',
                  overview:
                    'A targeted upgrade centered on software engineering, web development, and core logical reasoning.',
                  details:
                    'Improved full-stack code generation, debugging accuracy, and UI/frontend layout creation.',
                },
                {
                  name: '34. Gemini 3.8 Flash',
                  release: 'September 2026',
                  overview:
                    'The peak general-purpose workhorse of the Gemini 3.x era.',
                  details:
                    'Combined the cumulative gains of 3.5–3.7 into a highly reliable, fast model for everyday apps, coding, and autonomous agents.',
                },
                {
                  name: '35. Gemini 3.8 Flash Cyber',
                  release: 'September 2026',
                  overview:
                    'The upgraded cybersecurity variant built on the 3.8 Flash backbone.',
                  details:
                    'Enhanced automated security auditing, code vulnerability scanning, and incident response support.',
                },
                {
                  name: '36. Gemini 3.8 Live',
                  release: 'September 2026',
                  overview:
                    'The 3.8-generation real-time audio and video model.',
                  details:
                    'Offered smoother real-time voice/camera interaction and stronger tool integration during live sessions.',
                },
                {
                  name: '37. Gemini 3.8 Live Extended Thinking',
                  release: 'September 2026',
                  overview:
                    'A specialized live-interaction variant capable of deeper background reasoning during real-time conversations.',
                  details:
                    'Allowed users to ask complex analytical or technical questions over voice while maintaining conversational flow.',
                },
                {
                  name: '38. Gemini 3.8 Flash TTS',
                  release: 'September 2026',
                  overview:
                    'Upgraded text-to-speech synthesis model with higher acoustic fidelity and more natural emotional range.',
                  details:
                    'Built for studio-grade narration, audiobooks, podcasts, and conversational assistants.',
                },
                {
                  name: '39. Gemini 3.8 Flash-Lite TTS',
                  release: 'September 2026',
                  overview:
                    'A lightweight, ultra-low-latency text-to-speech model.',
                  details:
                    'Engineered for real-time voice interfaces, notifications, and high-volume audio generation at minimal cost.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-9"
            badge="PART 09 • OCT – DEC 2026"
            title="The Gemini 4 Generation"
            subtitle="Chapter 09: The Next Generation of AI Architecture"
          >
            <p>
              Google&apos;s current frontier generation, shifting to periodic-table element names and expanding maximum
              output from 64K up to <strong className="text-white">1M tokens (long decode)</strong>.
            </p>
            <ModelGrid
              items={[
                {
                  name: '40. Gemini 4 Argon (plus Cyber-Permissive)',
                  release: 'October 2026',
                  overview:
                    'The inaugural release of the Gemini 4 generation, introducing the 1-million-token long-decode output capability.',
                  details:
                    'Established the new periodic-table naming architecture and frontier reasoning baseline before being superseded by Carbon and Neon.',
                },
                {
                  name: '41. Gemini 4 Carbon (plus Cyber-Permissive)',
                  release: 'November 2026',
                  overview:
                    'Google’s strongest flagship reasoning model for the most demanding intellectual and technical work.',
                  details:
                    'Excels at complex software engineering, scientific research, deep mathematical reasoning, and advanced cybersecurity, with 1M input and up to 1M long-decode output.',
                },
                {
                  name: '42. Gemini 4 Hydrogen',
                  release: 'November 2026',
                  overview:
                    'The initial speed-and-efficiency tier of the Gemini 4 lineup, built for fast everyday coding and agentic workflows.',
                  details:
                    'Delivered Gemini 4 intelligence at high speed before being succeeded in the Gemini App by Gemini Helium in December 2026.',
                },
                {
                  name: '43. Gemini 4 Neon (plus Cyber-Permissive)',
                  release: 'November 2026',
                  overview:
                    'A frontier-intelligence model optimized for faster task completion across software engineering, analysis, and knowledge work.',
                  details:
                    'Bridges the gap between Carbon’s deepest reasoning and Helium’s speed, offering 1M input and up to 1M long-decode output.',
                },
                {
                  name: '44. Gemini Helium (plus Cyber-Permissive)',
                  release: 'December 2026',
                  overview:
                    'Google’s latest fast, everyday Gemini model (replacing Hydrogen in the Gemini App across Free, AI Plus, Pro, and Ultra plans).',
                  details:
                    'Engineered for high-volume workloads, rapid chat/task mode, and orchestrating parallel subagents with 1M input and long-decode output.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-10"
            badge="PART 10 • 2026 SPECIALIZED SYSTEMS"
            title="Current Specialized Audio, Image &amp; Video Models"
            subtitle="Chapter 10: Beyond Traditional AI Models"
          >
            <p>
              Dedicated standalone models powering real-time interaction and native media generation alongside the core
              Gemini 4 lineup.
            </p>
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  A. Lightweight &amp; Live AI Systems
                </h3>
                <ModelGrid
                  items={[
                    {
                      name: '45. Gemini Live 1',
                      release: '2026',
                      overview: 'A dedicated real-time conversational audio and video model.',
                      details:
                        'Powers responsive, low-latency voice chats, screen sharing, and live camera discussions across web and mobile.',
                    },
                    {
                      name: '46. Gemini Live Duplex 1',
                      release: '2026',
                      overview: 'A full-duplex real-time audio and video model.',
                      details:
                        'Supports natural "barge-in" (simultaneous listening and speaking), allowing users to interrupt or redirect the AI mid-sentence just like a human conversation.',
                    },
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  B. Gemini 4 Live Intelligence
                </h3>
                <ModelGrid
                  items={[
                    {
                      name: '47. Gemini 4 Live',
                      release: 'December 2026',
                      overview: 'The next-generation live voice and video model built on the Gemini 4 architecture.',
                      details:
                        'Combines Gemini 4’s stronger reasoning and tool use with real-time multimodal streaming across 70+ languages.',
                    },
                    {
                      name: '48. Gemini 4 Live Translate',
                      release: 'December 2026',
                      overview: 'Next-generation real-time speech translation powered by Gemini 4.',
                      details:
                        'Delivers higher accuracy, lower latency, and better idiom and context preservation during live cross-language conversations.',
                    },
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  C. Speech &amp; Audio Intelligence
                </h3>
                <ModelGrid
                  items={[
                    {
                      name: '49. Gemini Transcribe 1',
                      release: '2026',
                      overview: 'A standalone, production-grade audio transcription model.',
                      details:
                        'Built for long-form meetings, lectures, interviews, and media subtitling with high word-level accuracy.',
                    },
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  D. Next-Generation Image Generation
                </h3>
                <ModelGrid
                  items={[
                    {
                      name: '50. Nano Banana 2.1',
                      release: 'October 2026',
                      overview: 'An upgraded native image generation and editing model, bridging Nano Banana 2 and Nano Banana 3.',
                      details:
                        'Enhanced lighting realism, text rendering, and multi-turn editing consistency after succeeding the retired Imagen 2/3/4 line.',
                    },
                    {
                      name: '51. Nano Banana 3',
                      release: 'December 2026',
                      overview: 'Google’s state-of-the-art native image generation and editing model.',
                      details:
                        'Supports text-to-image, precise image+text editing, and multi-image composition and style transfer with studio-level fidelity.',
                    },
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  E. Unified Multimodal Video Intelligence
                </h3>
                <ModelGrid
                  items={[
                    {
                      name: '52. Gemini Omni 1.2 Flash',
                      release: '2026',
                      overview: 'Google’s native video generation model, succeeding the retired Veo 2.0, Veo 3.0, and Veo 3.1 models.',
                      details:
                        'Generates high-definition video with synchronized audio cues, supports extending clips, interpolating between first and last frames, and using reference images for visual consistency.',
                    },
                  ]}
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard id="summary-matrix" badge="Quick Reference" title="52-Model Evolution Matrix (2023–2026)">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-blue-300">
                    <th className="py-2.5 pr-3">Generation</th>
                    <th className="py-2.5 pr-3">Timeline</th>
                    <th className="py-2.5">Key Breakthroughs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {matrixRows.map(([id, gen, period, focus]) => (
                    <tr key={id} className="hover:bg-white/5 transition">
                      <td className="py-2.5 pr-3 font-semibold">
                        <a href={`#${id}`} className="text-blue-300 hover:underline">
                          {gen}
                        </a>
                      </td>
                      <td className="py-2.5 pr-3 text-slate-400 whitespace-nowrap">{period}</td>
                      <td className="py-2.5 text-slate-300">{focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          <SectionCard
            id="final-chapter"
            badge="FINAL CHAPTER • 2026 & BEYOND"
            title="The Future of Google Gemini AI"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'The Evolution of Gemini Intelligence',
                'The Future of Multimodal AI',
                'Advanced Reasoning and Agentic AI',
                'Real-Time Voice and Video Intelligence',
                'The Future of AI Image and Video Generation',
                'Unified AI Assistants',
                'The Next Era of Artificial General Intelligence',
              ].map((topic, idx) => (
                <div
                  key={topic}
                  className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5 flex items-center gap-3"
                >
                  <Sparkles className="w-4 h-4 text-blue-300 shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    {idx + 1}. {topic}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <a
                href="https://deepmind.google/technologies/gemini/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-blue-300 hover:underline"
              >
                Official Google DeepMind Gemini Page <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
