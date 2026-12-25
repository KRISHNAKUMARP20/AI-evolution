import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowLeft, Sparkles, ExternalLink } from 'lucide-react';

interface PerplexityModelItem {
  name: string;
  overview: string;
  capabilities: string[];
  applications?: string[];
  importance?: string;
}

const toc = [
  { id: 'intro', label: 'Introduction' },
  { id: 'part-1', label: 'Part 01: PPLX Online (2023)' },
  { id: 'part-2', label: 'Part 02: Sonar Gen (2024)' },
  { id: 'part-3', label: 'Part 03: Advanced Sonar (2025)' },
  { id: 'part-4', label: 'Part 04: Embeddings (2026)' },
  { id: 'part-5', label: 'Part 05: Hydra 1 Flash (2026)' },
  { id: 'part-6', label: 'Part 06: OpenAI in Perplexity' },
  { id: 'part-7', label: 'Part 07: Claude in Perplexity' },
  { id: 'part-8', label: 'Part 08: Gemini in Perplexity' },
  { id: 'part-9', label: 'Part 09: Moonshot (Kimi K3)' },
  { id: 'part-10', label: 'Part 10: Z.ai (GLM 5.3)' },
  { id: 'part-11', label: 'Part 11: xAI (Grok 4.7)' },
  { id: 'part-12', label: 'Part 12: NVIDIA (Nemotron VL)' },
  { id: 'part-13', label: 'Part 13: Specialized (Ergo 1.0)' },
  { id: 'part-14', label: 'Part 14: Platform Features' },
  { id: 'part-15', label: 'Part 15: Future (2026+)' },
  { id: 'conclusion', label: 'Conclusion' },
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

const ModelGrid: React.FC<{ items: PerplexityModelItem[] }> = ({ items }) => {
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
                ? 'bg-teal-500/10 border-teal-400/50 shadow-lg'
                : 'bg-cosmos-800/60 border-white/5 hover:border-teal-400/30'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="font-bold text-teal-300 text-sm sm:text-base leading-snug">{item.name}</span>
              <span className="text-[11px] font-mono text-slate-400 shrink-0 pt-0.5">
                {isOpen ? 'Hide' : 'Details'}
              </span>
            </div>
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
                  <div className="mt-2.5 pt-2.5 border-t border-white/10 space-y-2 text-xs leading-relaxed">
                    {item.capabilities.length > 0 && (
                      <div>
                        <strong className="text-teal-300">Main Capabilities:</strong>
                        <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-300">
                          {item.capabilities.map((cap) => (
                            <li key={cap}>{cap}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {item.applications && item.applications.length > 0 && (
                      <div>
                        <strong className="text-cyan-300">Real-World Applications:</strong>
                        <ul className="list-disc pl-4 mt-1 space-y-0.5 text-slate-300">
                          {item.applications.map((app) => (
                            <li key={app}>{app}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {item.importance && (
                      <div className="text-emerald-300">
                        <strong>Importance:</strong> {item.importance}
                      </div>
                    )}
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
    <div className="perplexity-theme relative overflow-x-clip max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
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
          THE COMPLETE EVOLUTION (2023–2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Perplexity AI <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          From search-connected PPLX Online models in 2023 to Sonar, Embeddings, Hydra 1 Flash, and multi-provider intelligence in 2026. Tap any model card to view capabilities and importance.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Perplexity chapters (e.g. Sonar, Hydra, Kimi, Nemotron)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
          />
        </div>
      </motion.div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden sticky top-16 z-30 -mx-4 px-4 py-2 mb-6 overflow-x-auto flex gap-2 backdrop-blur-md">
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
          <SectionCard id="intro" badge="OVERVIEW • 2023–2026" title="Introduction – The Rise of Perplexity AI">
            <p>
              Perplexity AI is an artificial intelligence-powered search and answer platform designed to transform the way
              people discover, understand, and interact with information. Unlike traditional search engines that primarily
              display lists of websites, Perplexity combines large language models, internet search, information retrieval,
              and natural language processing to generate direct, source-supported answers.
            </p>
            <p>
              Its ecosystem includes proprietary PPLX and Sonar models, embedding systems, newer generation models such as
              Hydra, and third-party models from OpenAI, Anthropic, Google, Moonshot AI, Z.ai, xAI, and NVIDIA.
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
              {[
                '1. Search-connected language models',
                '2. Conversational AI & NLP understanding',
                '3. Real-time web information retrieval',
                '4. Advanced research & multi-step reasoning',
                '5. Semantic search & embedding technology',
                '6. Long-context information processing',
                '7. Multi-provider AI model integration',
                '8. AI-powered research & knowledge discovery',
              ].map((pillar) => (
                <div key={pillar} className="p-3 rounded-xl bg-cosmos-800/60 border border-white/5 text-xs sm:text-sm text-slate-200">
                  {pillar}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="part-1"
            badge="PART 01 • 2023"
            title="The Early Perplexity Generation"
            subtitle="Chapter 01: The Beginning of Perplexity AI"
          >
            <ModelGrid
              items={[
                {
                  name: '1. PPLX Online Models (November 2023)',
                  overview:
                    'Early proprietary Perplexity models that combined language generation with live online information retrieval, solving the problem of outdated static training data.',
                  capabilities: [
                    'Natural language question answering',
                    'Online information retrieval & search-connected generation',
                    'Contextual response generation & summarization',
                    'General knowledge assistance & developer API integration',
                  ],
                  importance:
                    'Marked the transition from standalone language generation toward search-connected AI and laid the foundation for the Sonar ecosystem.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-2"
            badge="PART 02 • 2024"
            title="The Sonar Generation"
            subtitle="Chapter 02: The Birth of Perplexity Sonar"
          >
            <ModelGrid
              items={[
                {
                  name: '2. Sonar Medium Chat (March 2024)',
                  overview:
                    'An early conversational model in Perplexity’s API ecosystem focused on natural language understanding, technical explanations, and developer chat applications.',
                  capabilities: [
                    'Natural language understanding & conversational Q&A',
                    'Text generation & general-purpose explanations',
                    'Contextual conversation & developer API integration',
                  ],
                  importance: 'Demonstrated how conversational AI works alongside Perplexity’s broader search technology.',
                },
                {
                  name: '3. Sonar Medium Online (March 2024)',
                  overview:
                    'Extended the early Sonar approach by retrieving live internet information for current events, recent developments, and topics requiring external references.',
                  capabilities: [
                    'Online information retrieval & search-grounded Q&A',
                    'Context-aware response generation & summarization',
                    'Current-topic research & source-based answers',
                  ],
                  importance: 'Established search-connected conversational intelligence as a core part of Perplexity’s identity.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-3"
            badge="PART 03 • 2025"
            title="The Advanced Sonar Generation"
            subtitle="Chapter 03: Advanced Search and AI Research"
          >
            <ModelGrid
              items={[
                {
                  name: '4. Sonar Pro (January 2025)',
                  overview:
                    'Designed for demanding research tasks requiring multiple stages of information gathering, source comparison, and coherent synthesis.',
                  capabilities: [
                    'Multi-step search-oriented research',
                    'Complex question answering & information comparison',
                    'Detailed source-grounded summaries & advanced processing',
                  ],
                  applications: [
                    'Academic & market research',
                    'Technology comparisons & business analysis',
                    'Educational investigations & professional reports',
                  ],
                  importance: 'Marked the shift from simple AI-powered search toward advanced AI research assistance.',
                },
                {
                  name: '5. Sonar (February 2025)',
                  overview:
                    'Originally based on Meta’s Llama 3.1 70B architecture and fine-tuned by Perplexity to combine language intelligence with web-grounded retrieval.',
                  capabilities: [
                    'Natural language Q&A & search-grounded responses',
                    'Information summarization & contextual understanding',
                    'Web-assisted research & structured answer generation',
                  ],
                  importance: 'Embodies Perplexity’s core goal: building an answer engine grounded in supporting evidence.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-4"
            badge="PART 04 • 2026"
            title="The Perplexity Embedding Generation"
            subtitle="Chapter 04: Semantic Search and Contextual Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '6. pplx-embed-v1 (February 2026)',
                  overview:
                    'A semantic embedding model that transforms text into numerical vectors so systems can match related meanings even when exact keywords differ.',
                  capabilities: [
                    'Text embedding generation & semantic similarity detection',
                    'Vector-based search & document retrieval',
                    'Knowledge-base search & RAG support',
                  ],
                  applications: [
                    'AI-powered document & enterprise knowledge search',
                    'Question-answering databases & recommendation systems',
                  ],
                  importance: 'Enables AI to retrieve information by meaning rather than exact keyword matches.',
                },
                {
                  name: '7. pplx-embed-context-v1 (February 2026)',
                  overview:
                    'A contextual embedding model that considers surrounding passage context to locate relevant knowledge even when terminology differs.',
                  capabilities: [
                    'Contextual text representation & semantic retrieval',
                    'Meaning-based discovery & context-sensitive similarity',
                    'Knowledge-base processing & improved document search',
                  ],
                  importance: 'Helps AI applications locate relevant knowledge across massive document collections.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-5"
            badge="PART 05 • 2026"
            title="The Next-Generation Perplexity Models"
            subtitle="Chapter 05: Advanced and Efficient AI Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '8. Hydra 1 Flash',
                  overview:
                    'A fast, cost-efficient Perplexity model featuring a 1,048,576-token context window and up to 128,000-token output.',
                  capabilities: [
                    'Large-context processing (up to 1,048,576 tokens)',
                    'Fast response generation & 128K max output',
                    'Long-document analysis & cost-efficient inference',
                  ],
                  applications: [
                    'Document summarization & large-text analysis',
                    'Research assistance & high-volume developer workloads',
                  ],
                  importance: 'Balances massive context capacity, speed, and operational efficiency.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-6"
            badge="PART 06 • OPENAI INTEGRATION"
            title="OpenAI Models Integrated into Perplexity"
            subtitle="Chapter 06: The Integration of OpenAI Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '9. GPT-6.2 Sol',
                  overview:
                    'A general-purpose OpenAI model in Perplexity balancing intelligence, performance, and computational efficiency.',
                  capabilities: [
                    'General-purpose Q&A & programming assistance',
                    'Text generation, technical explanations & analysis',
                  ],
                  importance: 'Illustrates how external general-purpose models expand Perplexity’s research platform.',
                },
                {
                  name: '10. GPT-6.3 Astra',
                  overview:
                    'A higher-tier OpenAI model positioned for demanding workloads requiring advanced reasoning and sophisticated problem-solving.',
                  capabilities: [
                    'Advanced reasoning & complex coding assistance',
                    'Multi-step problem-solving & detailed technical analysis',
                  ],
                  importance: 'Represents the premium reasoning tier in the supplied Perplexity ecosystem.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-7"
            badge="PART 07 • ANTHROPIC INTEGRATION"
            title="Anthropic Claude Models Integrated into Perplexity"
            subtitle="Chapter 07: Advanced Language Understanding and Agentic Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '11. Claude Sonnet 4.5',
                  overview:
                    'Earlier-generation Sonnet model for coding, writing, and reasoning. Listed as deprecated (retirement scheduled for January 22, 2027).',
                  capabilities: ['Programming assistance', 'Text generation & technical explanations', 'Document analysis'],
                },
                {
                  name: '12. Claude Opus 4.5',
                  overview:
                    'Earlier high-capability Opus model for demanding analysis and complex problem-solving. Listed as deprecated (retiring January 22, 2027).',
                  capabilities: ['Advanced reasoning', 'Complex coding & long-form analysis', 'Knowledge-intensive tasks'],
                },
                {
                  name: '13. Claude Sonnet 5.5',
                  overview:
                    'Balanced-performance model combining strong language intelligence with efficient response generation.',
                  capabilities: ['Coding assistance & content generation', 'Technical documentation & general reasoning'],
                },
                {
                  name: '14. Claude Sonnet 5.6',
                  overview:
                    'Balanced Sonnet tier positioned between lightweight models and peak reasoning systems for coding, writing, and multi-step analysis.',
                  capabilities: ['Programming & writing', 'Multi-step analysis & dependable research'],
                },
                {
                  name: '15. Claude Opus 5.5',
                  overview:
                    'High-capability Claude tier built for long-running agentic coding, tool planning, and knowledge-intensive work.',
                  capabilities: [
                    'Advanced coding workflows & multi-stage task execution',
                    'Complex reasoning & long-running agentic work',
                  ],
                },
                {
                  name: '16. Claude Fable 5.2',
                  overview:
                    'Specialized model for demanding reasoning and long-horizon agentic work requiring sustained multi-stage context.',
                  capabilities: ['Advanced reasoning & long-horizon planning', 'Multi-step problem-solving & agentic workflows'],
                },
                {
                  name: 'Additional: Claude Haiku 5.5',
                  overview:
                    'Speed-oriented Claude tier for high-volume tasks, quick responses, short-form text processing, and classification.',
                  capabilities: ['Fast responses', 'High-volume classification & quick assistance'],
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-8"
            badge="PART 08 • GOOGLE INTEGRATION"
            title="Google Gemini Models Integrated into Perplexity"
            subtitle="Chapter 08: Multimodal Intelligence and Advanced AI Processing"
          >
            <ModelGrid
              items={[
                {
                  name: '17. Gemini Helium',
                  overview: 'Lower-cost Gemini option positioned for affordable AI processing and general-purpose intelligence.',
                  capabilities: ['Economical general-purpose tasks', 'Accessible everyday intelligence'],
                },
                {
                  name: '18. Gemini 4 Hydrogen',
                  overview: 'Affordable Gemini tier focused on cost-efficient AI processing and general-purpose workflows.',
                  capabilities: ['Cost-efficient processing', 'Everyday tasks & accessible usage'],
                },
                {
                  name: '19. Gemini 4 Neon',
                  overview: 'Mid-tier Gemini model balancing computational cost and strong AI performance.',
                  capabilities: ['Balanced cost & capability', 'Everyday analysis & coding'],
                },
                {
                  name: '20. Gemini 4 Argon',
                  overview: 'Higher-tier model designed for sophisticated analysis, complex reasoning, and demanding professional workloads.',
                  capabilities: ['Sophisticated analysis', 'Complex reasoning & professional tasks'],
                },
                {
                  name: '21. Gemini 4 Carbon',
                  overview: 'Premium-tier Gemini model intended for the most demanding AI processing and advanced reasoning workloads.',
                  capabilities: ['Advanced AI processing', 'Demanding reasoning & research'],
                  importance: 'Demonstrates how Perplexity unites multiple top AI families in a single research environment.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-9"
            badge="PART 09 • MOONSHOT AI"
            title="Moonshot AI Models Integrated into Perplexity"
            subtitle="Chapter 09: Advanced Reasoning and Long-Context Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '22. Kimi K3',
                  overview:
                    'Reasoning-oriented model from Moonshot AI with adjustable reasoning effort levels for simple vs. difficult math and coding tasks.',
                  capabilities: [
                    'Advanced reasoning & complex problem-solving',
                    'Programming assistance & long-context processing',
                    'Adjustable reasoning effort levels',
                  ],
                  importance: 'Highlights the growing role of alternative global AI providers in multi-model platforms.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-10"
            badge="PART 10 • Z.AI"
            title="Z.ai Models Integrated into Perplexity"
            subtitle="Chapter 10: General-Purpose Intelligence and Reasoning"
          >
            <ModelGrid
              items={[
                {
                  name: '23. GLM 5.3',
                  overview:
                    'General-purpose model from Z.ai focused on language understanding, reasoning, programming, and technical productivity.',
                  capabilities: [
                    'Natural language understanding & reasoning',
                    'Programming assistance & content generation',
                    'Technical explanations & information analysis',
                  ],
                  importance: 'Expands provider diversity within Perplexity’s multi-model ecosystem.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-11"
            badge="PART 11 • XAI"
            title="xAI Models Integrated into Perplexity"
            subtitle="Chapter 11: Advanced AI Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '24. Grok 4.7',
                  overview:
                    'General-purpose AI model from xAI integrated into Perplexity for reasoning, coding, analysis, and multi-model comparison.',
                  capabilities: [
                    'General-purpose assistance & reasoning',
                    'Programming support & text generation',
                    'Information analysis & problem-solving',
                  ],
                  importance: 'Extends Perplexity’s model selection for users comparing different AI systems.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-12"
            badge="PART 12 • NVIDIA"
            title="NVIDIA Models Integrated into Perplexity"
            subtitle="Chapter 12: Advanced Reasoning and Visual Intelligence"
          >
            <ModelGrid
              items={[
                {
                  name: '25. Nemotron 3.5 Super VL',
                  overview:
                    'Vision-language model from NVIDIA combining visual understanding and natural language reasoning with up to 1,048,576 tokens of context.',
                  capabilities: [
                    'Visual-language understanding & image analysis',
                    'Long-context processing (up to 1,048,576 tokens)',
                    'Reasoning & enterprise-oriented applications',
                  ],
                  applications: [
                    'Document & visual information analysis',
                    'Technical research & enterprise knowledge processing',
                  ],
                  importance: 'Brings unified image-and-text vision-language reasoning into Perplexity.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-13"
            badge="PART 13 • SPECIALIZED"
            title="Other Specialized AI Models"
            subtitle="Chapter 13: Expanding the Perplexity AI Ecosystem"
          >
            <ModelGrid
              items={[
                {
                  name: '26. Ergo 1.0',
                  overview:
                    'A specialized text-only model focused on language processing, question answering, and written analysis (does not interpret images).',
                  capabilities: [
                    'Text-based question answering & language processing',
                    'Text generation & written information analysis',
                  ],
                  importance: 'Shows that focused text-only models remain valuable when multimodal input is not required.',
                },
              ]}
            />
          </SectionCard>

          <SectionCard
            id="part-14"
            badge="PART 14 • PLATFORM FEATURES"
            title="The Perplexity AI Platform &amp; Its Intelligent Features"
            subtitle="Chapter 14: Beyond Individual AI Models"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                [
                  '1. Best Model Selection',
                  'Automatically selects an appropriate model for each query—fast models for simple questions, deeper models for complex requests.',
                ],
                [
                  '2. Thinking Mode',
                  'Dedicated reasoning mode for complex questions, coding problems, and multi-step analytical evaluation.',
                ],
                [
                  '3. Deep Research',
                  'Gathers information from multiple sources, investigates a topic in depth, compares findings, and builds a structured report.',
                ],
                [
                  '4. Model Council',
                  'Compares responses across multiple AI models side-by-side to highlight alternative explanations, strengths, and disagreements.',
                ],
                [
                  '5. Source-Based Answers',
                  'Grounds explanations in cited web sources so users can verify facts and explore underlying references transparently.',
                ],
              ].map(([title, desc]) => (
                <div key={title} className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                  <div className="font-bold text-teal-300 text-sm mb-1">{title}</div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            id="part-15"
            badge="PART 15 • 2026 & BEYOND"
            title="The Future of Perplexity AI"
            subtitle="Chapter 15: The Next Generation of Intelligent Search"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                ['1. Advanced AI-Powered Search', 'More accurate intent understanding and relevance retrieval across the web.'],
                ['2. Autonomous Research Agents', 'Agents that gather, verify, and compile structured multi-source reports.'],
                ['3. Advanced Reasoning', 'Stronger handling of math, science, programming, and decision support.'],
                ['4. Multimodal Search', 'Unified discovery across text, images, audio, and video.'],
                ['5. Semantic Information Retrieval', 'Meaning-based embedding retrieval beyond exact keyword matching.'],
                ['6. Multi-Model Intelligence', 'Automatic orchestration across multiple leading AI model providers.'],
                ['7. Long-Context Processing', 'Analyzing massive document collections and research archives at once.'],
                ['8. Intelligent Knowledge Discovery', 'Connecting patterns and insights across disparate subjects.'],
                ['9. AI-Powered Productivity', 'End-to-end support for writing, planning, coding, and analysis.'],
                ['10. The Future of Answer Engines', 'Combining retrieval, reasoning, and automated research into one engine.'],
              ].map(([title, desc]) => (
                <div key={title} className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-teal-300 text-xs sm:text-sm">{title}</div>
                    <div className="text-xs text-slate-300 mt-0.5 leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="conclusion" badge="CONCLUSION" title="The Evolution of Perplexity AI">
            <p>
              Beginning with search-connected PPLX models, Perplexity expanded into conversational Sonar models, semantic
              embedding systems, Hydra 1 Flash, and a multi-model ecosystem uniting OpenAI, Anthropic, Google, Moonshot AI,
              Z.ai, xAI, and NVIDIA.
            </p>
            <div className="p-4 rounded-2xl bg-cosmos-950/70 border border-teal-400/20 text-center font-mono text-xs sm:text-sm text-teal-300">
              THE JOURNEY OF PERPLEXITY AI: FROM SEARCH-BASED LANGUAGE MODELS TO AN INTELLIGENT MULTI-MODEL RESEARCH ECOSYSTEM.
            </div>
            <div className="pt-1">
              <a
                href="https://www.perplexity.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-teal-300 hover:underline"
              >
                Official Perplexity AI Platform <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
