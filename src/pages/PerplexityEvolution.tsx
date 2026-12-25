import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowLeft, Sparkles } from 'lucide-react';

const toc = [
  { id: 'part-1', label: 'Part 01: Early Perplexity (2023)' },
  { id: 'part-2', label: 'Part 02: Sonar Generation (2024)' },
  { id: 'part-3', label: 'Part 03: Advanced Sonar (2025)' },
  { id: 'part-4', label: 'Part 04: Embeddings (2026)' },
  { id: 'part-5', label: 'Part 05: Next-Gen Hydra (2026)' },
  { id: 'part-6', label: 'Part 06: Claude in Perplexity' },
  { id: 'part-7', label: 'Part 07: GPT in Perplexity' },
  { id: 'part-8', label: 'Part 08: Gemini in Perplexity' },
  { id: 'part-9', label: 'Part 09: Third-Party (Kimi K3)' },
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
    className="glass-panel rounded-3xl p-5 sm:p-8 scroll-mt-24 border border-teal-400/20 hover:border-teal-400/40 transition-colors"
  >
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-mono mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-xl sm:text-3xl font-extrabold text-teal-300 mb-1.5 leading-snug">{title}</h2>
    {subtitle && <p className="text-xs sm:text-sm text-cyan-300 font-semibold mb-4">{subtitle}</p>}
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
                ? 'bg-teal-500/10 border-teal-400/50 shadow-lg'
                : 'bg-cosmos-800/60 border-white/5 hover:border-teal-400/30'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="font-bold text-teal-300 text-sm sm:text-base leading-snug">{name}</span>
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
                  <div className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-emerald-300 leading-relaxed">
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

export const PerplexityEvolution: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="perplexity-theme relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] rounded-full bg-[#20808d]/25 blur-3xl"
      />

      <Link
        to="/top-ai"
        className="relative z-10 inline-flex items-center gap-2 text-teal-300 hover:underline mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-8 sm:mb-10 text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-4">
          <Search className="w-3.5 h-3.5 animate-pulse" />
          THE COMPLETE EVOLUTION OF PERPLEXITY AI MODELS
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Perplexity AI <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          From PPLX Online Models in 2023 to Sonar, Embeddings, Hydra 1 Flash, and multi-model integrations in 2026 — complete model structure.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Perplexity chapters (e.g. Sonar, Hydra, Kimi)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
          />
        </div>
      </motion.div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden -mx-4 px-4 mb-6 overflow-x-auto pb-2 flex gap-2 relative z-10">
        {filteredToc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 px-3 py-1.5 rounded-full glass-panel text-xs text-slate-300 hover:text-teal-300 whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-1 sticky top-24 glass-panel rounded-2xl p-4 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-3 px-2">
            Perplexity Chapters
          </div>
          <nav className="space-y-1">
            {filteredToc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-teal-300 hover:bg-white/5 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-3 min-w-0 space-y-6 sm:space-y-8">
          <SectionCard
            id="part-1"
            badge="PART 01 • 2023"
            title="The Early Perplexity Generation"
            subtitle="Chapter 01: The Beginning of Perplexity AI"
          >
            <SubGrid
              items={[
                ['1. PPLX Online Models (November 2023)', 'Early real-time web-connected LLMs powering live answer-engine search.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-2"
            badge="PART 02 • 2024"
            title="The Sonar Generation"
            subtitle="Chapter 02: The Birth of Perplexity Sonar"
          >
            <SubGrid
              items={[
                ['2. Sonar Medium Chat (March 2024)', 'Fast conversational model built for general dialogue and reasoning.'],
                ['3. Sonar Medium Online (March 2024)', 'Web-grounded Sonar variant delivering real-time cited answers.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-3"
            badge="PART 03 • 2025"
            title="The Advanced Sonar Generation"
            subtitle="Chapter 03: Advanced Search and AI Intelligence"
          >
            <SubGrid
              items={[
                ['4. Sonar Pro (January 2025)', 'Deep multi-step search model with expanded citations and complex synthesis.'],
                ['5. Sonar (February 2025)', 'Streamlined next-generation search-grounded model for everyday speed.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-4"
            badge="PART 04 • 2026"
            title="The Perplexity Embedding Generation"
            subtitle="Chapter 04: Semantic Search and Contextual Intelligence"
          >
            <SubGrid
              items={[
                ['6. pplx-embed-v1 (February 2026)', 'High-precision semantic embedding model for retrieval and ranking.'],
                ['7. pplx-embed-context-v1 (February 2026)', 'Context-aware embedding model optimized for long-document and multi-hop search.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-5"
            badge="PART 05 • 2026"
            title="The Next-Generation Perplexity Models"
            subtitle="Chapter 05: Advanced and Specialized Perplexity Intelligence"
          >
            <SubGrid
              items={[
                ['8. Hydra 1 Flash', 'Next-generation high-speed Perplexity architecture built for rapid search and synthesis.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-6"
            badge="PART 06 • ANTHROPIC INTEGRATION"
            title="Anthropic Claude Models in Perplexity"
            subtitle="Chapter 06: Integration of Advanced Claude Intelligence"
          >
            <SubGrid
              items={[
                ['9. Claude Sonnet 4.5', 'Balanced coding and reasoning model integrated into Perplexity.'],
                ['10. Claude Opus 4.5', 'High-capability Claude 4.5 model for deep research and synthesis.'],
                ['11. Claude Sonnet 5.5', 'Smart, efficient everyday Claude tier in Perplexity.'],
                ['12. Claude Sonnet 5.6', 'Upgraded Sonnet model for accurate, dependable research answers.'],
                ['13. Claude Opus 5.5', 'Deep-analysis flagship Claude 5.5 tier in Perplexity.'],
                ['14. Claude Fable 5.2', 'Top-tier Mythos-generation Claude model with enhanced safety.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-7"
            badge="PART 07 • OPENAI INTEGRATION"
            title="OpenAI GPT Models in Perplexity"
            subtitle="Chapter 07: Integration of OpenAI Intelligence"
          >
            <SubGrid
              items={[
                ['15. GPT-6.2 Sol', 'OpenAI GPT-6.2 Sol model available inside Perplexity’s multi-model ecosystem.'],
                ['16. GPT-6.3 Astra', 'OpenAI GPT-6.3 Astra flagship intelligence integrated into Perplexity.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-8"
            badge="PART 08 • GOOGLE INTEGRATION"
            title="Google Gemini Models in Perplexity"
            subtitle="Chapter 08: Integration of Google Gemini Intelligence"
          >
            <SubGrid
              items={[
                ['17. Gemini Helium', 'Fast everyday Gemini 4-class model integrated into Perplexity.'],
                ['18. Gemini 4 Neon', 'High-velocity frontier Gemini 4 model for analysis and coding.'],
                ['19. Gemini 4 Hydrogen', 'Speed-and-efficiency Gemini 4 tier in Perplexity.'],
                ['20. Gemini 4 Argon', 'Inaugural Gemini 4 frontier model integration.'],
                ['21. Gemini 4 Carbon', 'Google’s strongest flagship reasoning model integrated into Perplexity.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-9"
            badge="PART 09 • ECOSYSTEM EXPANSION"
            title="Other Third-Party AI Models"
            subtitle="Chapter 09: Expanding the Perplexity AI Ecosystem"
          >
            <SubGrid
              items={[
                ['22. Kimi K3', 'Third-party Kimi K3 model integrated into Perplexity’s multi-model answer engine.'],
              ]}
            />
          </SectionCard>

          <SectionCard
            id="final-chapter"
            badge="FINAL CHAPTER • THE FUTURE"
            title="The Future of Perplexity AI"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'The Evolution of Perplexity Search',
                'The Growth of Sonar AI Models',
                'Advanced AI Search and Research',
                'Third-Party AI Model Integration',
                'Multimodal AI Capabilities',
                'Semantic Search and Embedding Technology',
                'Real-Time Information and Web Intelligence',
                'The Future of AI-Powered Answer Engines',
              ].map((topic, idx) => (
                <div
                  key={topic}
                  className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5 flex items-center gap-3"
                >
                  <Sparkles className="w-4 h-4 text-teal-300 shrink-0" />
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
