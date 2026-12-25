import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ArrowLeft, Search, Sparkles } from 'lucide-react';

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
  { id: 'final-chapter', label: 'Final Chapter: The Future' },
];

const SectionCard: React.FC<{ id: string; badge?: string; title: string; subtitle?: string; children: React.ReactNode }> = ({
  id,
  badge,
  title,
  subtitle,
  children,
}) => (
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

const SubGrid: React.FC<{ items: [string, string][] }> = ({ items }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="grid sm:grid-cols-2 gap-3 pt-1">
      {items.map(([name, desc], idx) => {
        const isOpen = openIdx === idx;
        return (
          <motion.button
            key={name}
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
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="font-bold text-blue-300 text-sm sm:text-base leading-snug">{name}</span>
              <span className="text-[11px] font-mono text-slate-400 shrink-0 pt-0.5">
                {isOpen ? 'Hide' : 'Model'}
              </span>
            </div>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</div>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-purple-300 leading-relaxed">
                    <strong>Module Status:</strong> Structure ready — detailed explanation coming next.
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
          THE COMPLETE EVOLUTION (2023–2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Google Gemini <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          From Gemini 1.0 in 2023 to Gemini 4, Live Duplex, Nano Banana, and Gemini Omni in 2026 — complete model structure.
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
            badge="PART 01 • 2023–2024"
            title="The First Generation of Gemini"
            subtitle="Chapter 01: The Beginning of Google's Gemini AI"
          >
            <SubGrid
              items={[
                ['1. Gemini 1.0 Nano', 'On-device efficient model for mobile and edge intelligence.'],
                ['2. Gemini 1.0 Pro', 'Balanced general-purpose model for text, code, and reasoning.'],
                ['3. Gemini 1.0 Pro Vision', 'Multimodal vision-language variant for images and visual Q&A.'],
                ['4. Gemini 1.0 Ultra', 'Flagship first-generation model for complex reasoning and benchmarks.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-2"
            badge="PART 02 • 2024"
            title="The Gemini 1.5 Generation"
            subtitle="Chapter 02: Long Context and Multimodal Intelligence"
          >
            <SubGrid
              items={[
                ['5. Gemini 1.5 Pro', 'Long-context multimodal flagship with Mixture-of-Experts architecture.'],
                ['6. Gemini 1.5 Flash', 'High-speed, cost-efficient multimodal model for scale.'],
                ['7. Gemini 1.5 Flash-8B', 'Lightweight 8B variant built for ultra-fast, low-latency workloads.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-3"
            badge="PART 03 • 2024–2025"
            title="The Gemini 2.0 Generation"
            subtitle="Chapter 03: The Beginning of Agentic AI"
          >
            <SubGrid
              items={[
                ['8. Gemini 2.0 Flash', 'Next-gen fast multimodal model built for the agentic era.'],
                ['9. Gemini 2.0 Pro', 'High-capability model for complex coding and reasoning tasks.'],
                ['10. Gemini 2.0 Flash-Lite', 'Cost-optimized lightweight tier for high-throughput tasks.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-4"
            badge="PART 04 • 2025"
            title="The Gemini 2.5 Generation"
            subtitle="Chapter 04: Advanced Reasoning and Multimodal Capabilities"
          >
            <SubGrid
              items={[
                ['11. Gemini 2.5 Pro', 'Thinking-first flagship for coding, math, and deep reasoning.'],
                ['12. Gemini 2.5 Flash', 'Fast reasoning hybrid model balancing speed and intelligence.'],
                ['13. Gemini 2.5 Flash-Lite', 'Ultra-efficient tier for everyday high-volume AI tasks.'],
                ['14. Gemini 2.5 Flash Image (Nano Banana)', 'Native image generation and conversational editing model.'],
                ['15. Gemini 2.5 Computer Use', 'Agentic UI interaction model for browser and desktop workflows.'],
                ['16. Gemini Live 2.5 Flash Native Audio', 'Real-time native audio conversation and voice interaction.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-5"
            badge="PART 05 • 2025"
            title="The Gemini 3 Generation"
            subtitle="Chapter 05: The Next Era of Intelligent AI"
          >
            <SubGrid
              items={[
                ['17. Gemini 3 Pro', 'Next-generation flagship for reasoning, software, and research.'],
                ['18. Gemini 3 Flash', 'High-speed frontier model for real-time multimodal tasks.'],
                ['19. Gemini 3 Deep Think', 'Extended deliberation mode for hardest scientific and math problems.'],
                ['20. Gemini 3 Pro Image (Nano Banana Pro)', 'High-precision pro image generation and editing model.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-6"
            badge="PART 06 • 2026"
            title="The Gemini 3.1 Generation"
            subtitle="Chapter 06: Advanced Intelligence, Image Generation and Real-Time Communication"
          >
            <SubGrid
              items={[
                ['21. Gemini 3.1 Pro', 'Upgraded reasoning, coding, and enterprise intelligence.'],
                ['22. Gemini 3.1 Flash-Lite', 'High-efficiency fast tier for scalable deployments.'],
                ['23. Gemini 3.1 Flash Image (Nano Banana 2)', 'Second-generation fast image synthesis and visual editing.'],
                ['24. Gemini 3.1 Flash-Lite Image (Nano Banana 2 Lite)', 'Lightweight rapid image generation model.'],
                ['25. Gemini 3.1 Flash Live', 'Low-latency live voice and multimodal streaming model.'],
                ['26. Gemini 3.1 Flash TTS', 'Natural expressive text-to-speech synthesis model.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-7"
            badge="PART 07 • 2026"
            title="The Gemini 3.5 Generation"
            subtitle="Chapter 07: Specialized Intelligence and AI Processing"
          >
            <SubGrid
              items={[
                ['27. Gemini 3.5 Flash', 'Specialized high-speed multimodal intelligence model.'],
                ['28. Gemini 3.5 Flash-Lite', 'Streamlined lightweight model for rapid processing.'],
                ['29. Gemini 3.5 Flash Cyber', 'Cybersecurity-focused analysis and defense model.'],
                ['30. Gemini 3.5 Transcribe', 'High-accuracy speech-to-text transcription system.'],
                ['31. Gemini 3.5 Live Translate', 'Real-time multilingual speech and text translation.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-8"
            badge="PART 08 • 2026"
            title="The Gemini 3.6, 3.7 and 3.8 Generations"
            subtitle="Chapter 08: Expanding AI Intelligence and Specialized Capabilities"
          >
            <SubGrid
              items={[
                ['32. Gemini 3.6 Flash', 'Iterative speed and reasoning upgrade in the 3.x line.'],
                ['33. Gemini 3.7 Flash', 'Enhanced multimodal understanding and workflow reliability.'],
                ['34. Gemini 3.8 Flash', 'Advanced high-speed intelligence model.'],
                ['35. Gemini 3.8 Flash Cyber', 'Next-gen security auditing and threat-defense variant.'],
                ['36. Gemini 3.8 Live', 'Real-time interactive multimodal streaming system.'],
                ['37. Gemini 3.8 Live Extended Thinking', 'Live streaming combined with deeper step-by-step reasoning.'],
                ['38. Gemini 3.8 Flash TTS', 'High-fidelity neural text-to-speech generation.'],
                ['39. Gemini 3.8 Flash-Lite TTS', 'Ultra-fast lightweight speech synthesis model.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-9"
            badge="PART 09 • 2026"
            title="The Gemini 4 Generation"
            subtitle="Chapter 09: The Next Generation of AI Architecture"
          >
            <SubGrid
              items={[
                ['40. Gemini 4 Argon', 'Next-generation Gemini 4 architecture tier.'],
                ['41. Gemini 4 Carbon', 'Balanced high-capability Gemini 4 model tier.'],
                ['42. Gemini 4 Hydrogen', 'Ultra-fast lightweight Gemini 4 model tier.'],
                ['43. Gemini 4 Neon', 'High-intelligence specialized Gemini 4 model tier.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-10"
            badge="PART 10 • SPECIALIZED SYSTEMS"
            title="Gemini Specialized and Multimodal Systems"
            subtitle="Chapter 10: Beyond Traditional AI Models"
          >
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  A. Lightweight and Live AI Systems
                </h3>
                <SubGrid
                  items={[
                    ['44. Gemini Helium', 'Ultra-lightweight high-efficiency intelligence system.'],
                    ['45. Gemini Live 1', 'Dedicated real-time conversational AI system.'],
                    ['46. Gemini Live Duplex 1', 'Full-duplex simultaneous listening and speaking live AI.'],
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  B. Gemini 4 Live Intelligence
                </h3>
                <SubGrid
                  items={[
                    ['47. Gemini 4 Live', 'Next-generation real-time multimodal live assistant.'],
                    ['48. Gemini 4 Live Translate', 'Real-time cross-language live voice translation.'],
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  C. Speech and Audio Intelligence
                </h3>
                <SubGrid
                  items={[
                    ['49. Gemini Transcribe 1', 'Dedicated speech recognition and audio transcription engine.'],
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  D. Next-Generation Image Generation
                </h3>
                <SubGrid
                  items={[
                    ['50. Nano Banana 2.1', 'Refined next-generation image generation and editing.'],
                    ['51. Nano Banana 3', 'Third-generation flagship visual synthesis model.'],
                  ]}
                />
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                  E. Unified Multimodal Intelligence
                </h3>
                <SubGrid
                  items={[
                    ['52. Gemini Omni 1.2 Flash', 'Unified any-to-any multimodal intelligence at Flash speed.'],
                  ]}
                />
              </div>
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
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
