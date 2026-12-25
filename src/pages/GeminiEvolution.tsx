import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ArrowLeft, Search, Sparkles, ExternalLink } from 'lucide-react';

interface GeminiModelItem {
  name: string;
  release: string;
  role: string;
  architecture: string;
  useCases: string;
  significance: string;
}

const toc = [
  { id: 'overview', label: 'Overview & 6 Eras' },
  { id: 'part-1', label: 'Part 01: Gemini 1.0 (2023–2024)' },
  { id: 'part-2', label: 'Part 02: Gemini 1.5 (2024)' },
  { id: 'part-3', label: 'Part 03: Gemini 2.0 (2024–2025)' },
  { id: 'part-4', label: 'Part 04: Gemini 2.5 (2025)' },
  { id: 'part-5', label: 'Part 05: Gemini 3.0 (2025)' },
  { id: 'part-6', label: 'Part 06: Gemini 3.1 (2026)' },
  { id: 'part-7', label: 'Part 07: Gemini 3.5 (2026)' },
  { id: 'part-8', label: 'Part 08: Gemini 3.6–3.8 (2026)' },
  { id: 'part-9', label: 'Part 09: Gemini 4 (2026)' },
  { id: 'part-10', label: 'Part 10: Specialized 2026' },
  { id: 'ecosystem', label: 'Companion Ecosystem' },
  { id: 'summary-matrix', label: '52-Model Evolution Matrix' },
  { id: 'final-chapter', label: 'Final Chapter: The Future' },
];

const SectionCard: React.FC<{
  id: string;
  badge?: string;
  status?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ id, badge, status, title, subtitle, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 24, scale: 0.985 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
    className="glass-panel rounded-3xl p-5 sm:p-8 scroll-mt-24 border border-blue-400/20 hover:border-blue-400/40 transition-colors"
  >
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {badge && (
        <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-mono">
          {badge}
        </span>
      )}
      {status && (
        <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">
          Status: {status}
        </span>
      )}
    </div>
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
                {isOpen ? 'Hide' : 'Details'}
              </span>
            </div>
            <div className="text-[11px] font-mono text-purple-300 mb-1.5">
              {item.release} • {item.role}
            </div>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.architecture}</div>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-1.5 text-xs leading-relaxed">
                    <div className="text-emerald-300">
                      <strong>Ideal Use Cases:</strong> {item.useCases}
                    </div>
                    <div className="text-blue-200">
                      <strong>Historical Significance:</strong> {item.significance}
                    </div>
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
  ['part-1', 'Gemini 1.0 (01–04)', 'Dec 2023 – Feb 2024', 'Native multimodality & on-device Nano (Retired)'],
  ['part-2', 'Gemini 1.5 (05–07)', 'Feb – Late 2024', 'MoE architecture, 1M–2M context & Flash tier (Retired)'],
  ['part-3', 'Gemini 2.0 (08–10)', 'Dec 2024 – Feb 2025', 'Agentic era, Multimodal Live API & Flash-Lite (Retired)'],
  ['part-4', 'Gemini 2.5 (11–16)', 'Mar – Dec 2025', 'Native thinking, Deep Think, Computer Use & Nano Banana'],
  ['part-5', 'Gemini 3.0 (17–20)', 'Nov – Late 2025', 'Sparse MoE scaling, 1M/64K, Deep Think & Nano Banana Pro'],
  ['part-6', 'Gemini 3.1 (21–26)', 'Early 2026', 'Sharper reasoning, Nano Banana 2, Flash Live & Flash TTS'],
  ['part-7', 'Gemini 3.5–3.8 (27–39)', 'May – Sep 2026', 'Built-in computer use, Cyber variants, Live Translate & TTS'],
  ['part-9', 'Gemini 4 (40–44)', 'Oct – Dec 2026', 'Periodic-table naming (Argon, Carbon, Hydrogen, Neon, Helium) & 1M long decode'],
  ['part-10', 'Specialized 2026 (45–52)', '2026', 'Live Duplex 1, Gemini 4 Live, Transcribe 1, Nano Banana 3 & Omni 1.2 Flash'],
];

export const GeminiEvolution: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="gemini-theme relative overflow-x-clip max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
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
          THE COMPLETE GOOGLE GEMINI ENCYCLOPEDIA (DEC 2023 – DEC 2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Google Gemini <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          All 52 models from Gemini 1.0 Nano (2023) to Gemini 4 Carbon, Helium, Live Duplex 1, Nano Banana 3, and Omni 1.2 Flash (2026). Tap any model card to inspect its use cases and historical significance.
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
      <div className="lg:hidden sticky top-16 z-30 -mx-4 px-4 py-2 mb-6 overflow-x-auto flex gap-2 backdrop-blur-md">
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
            id="overview"
            badge="OVERVIEW • 2023–2026"
            title="The Evolution of Google Gemini"
          >
            <p>
              Google Gemini is Google&apos;s flagship family of <strong className="text-white">natively multimodal AI models</strong>.
              Unlike legacy systems that stitched together separate vision, audio, and text models, Gemini was architected
              from day one to process text, code, images, audio, video, and documents within a single unified framework.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {[
                ['Era 1 (1.0)', 'Native multimodality and on-device Nano deployment.'],
                ['Era 2 (1.5)', 'Mixture-of-Experts (MoE), 1M–2M context windows, Flash tier.'],
                ['Era 3 (2.0)', 'Agentic workflows, Multimodal Live API, Flash-Lite tier.'],
                ['Era 4 (2.5)', 'Native "thinking" (chain-of-thought), Computer Use, Nano Banana.'],
                ['Era 5 (3.x)', 'Sparse MoE scaling, rapid Flash (3.0–3.8), Cyber defense, TTS/Live/Transcribe.'],
                ['Era 6 (4.0)', 'Periodic-table naming (Argon, Carbon, Hydrogen, Neon, Helium), 1M long-decode & full-duplex live.'],
              ].map(([era, desc]) => (
                <div key={era} className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                  <div className="font-bold text-blue-300 text-sm mb-1">{era}</div>
                  <div className="text-xs text-slate-300 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="part-1"
            badge="PART 01 • DEC 2023 – FEB 2024"
            status="Retired"
            title="Generation 1: Gemini 1.0 Family"
            subtitle="Chapter 01: Native Multimodality & Cross-Device Scaling"
          >
            <ModelGrid
              items={[
                {
                  name: '01. Gemini 1.0 Nano',
                  release: 'December 2023',
                  role: 'On-device edge AI model',
                  architecture:
                    'Engineered with a compact footprint to run entirely offline on smartphone hardware without cloud round-trips.',
                  useCases: 'Offline audio summarization in Pixel Recorder, Smart Reply in Gboard, and privacy-sensitive mobile text processing.',
                  significance: 'Proved that a member of a frontier AI family could be scaled down to run locally on consumer phones (Pixel 8 Pro).',
                },
                {
                  name: '02. Gemini 1.0 Pro',
                  release: 'December 2023',
                  role: 'Balanced general-purpose cloud workhorse',
                  architecture:
                    'Replaced PaLM 2 as the core engine behind Google Bard (soon rebranded to Gemini) and the initial Gemini API.',
                  useCases: 'Everyday writing, brainstorming, Q&A, basic coding, and general-purpose developer applications.',
                  significance: 'Served as the first widely accessible Gemini model for both consumers and developers worldwide.',
                },
                {
                  name: '03. Gemini 1.0 Pro Vision',
                  release: 'February 2024',
                  role: 'Dedicated multimodal vision-and-text API endpoint',
                  architecture:
                    'Accepted combined text, image, and short video inputs to perform visual reasoning, OCR, and chart analysis.',
                  useCases: 'Describing photos, extracting structured data from receipts or slides, and answering visual questions in apps.',
                  significance: 'Bridged the gap for developers needing visual input before unified multimodal endpoints became default in Gemini 1.5.',
                },
                {
                  name: '04. Gemini 1.0 Ultra',
                  release: 'February 2024',
                  role: 'First-generation flagship reasoning model',
                  architecture:
                    'The largest model in the 1.0 lineup, built for nuanced comprehension, complex coding, and multi-step instructions.',
                  useCases: 'Deep research assistance, advanced programming help, and complex creative or analytical writing via Gemini Advanced.',
                  significance: 'Launched Google’s premium AI tier and set the original high-water mark for Gemini’s reasoning capabilities.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-2"
            badge="PART 02 • FEB – LATE 2024"
            status="Retired"
            title="Generation 2: Gemini 1.5 Family"
            subtitle="Chapter 02: Mixture-of-Experts (MoE), Massive Long Context & The Flash Tier"
          >
            <ModelGrid
              items={[
                {
                  name: '05. Gemini 1.5 Pro',
                  release: 'February 2024',
                  role: 'Flagship long-context multimodal model',
                  architecture:
                    'Adopted a Mixture-of-Experts (MoE) design and introduced a 1-million-token context window (later expanded to 2M).',
                  useCases: 'Analyzing entire code repositories, hour-long videos, multi-hour audio recordings, and hundreds of pages of legal/academic PDFs.',
                  significance: 'Redefined what "long context" meant in AI, making needle-in-a-haystack retrieval across huge files practical.',
                },
                {
                  name: '06. Gemini 1.5 Flash',
                  release: 'May 2024',
                  role: 'High-speed, cost-efficient multimodal model',
                  architecture:
                    'Distilled from 1.5 Pro to deliver much lower latency and API cost while preserving the 1-million-token context window.',
                  useCases: 'High-volume chatbots, real-time summarization, document extraction, and video/image captioning at scale.',
                  significance: 'Established the "Flash" tier, which became the backbone of Google’s high-throughput developer ecosystem.',
                },
                {
                  name: '07. Gemini 1.5 Flash-8B',
                  release: 'Late 2024',
                  role: 'Ultra-low-cost, compact 8B-parameter model',
                  architecture:
                    'Stripped-down parameter footprint tuned for maximum throughput and minimal per-token pricing.',
                  useCases: 'High-frequency classification, simple translation, sentiment tagging, and lightweight batch processing.',
                  significance: 'Demonstrated strong small-model efficiency and paved the way for the dedicated "Flash-Lite" tier in Gemini 2.0.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-3"
            badge="PART 03 • DEC 2024 – FEB 2025"
            status="Retired"
            title="Generation 3: Gemini 2.0 Family"
            subtitle="Chapter 03: The Agentic Era, Multimodal Live API & Flash-Lite"
          >
            <ModelGrid
              items={[
                {
                  name: '08. Gemini 2.0 Flash',
                  release: 'Dec 2024 (Exp) / Feb 2025 (GA)',
                  role: 'Fast, agent-ready default workhorse',
                  architecture:
                    'Outperformed 1.5 Pro on many benchmarks at twice the speed, adding native tool use, Search grounding, and the Multimodal Live API.',
                  useCases: 'Autonomous web/app agents, real-time voice assistants, and everyday consumer/developer workloads.',
                  significance: 'Officially ushered in Google’s "agentic era," shifting Gemini from a passive responder to an active tool user.',
                },
                {
                  name: '09. Gemini 2.0 Pro',
                  release: 'February 2025',
                  role: 'Higher-capability coding & world-knowledge model',
                  architecture:
                    'Paired a 2-million-token context window with stronger performance on complex software engineering and analysis.',
                  useCases: 'Multi-file code generation, technical architecture reviews, and demanding analytical prompts.',
                  significance: 'Served as the high-intelligence bridge between the 1.5 Pro era and the native "thinking" models of Gemini 2.5.',
                },
                {
                  name: '10. Gemini 2.0 Flash-Lite',
                  release: 'February 2025',
                  role: 'Entry-level, lowest-cost production model',
                  architecture:
                    'Replaced 1.5 Flash-8B, delivering better quality than 1.5 Flash at equal speed and lower cost.',
                  useCases: 'Massive-scale data pipelines, real-time routing, and budget-constrained developer deployments.',
                  significance: 'Formalized the "Flash-Lite" tier as a permanent pillar of the Gemini lineup.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-4"
            badge="PART 04 • MAR – DEC 2025"
            status="Mostly Deprecated / Retired"
            title="Generation 4: Gemini 2.5 Family"
            subtitle="Chapter 04: Native Thinking, Deep Think, Computer Use & Native Image Generation"
          >
            <ModelGrid
              items={[
                {
                  name: '11. Gemini 2.5 Pro',
                  release: 'March 2025',
                  role: 'First flagship native "thinking" model',
                  architecture:
                    'Built to reason step-by-step internally before answering; later gained an enhanced "Deep Think" mode for extended problem solving.',
                  useCases: 'Competitive programming, advanced math, scientific analysis, and complex multi-file codebase refactoring.',
                  significance: 'Marked the transition to native reasoning across Google’s flagship models.',
                },
                {
                  name: '12. Gemini 2.5 Flash',
                  release: 'April 2025',
                  role: 'Fast hybrid reasoning model',
                  architecture:
                    'Introduced a configurable "thinking budget," allowing developers to dial reasoning depth up or down per request.',
                  useCases: 'Production web apps needing a balance of low latency, affordable pricing, and reliable multi-step logic.',
                  significance: 'Brought controllable reasoning to the fast, everyday Flash tier.',
                },
                {
                  name: '13. Gemini 2.5 Flash-Lite',
                  release: 'June 2025',
                  role: 'High-throughput, low-cost reasoning model',
                  architecture:
                    'Combined Flash-Lite speed and pricing with optional lightweight thinking for structured tasks.',
                  useCases: 'High-concurrency API routing, JSON extraction, and rapid classification.',
                  significance: 'Made reasoning accessible even at the lowest cost tier.',
                },
                {
                  name: '14. Gemini 2.5 Flash Image (Nano Banana)',
                  release: 'August 2025',
                  role: 'Native image generation & conversational editing',
                  architecture:
                    'Built directly on 2.5 Flash to generate and edit images through natural language while maintaining character and scene consistency.',
                  useCases: 'Targeted photo edits, multi-image blending, product mockups, and iterative visual storytelling.',
                  significance: 'Launched the "Nano Banana" image line, merging multimodal understanding with native image output.',
                },
                {
                  name: '15. Gemini 2.5 Computer Use',
                  release: 'October 2025',
                  role: 'Specialized GUI & browser automation model',
                  architecture:
                    'Trained to inspect screenshots and execute UI actions—clicking buttons, typing into forms, scrolling, and navigating multi-step web workflows.',
                  useCases: 'Automated QA testing, browser-based research agents, and repetitive web task automation.',
                  significance: 'Laid the groundwork for built-in computer use capabilities in the Gemini 3.5+ generations.',
                },
                {
                  name: '16. Gemini Live 2.5 Flash Native Audio',
                  release: 'December 2025',
                  role: 'Real-time native audio streaming model',
                  architecture:
                    'Processed and generated speech natively without converting through an intermediate text-to-speech pipeline.',
                  useCases: 'Natural voice assistants, live tutoring, and low-latency conversational customer support.',
                  significance: 'Delivered human-like inflection, emotional tone, and smoother conversational interruptions.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-5"
            badge="PART 05 • NOV – LATE 2025"
            status="Legacy / Superseded"
            title="Generation 5 (Part A): Gemini 3.0 Family"
            subtitle="Chapter 05: Sparse MoE Scaling & Configurable Thinking"
          >
            <ModelGrid
              items={[
                {
                  name: '17. Gemini 3 Pro',
                  release: 'November 2025',
                  role: 'Foundational flagship reasoning model of Gemini 3',
                  architecture:
                    'Sparse MoE architecture with a 1M-token input window, 64K-token output limit, and configurable thinking levels (low, medium, high).',
                  useCases: 'Enterprise software engineering, complex multimodal analysis, and deep research synthesis.',
                  significance: 'Set the architectural foundation for the entire 2026 Gemini 3.x ecosystem.',
                },
                {
                  name: '18. Gemini 3 Flash',
                  release: 'December 2025',
                  role: 'Fast, high-efficiency 3.0 workhorse',
                  architecture:
                    'Delivered Pro-level intelligence from prior generations at Flash latency and cost.',
                  useCases: 'Everyday coding, rapid agentic tool calling, and high-volume consumer/developer chat.',
                  significance: 'Proved that sparse MoE scaling could push frontier quality down into the fast tier.',
                },
                {
                  name: '19. Gemini 3 Deep Think',
                  release: 'Late 2025',
                  role: 'Extended-reasoning specialist model',
                  architecture:
                    'Allocated substantially more inference-time compute to explore, verify, and backtrack across multiple solution paths.',
                  useCases: 'Frontier mathematics, theoretical science, algorithmic competitions, and gnarly architectural debugging.',
                  significance: 'Pushed the ceiling of automated test-time reasoning before Gemini 4 Carbon.',
                },
                {
                  name: '20. Gemini 3 Pro Image (Nano Banana Pro)',
                  release: 'Late 2025',
                  role: 'High-fidelity native image generation & editing',
                  architecture:
                    'Built on Gemini 3 Pro for superior photorealism, accurate in-image typography, and complex layouts.',
                  useCases: 'Commercial design assets, posters, editorial graphics, and detailed multi-object compositions.',
                  significance: 'Elevated native image generation to professional design standards.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-6"
            badge="PART 06 • EARLY 2026"
            status="Legacy / Superseded"
            title="Generation 5 (Part B): Gemini 3.1 Family"
            subtitle="Chapter 06: Upgraded Reasoning, Nano Banana 2 & Dedicated Voice/TTS"
          >
            <ModelGrid
              items={[
                {
                  name: '21. Gemini 3.1 Pro',
                  release: 'Early 2026 (Feb–Jun 2026)',
                  role: 'Upgraded 3.x flagship reasoning model',
                  architecture:
                    'Refined multi-step reasoning, stricter instruction following, and higher long-context reliability than 3 Pro.',
                  useCases: 'Deep codebase refactoring, enterprise document synthesis, and complex knowledge work.',
                  significance: 'Served as the premier Pro-tier model throughout the first half of 2026.',
                },
                {
                  name: '22. Gemini 3.1 Flash-Lite',
                  release: 'Early 2026',
                  role: 'Lightweight, cost-optimized 3.1 tier',
                  architecture:
                    'Tuned for ultra-fast API responses and minimal token cost across simple automation pipelines.',
                  useCases: 'High-concurrency routing, simple Q&A, and lightweight background tasks.',
                  significance: 'Kept the budget tier aligned with 3.1 gains.',
                },
                {
                  name: '23. Gemini 3.1 Flash Image (Nano Banana 2)',
                  release: 'Early 2026',
                  role: 'Second-generation fast native image model',
                  architecture:
                    'Major leap in generation speed, prompt adherence, and multi-turn editing accuracy.',
                  useCases: 'Rapid visual prototyping, social/marketing graphics, and conversational photo editing.',
                  significance: 'Became the everyday workhorse for fast, high-quality image creation.',
                },
                {
                  name: '24. Gemini 3.1 Flash-Lite Image (Nano Banana 2 Lite)',
                  release: 'Early 2026',
                  role: 'Ultra-fast, lowest-cost image generation model',
                  architecture:
                    'Streamlined variant of Nano Banana 2 for high-volume visual pipelines.',
                  useCases: 'Bulk thumbnails, rapid visual previews, and cost-sensitive creative apps.',
                  significance: 'Made native image generation economical at massive scale.',
                },
                {
                  name: '25. Gemini 3.1 Flash Live',
                  release: 'Early 2026',
                  role: 'Real-time conversational voice & video model',
                  architecture:
                    'Upgraded low-latency audio/video streaming, camera/screen understanding, and multilingual responsiveness.',
                  useCases: 'Mobile live assistants, real-time visual troubleshooting, and interactive voice tutoring.',
                  significance: 'Strengthened Gemini Live’s multimodal speed.',
                },
                {
                  name: '26. Gemini 3.1 Flash TTS',
                  release: 'Early 2026',
                  role: 'Dedicated text-to-speech (TTS) synthesis model',
                  architecture:
                    'Generated expressive, natural-sounding speech with fine control over pacing, tone, and style.',
                  useCases: 'Video narration, accessibility readers, and custom voice applications.',
                  significance: 'Expanded the Gemini family into dedicated, controllable speech synthesis.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-7"
            badge="PART 07 • MAY – JUL 2026"
            status="Active (3.5 Flash-Lite) / Superseded by Gemini 4"
            title="Generation 6 (Part A): Gemini 3.5 Family"
            subtitle="Chapter 07: Built-in Computer Use, Cyber Defense & Live Translate"
          >
            <ModelGrid
              items={[
                {
                  name: '27. Gemini 3.5 Flash',
                  release: 'May–Jul 2026',
                  role: 'Mid-cycle Flash upgrade with built-in computer use',
                  architecture:
                    'Integrated native GUI/computer use and stronger agentic tool orchestration directly into the core Flash model.',
                  useCases: 'Autonomous browser workflows, multi-step developer agents, and fast multimodal reasoning.',
                  significance: 'Eliminated the need for a separate Computer Use preview model by baking it into Flash.',
                },
                {
                  name: '28. Gemini 3.5 Flash-Lite',
                  release: 'May–Jul 2026',
                  role: 'Ultra-fast, lowest-cost execution model (Active)',
                  architecture:
                    '1M-token input window, 64K-token output, engineered for maximum throughput and minimal latency.',
                  useCases: 'High-volume request routing, real-time extraction, and lightweight production workloads.',
                  significance: 'Remains Google’s go-to ultra-low-cost workhorse even alongside Gemini 4.',
                },
                {
                  name: '29. Gemini 3.5 Flash Cyber',
                  release: 'May–Jul 2026',
                  role: 'Specialized cybersecurity defense model',
                  architecture:
                    'Tuned specifically for defensive security tasks, vulnerability analysis, and threat triage.',
                  useCases: 'Security operations centers (SOCs), log analysis, patch verification, and automated code security reviews.',
                  significance: 'Introduced dedicated cybersecurity variants into the Gemini lineup.',
                },
                {
                  name: '30. Gemini 3.5 Transcribe',
                  release: 'May–Jul 2026',
                  role: 'Dedicated speech-to-text transcription model',
                  architecture:
                    'Optimized for high accuracy across accents, background noise, technical jargon, and multi-speaker audio.',
                  useCases: 'Meeting transcripts, lecture notes, call center logs, and media captioning.',
                  significance: 'Established a specialized transcription tier.',
                },
                {
                  name: '31. Gemini 3.5 Live Translate',
                  release: 'May–Jul 2026',
                  role: 'Real-time speech-to-speech translation model',
                  architecture:
                    'Performed near-instantaneous cross-language translation while preserving speaker intent and conversational cadence.',
                  useCases: 'Live international meetings, travel translation, and multilingual customer support.',
                  significance: 'Brought low-latency live translation directly into the Gemini model family.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-8"
            badge="PART 08 • JUL – SEP 2026"
            status="Superseded by Gemini 4 for frontier tasks"
            title="Generation 6 (Part B): Gemini 3.6, 3.7 &amp; 3.8"
            subtitle="Chapter 08: Rapid Flash Iterations, Extended Live Thinking & Studio TTS"
          >
            <ModelGrid
              items={[
                {
                  name: '32. Gemini 3.6 Flash',
                  release: 'July 2026',
                  role: 'Token-efficiency & agentic planning upgrade',
                  architecture:
                    'Delivered higher reasoning quality per token and reduced unnecessary verbosity in multi-turn tool loops.',
                  useCases: 'Long-running agentic pipelines where token efficiency directly impacts cost and speed.',
                  significance: 'Demonstrated rapid monthly iteration on Flash.',
                },
                {
                  name: '33. Gemini 3.7 Flash',
                  release: 'August 2026',
                  role: 'Software engineering & web development upgrade',
                  architecture:
                    'Targeted improvements in core logical reasoning, full-stack code generation, and frontend UI creation.',
                  useCases: 'IDE coding assistants, web app prototyping, and automated debugging.',
                  significance: 'Sharpened Gemini’s developer-focused edge ahead of 3.8 and Gemini 4.',
                },
                {
                  name: '34. Gemini 3.8 Flash',
                  release: 'September 2026',
                  role: 'Peak general-purpose workhorse of the 3.x era',
                  architecture:
                    'Consolidated the gains of 3.5–3.7 into a highly reliable, fast, agent-ready model.',
                  useCases: 'Everyday production apps, coding workflows, and autonomous multi-step agents.',
                  significance: 'Marked the pinnacle of the Gemini 3.x Flash line.',
                },
                {
                  name: '35. Gemini 3.8 Flash Cyber',
                  release: 'September 2026',
                  role: 'Upgraded cybersecurity defense variant',
                  architecture:
                    'Built on the 3.8 Flash backbone with stronger vulnerability scanning and incident response reasoning.',
                  useCases: 'Automated security auditing, threat hunting, and defensive infrastructure hardening.',
                  significance: 'Advanced Google’s specialized security models.',
                },
                {
                  name: '36. Gemini 3.8 Live',
                  release: 'September 2026',
                  role: '3.8-generation real-time audio & video model',
                  architecture:
                    'Improved live voice/camera responsiveness and tool execution during real-time conversations.',
                  useCases: 'Real-time visual assistance, live coaching, and interactive voice apps.',
                  significance: 'Refined live multimodal interaction before the Gemini 4 Live transition.',
                },
                {
                  name: '37. Gemini 3.8 Live Extended Thinking',
                  release: 'September 2026',
                  role: 'Real-time audio model with deeper reasoning',
                  architecture:
                    'Combined live voice interaction with extended analytical thinking for harder technical questions.',
                  useCases: 'Live coding pair-programming, complex math/science tutoring, and real-time technical troubleshooting.',
                  significance: 'Bridged the gap between fast voice chat and deep step-by-step reasoning.',
                },
                {
                  name: '38. Gemini 3.8 Flash TTS',
                  release: 'September 2026',
                  role: 'High-fidelity text-to-speech synthesis model',
                  architecture:
                    'Upgraded acoustic realism, natural pacing, and emotional expressiveness.',
                  useCases: 'Studio-grade narration, documentaries, audiobooks, and podcasts.',
                  significance: 'Set a new quality bar for Gemini voice output.',
                },
                {
                  name: '39. Gemini 3.8 Flash-Lite TTS',
                  release: 'September 2026',
                  role: 'Lightweight, ultra-low-latency TTS model',
                  architecture:
                    'Tuned for instant speech generation at minimal compute cost.',
                  useCases: 'Real-time voice UIs, alerts, and high-volume audio pipelines.',
                  significance: 'Paired low-latency TTS with Flash-Lite economics.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-9"
            badge="PART 09 • OCT – DEC 2026"
            status="Active Frontier Generation"
            title="Generation 7: Gemini 4 Family"
            subtitle="Chapter 09: Periodic-Table Naming & 1-Million-Token Long-Decode Output"
          >
            <ModelGrid
              items={[
                {
                  name: '40. Gemini 4 Argon (plus Cyber-Permissive)',
                  release: 'October 2026',
                  role: 'Inaugural Gemini 4 frontier model (Superseded)',
                  architecture:
                    'Introduced the periodic-table naming system and expanded maximum output from 64K up to 1M tokens (long decode).',
                  useCases: 'Massive single-pass outputs, full-repo generation, and exhaustive long-form analysis.',
                  significance: 'Launched the Gemini 4 era and broke the 64K output ceiling.',
                },
                {
                  name: '41. Gemini 4 Carbon (plus Cyber-Permissive)',
                  release: 'November 2026',
                  role: 'Google’s strongest flagship reasoning model',
                  architecture:
                    '1M-token input, 64K standard output (up to 1M long decode), with the deepest reasoning depth in the Gemini family.',
                  useCases: 'Complex software engineering, frontier science, advanced mathematics, and high-stakes cybersecurity defense.',
                  significance: 'Represents the peak of Google’s reasoning intelligence as of late 2026.',
                },
                {
                  name: '42. Gemini 4 Hydrogen',
                  release: 'November 2026',
                  role: 'Initial speed-and-efficiency tier of Gemini 4',
                  architecture:
                    'Delivered Gemini 4 intelligence with low latency for everyday coding and agentic workflows (1M input / long decode).',
                  useCases: 'Fast development loops, everyday chat, and agile tool-calling agents.',
                  significance: 'Served as the first fast Gemini 4 model before being succeeded in the Gemini App by Gemini Helium.',
                },
                {
                  name: '43. Gemini 4 Neon (plus Cyber-Permissive)',
                  release: 'November 2026',
                  role: 'Frontier intelligence optimized for faster completion',
                  architecture:
                    '1M-token input, 64K standard output (up to 1M long decode), balancing near-Carbon intelligence with quicker turnaround.',
                  useCases: 'Full-stack software engineering, complex knowledge work, and demanding everyday tasks where depth and speed matter.',
                  significance: 'Acts as the high-velocity frontier workhorse for Web and developer platforms.',
                },
                {
                  name: '44. Gemini Helium (plus Cyber-Permissive)',
                  release: 'December 2026',
                  role: 'Latest fast, everyday Gemini model (replaces Hydrogen)',
                  architecture:
                    '1M-token input, up to 1M long-decode output, engineered for high-volume workloads and parallel subagent orchestration.',
                  useCases: 'Everyday chat and task mode across Web, Mobile, Chrome, and macOS Desktop, plus high-throughput agent swarms.',
                  significance: 'Makes Gemini 4-class speed and efficiency the universal everyday standard.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-10"
            badge="PART 10 • 2026 SPECIALIZED SYSTEMS"
            status="Active"
            title="Generation 8: Specialized Audio, Image &amp; Video Models"
            subtitle="Chapter 10: Full-Duplex Live Interaction & Studio-Grade Native Media"
          >
            <ModelGrid
              items={[
                {
                  name: '45. Gemini Live 1',
                  release: '2026',
                  role: 'Dedicated real-time conversational audio & video',
                  architecture:
                    'Low-latency streaming for natural voice conversations, screen sharing, and live camera discussions.',
                  useCases: 'Everyday mobile voice assistance and live visual Q&A.',
                  significance: 'Standardized Gemini Live as a standalone specialized model line.',
                },
                {
                  name: '46. Gemini Live Duplex 1',
                  release: '2026',
                  role: 'Full-duplex real-time audio & video model',
                  architecture:
                    'Supports simultaneous listening and speaking with natural "barge-in," allowing users to interrupt mid-sentence.',
                  useCases: 'Fluid, human-like voice conversations, live coaching, and rapid back-and-forth brainstorming.',
                  significance: 'Eliminated the rigid walkie-talkie turn-taking of earlier voice AI.',
                },
                {
                  name: '47. Gemini 4 Live',
                  release: 'December 2026',
                  role: 'Next-generation live voice & video on Gemini 4',
                  architecture:
                    'Combines Gemini 4 reasoning and tool use with real-time multimodal streaming across 70+ languages.',
                  useCases: 'Complex live troubleshooting, multilingual voice agents, and real-time camera/screen collaboration.',
                  significance: 'Brought Gemini 4 intelligence to live streaming.',
                },
                {
                  name: '48. Gemini 4 Live Translate',
                  release: 'December 2026',
                  role: 'Next-generation real-time speech translation',
                  architecture:
                    'Powered by Gemini 4 for lower latency, higher accuracy, and better idiom/context preservation.',
                  useCases: 'Live cross-language meetings, travel, and global collaboration.',
                  significance: 'Upgraded live translation to Gemini 4 quality.',
                },
                {
                  name: '49. Gemini Transcribe 1',
                  release: '2026',
                  role: 'Standalone production-grade audio transcription',
                  architecture:
                    'High word-level accuracy across long-form audio, multiple speakers, and specialized vocabulary.',
                  useCases: 'Meetings, lectures, interviews, and automated subtitling.',
                  significance: 'Consolidated transcription into a dedicated flagship utility model.',
                },
                {
                  name: '50. Nano Banana 2.1',
                  release: 'October 2026',
                  role: 'Upgraded native image generation & editing',
                  architecture:
                    'Improved lighting realism, text rendering, and multi-turn editing consistency after succeeding the retired Imagen 2/3/4 family.',
                  useCases: 'Marketing visuals, photo retouching, and iterative creative design.',
                  significance: 'Bridged Nano Banana 2 to the state-of-the-art Nano Banana 3.',
                },
                {
                  name: '51. Nano Banana 3',
                  release: 'December 2026',
                  role: 'State-of-the-art native image generation & editing',
                  architecture:
                    'Supports text-to-image, precise image+text editing, and multi-image composition and style transfer.',
                  useCases: 'Professional design, photorealistic concept art, complex visual editing, and brand asset creation.',
                  significance: 'Google’s premier image model as of late 2026.',
                },
                {
                  name: '52. Gemini Omni 1.2 Flash',
                  release: '2026',
                  role: 'Native video generation (succeeds Veo 2.0/3.0/3.1)',
                  architecture:
                    'Generates HD video with synchronized audio cues, supports clip extension, first/last-frame interpolation, and reference images.',
                  useCases: '3D/cinematic documentary clips, animations, storyboards, and looping GIFs.',
                  significance: 'Unified video and audio generation under the Gemini Omni architecture.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard id="ecosystem" badge="ECOSYSTEM & PLATFORMS" title="Companion Ecosystem &amp; Platform Highlights">
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="font-bold text-blue-300 text-sm mb-1.5">Music Generation</div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>Lyria 3 / Lyria 4</strong> — text-, image-, and video-to-music generation with{' '}
                  <span className="text-purple-300">SynthID</span> watermarking.
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="font-bold text-blue-300 text-sm mb-1.5">Autonomous Agents</div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>Gemini Deep Research</strong> (multi-step cited reports) and{' '}
                  <strong>Antigravity Agent</strong> (code execution, file management &amp; web browsing in an isolated Linux sandbox).
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                <div className="font-bold text-blue-300 text-sm mb-1.5">Developer Platforms</div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>Google AI Studio</strong> and the <strong>Gemini API</strong> (function calling, code execution,
                  Search grounding &amp; structured outputs).
                </div>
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
