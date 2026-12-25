import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ArrowLeft, Search, Rocket, ExternalLink } from 'lucide-react';

const toc = [
  { id: 'intro', label: 'Introduction' },
  { id: 'grok-1', label: 'Grok-0 & Grok-1 (2023)' },
  { id: 'grok-1-5-2', label: 'Grok 1.5, 2 & Aurora (2024)' },
  { id: 'grok-3', label: 'Grok 3 Reasoning (2025)' },
  { id: 'grok-4', label: 'Grok 4 & 4.1 Agents (2025)' },
  { id: 'grok-4-20', label: 'Grok 4.20 Multi-Agent (2026)' },
  { id: 'grok-4-3', label: 'Grok 4.3 & Build (2026)' },
  { id: 'grok-4-5', label: 'Grok 4.5 Coding (2026)' },
  { id: 'grok-4-6', label: 'Grok 4.6 Long-Running (2026)' },
  { id: 'grok-4-7', label: 'Grok 4.7 Flagship (2026)' },
  { id: 'grok-imagine-image', label: 'Grok Imagine Image' },
  { id: 'grok-imagine-video', label: 'Grok Imagine Video' },
  { id: 'grok-voice', label: 'Grok Voice AI' },
  { id: 'how-grok-works', label: 'How Grok Works' },
  { id: 'where-used', label: 'Where Grok Is Used' },
  { id: 'safety-limitations', label: 'Training, Safety & Limits' },
  { id: 'tech-evolution', label: '6 Technological Stages' },
  { id: 'summary-matrix', label: 'Grok Evolution Matrix' },
  { id: 'conclusion', label: 'Conclusion' },
];

const SectionCard: React.FC<{ id: string; badge?: string; title: string; children: React.ReactNode }> = ({
  id,
  badge,
  title,
  children,
}) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, x: -16, y: 16 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.42, ease: 'easeOut' }}
    className="glass-panel rounded-3xl p-5 sm:p-8 scroll-mt-24 border border-cyan-400/15 hover:border-cyan-400/35 transition-colors"
  >
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-xl sm:text-3xl font-extrabold text-cyan-300 mb-4 leading-snug">{title}</h2>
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
                ? 'bg-cyan-500/10 border-cyan-400/50 shadow-lg'
                : 'bg-cosmos-800/60 border-white/5 hover:border-cyan-400/30'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="font-bold text-cyan-300 text-sm sm:text-base leading-snug">{name}</span>
              <span className="text-[11px] font-mono text-slate-400 shrink-0 pt-0.5">
                {isOpen ? 'Hide' : 'Purpose'}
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
                    <strong>Purpose &amp; Use Case:</strong> {desc}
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
  ['grok-1', 'Grok-0 & Grok-1', '2023', 'Experimental & 314B MoE conversational AI (Apache 2.0 open-source in Mar 2024)'],
  ['grok-1-5-2', 'Grok-1.5, Grok-2 & Aurora', '2024', '128K context, Grok-1.5V/2 Vision multimodal & Aurora image generation'],
  ['grok-3', 'Grok 3', '2025', 'Colossus training, Think mode, DeepSearch, math & coding reasoning'],
  ['grok-4', 'Grok 4 & 4.1', '2025', 'Tool usage, Heavy multi-agent, Code Fast 1 & improved dialogue'],
  ['grok-4-20', 'Grok 4.20', '2026', 'Multi-agent collaboration, Reasoning & Non-Reasoning configurations'],
  ['grok-4-3', 'Grok 4.3 & Build 0.1', '2026', 'Long-context intelligence (up to 1M reported) & full-app coding agent'],
  ['grok-4-5', 'Grok 4.5', '2026', 'Advanced software engineering & fast agentic coding workflows'],
  ['grok-4-6', 'Grok 4.6', '2026', 'Long-running AI agents & complex multi-stage knowledge work'],
  ['grok-4-7', 'Grok 4.7', '2026', 'Flagship reasoning, programming, knowledge & agentic intelligence'],
  ['grok-imagine-image', 'Grok Imagine Image', '2025–2026', 'Image, Pro, Quality & 2.0 image generation and text-guided editing'],
  ['grok-imagine-video', 'Grok Imagine Video', '2025–2026', 'Text-to-video, Image-to-video (1.5) & fast 1.5 Lite'],
  ['grok-voice', 'Grok Voice', '2026', 'Voice 1.0–3.0, Transcribe 1.0–2.0 & Voice Agent'],
];

export const GrokEvolution: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grok-theme relative overflow-x-clip max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <motion.div
        animate={{ scale: [1, 1.22, 1], opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] rounded-full bg-white/15 blur-3xl"
      />
      <Link
        to="/top-ai"
        className="relative z-10 inline-flex items-center gap-2 text-cyan-300 hover:underline mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-8 sm:mb-10 text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-slate-200 text-xs font-semibold mb-4">
          <Zap className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
          THE COMPLETE EVOLUTION (2023–2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Grok AI <span className="gradient-text">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          From Grok-0 in 2023 to Grok 4.7, Grok Imagine, and Grok Voice in 2026 — every model, reasoning mode, and multimodal system explained clearly.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Grok chapters (e.g. Grok 3, Imagine, Voice)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>
      </motion.div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden sticky top-16 z-30 -mx-4 px-4 py-2 mb-6 overflow-x-auto flex gap-2 backdrop-blur-md">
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-1 sticky top-24 glass-panel rounded-2xl p-4 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-3 px-2">
            Grok Chapters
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

        <div className="lg:col-span-3 min-w-0 space-y-6 sm:space-y-8">
          <SectionCard id="intro" badge="xAI • Founded by Elon Musk" title="Introduction to Grok AI">
            <p>
              Grok is a family of Artificial Intelligence models developed by <strong className="text-white">xAI</strong>,
              designed to understand human language, answer questions, generate content, solve complex problems, write
              code, analyse images, search information, and interact in real time.
            </p>
            <p>
              Beginning in 2023 with early experimental language models, the Grok ecosystem expanded into reasoning,
              image and video generation, voice communication, and autonomous AI agents.
            </p>
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/25 text-xs sm:text-sm text-amber-200 leading-relaxed">
              <strong>Note:</strong> Some model names and future-dated releases in this guide are based on the supplied
              project timeline and should be independently verified before being presented as official xAI releases.
            </div>
          </SectionCard>

          <SectionCard id="grok-1" badge="Step 1 • 2023" title="Early Grok Foundation (Grok-0 &amp; Grok-1)">
            <SubGrid
              items={[
                ['Grok-0', 'Early internal research prototype exploring LLM architecture, natural language understanding, and conversational intelligence.'],
                ['Grok-1 (Nov 2023)', 'First public model using a ~314B-parameter Mixture-of-Experts (MoE) architecture with X integration and witty personality for X Premium+.'],
                ['Grok-1 Open Source (Mar 2024)', 'Public release of Grok-1 weights under the Apache 2.0 licence, enabling independent research, fine-tuning, and experimentation.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-1-5-2" badge="Step 2 • 2024" title="Grok 1.5, Grok 2 &amp; Aurora – Multimodal Expansion">
            <p>
              In 2024, Grok moved beyond basic text chat toward long-context processing, stronger coding, visual
              understanding, and image generation.
            </p>
            <SubGrid
              items={[
                ['Grok-1.5 (Mar 2024)', 'Expanded context window up to 128,000 tokens with stronger mathematical reasoning, programming, and logical problem-solving.'],
                ['Grok-1.5V', 'First multimodal Grok model capable of reading photographs, diagrams, charts, and visual documents alongside text.'],
                ['Grok-2 (Aug 2024)', 'Major leap in conversational intelligence, reasoning, coding performance, research, and visual understanding.'],
                ['Grok-2 mini', 'Smaller, faster, and cost-efficient variant retaining strong reasoning and conversational quality.'],
                ['Grok-2 Vision', 'Dedicated visual understanding upgrade for advanced image analysis and visual question answering.'],
                ['Aurora (Dec 2024)', 'xAI’s natural-language image-generation system for digital creativity, design, and visual storytelling.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-3" badge="Step 3 • February 2025" title="Grok 3 Generation – Reasoning Revolution">
            <p>
              Trained on the powerful <strong className="text-white">Colossus</strong> computing infrastructure, Grok 3
              introduced <strong className="text-cyan-300">Think mode</strong> for extended reasoning and{' '}
              <strong className="text-cyan-300">DeepSearch</strong> for multi-source research.
            </p>
            <SubGrid
              items={[
                ['Grok 3', 'Major leap in logic, mathematics, science, programming, DeepSearch research, and Think mode analysis.'],
                ['Grok 3 mini', 'Balanced smaller model for math, coding, logic, and everyday technical assistance.'],
                ['Grok 3 Fast', 'Speed-oriented variant for low-latency chat, retrieval, and high-volume interactions.'],
                ['Grok 3 Mini Fast', 'Combines Grok 3 mini’s compact size with ultra-low response latency.'],
                ['Grok 3 Think', 'Reasoning-focused configuration evaluating multiple approaches for complex code, math, and science.'],
                ['Grok 3 mini Think', 'Accessible, efficient analytical reasoning on the smaller Grok 3 mini architecture.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-4" badge="Step 4 • July 2025" title="Grok 4 &amp; 4.1 – Advanced Reasoning &amp; AI Agents">
            <p>
              Officially introduced in July 2025, Grok 4 integrated external <strong className="text-white">tool usage</strong>{' '}
              (web search, code environments, calculators) and multi-agent reasoning.
            </p>
            <SubGrid
              items={[
                ['Grok 4', 'Major advancement in reasoning, coding, science, and tool-assisted multi-step problem solving.'],
                ['Grok 4 Heavy', 'Multi-agent reasoning system where parallel agents explore, evaluate, and compare conclusions on hard tasks.'],
                ['Grok 4 Fast', 'Speed- and efficiency-focused Grok 4 variant for low-latency workflows.'],
                ['Grok 4 Fast Reasoning', 'Balances fast processing with analytical reasoning for math, coding, and multi-step questions.'],
                ['Grok 4 Fast Non-Reasoning', 'Immediate direct-response mode for everyday chat, summaries, and quick lookups.'],
                ['Grok Code Fast 1', 'Specialised coding model for multi-file codebases, debugging, function generation, and agentic workflows.'],
                ['Grok 4.1', 'Refined conversational quality, natural tone, instruction following, and response reliability.'],
                ['Grok 4.1 Fast', 'Speed-oriented Grok 4.1 variant for frequent tool-based interactions and fast chat.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-4-20" badge="Step 5 • 2026 Timeline" title="Grok 4.20 – Multi-Agent Intelligence">
            <p>
              Focused on agentic AI—breaking complex goals into stages, coordinating tools, and collaborating across
              specialised agents (planning, architecture, coding, testing, and synthesis).
            </p>
            <SubGrid
              items={[
                ['Grok 4.20', 'Long-context reasoning, tool usage, and autonomous multi-step workflow execution.'],
                ['Grok 4.20 Reasoning', 'Deep logical analysis for scientific research, mathematics, and software engineering.'],
                ['Grok 4.20 Non-Reasoning', 'Direct-response mode prioritising speed for everyday chat and content generation.'],
                ['Grok 4.20 Multi-Agent', 'Collaborative architecture coordinating multiple specialised agents on complex projects.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-4-3" badge="Step 6 • 2026 Timeline" title="Grok 4.3 &amp; Build 0.1 – Long-Context Intelligence">
            <p>
              Designed for analysing entire software projects, lengthy research papers, and full textbooks in a single
              interaction (reported up to 1M tokens, requiring official confirmation).
            </p>
            <SubGrid
              items={[
                ['Grok 4.3', 'Long-context processing and high-efficiency reasoning across massive inputs.'],
                ['Grok 4.3 Reasoning', 'Multi-stage analytical evaluation for technical research, logic, and education.'],
                ['Grok Build 0.1', 'Specialised coding-agent system assisting with frontend, backend, database, and full-app generation.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-4-5" badge="Step 7 • 2026 Timeline" title="Grok 4.5 – Advanced Coding &amp; Agentic Workflows">
            <SubGrid
              items={[
                ['Grok 4.5', 'Focused on software engineering, architecture design, database management, debugging, and long-running tasks.'],
                ['Grok 4.5 Fast', 'Faster variant for interactive programming assistance and repeated development workflows.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-4-6" badge="Step 8 • 2026 Timeline" title="Grok 4.6 – Long-Running AI Agents">
            <SubGrid
              items={[
                ['Grok 4.6', 'Maintains task context across connected operations—inspecting files, modifying code, and verifying changes.'],
                ['Grok 4.6 Fast', 'High-efficiency variant for interactive tools, development environments, and automated pipelines.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-4-7" badge="Step 9 • 2026 Timeline" title="Grok 4.7 – Flagship Intelligence">
            <SubGrid
              items={[
                ['Grok 4.7', 'Combines advanced reasoning, programming intelligence, knowledge synthesis, agentic workflows, and deep instruction following.'],
                ['Grok 4.7 Fast', 'Speed-oriented flagship counterpart balancing latency, reasoning effort, and compute cost.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-imagine-image" badge="Step 10 • Visual AI" title="Grok Imagine Image Generation Models">
            <SubGrid
              items={[
                ['Grok Imagine Image', 'Text-to-image generation transforming natural-language descriptions into scenes, characters, and designs.'],
                ['Grok Imagine Image Pro', 'Higher-detail image generation with improved composition and prompt adherence.'],
                ['Grok Imagine Image Quality', 'Quality-focused configuration emphasising realistic textures, lighting, and visual consistency.'],
                ['Grok Imagine Image 2.0', 'Advanced creation and text-guided image editing—modifying backgrounds, elements, and web/creative assets.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-imagine-video" badge="Step 11 • Video AI" title="Grok Imagine Video Generation Models">
            <SubGrid
              items={[
                ['Grok Imagine Video', 'Initial text-to-video system turning written scene descriptions into moving visual sequences.'],
                ['Grok Imagine Video 1.5', 'Supports text-to-video and image-to-video with improved motion, camera movement, lighting, and audio integration.'],
                ['Grok Imagine Video 1.5 Lite', 'Lighter, faster video-generation model reducing compute requirements for quick content creation.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="grok-voice" badge="Step 12 • Speech &amp; Audio AI" title="Grok Voice AI Models">
            <SubGrid
              items={[
                ['Grok Voice', 'Early spoken-language interaction enabling natural voice questions and spoken responses.'],
                ['Grok Voice 2.0', 'Improved speech recognition, conversational flow, and hands-free response quality.'],
                ['Grok Voice 3.0', 'Real-time natural speech conversations combining fast recognition, understanding, and audio synthesis.'],
                ['Grok Voice Transcribe', 'Speech-to-text transcription for voice typing, meetings, lectures, interviews, and accessibility.'],
                ['Grok Voice Transcribe 2.0', 'More accurate transcription with speaker identification and audio timestamps.'],
                ['Grok Voice Agent', 'Voice-based AI agent framework executing tasks through spoken conversation and connected tools.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="how-grok-works" badge="Architecture &amp; Pipeline" title="How Grok Works">
            <div className="p-3.5 rounded-2xl bg-cosmos-950/80 border border-cyan-400/20 font-mono text-xs sm:text-sm text-cyan-300 text-center">
              Prompt &amp; Media &rarr; Tokenization &rarr; MoE &amp; Colossus &rarr; Think &amp; DeepSearch &rarr; Tool / Agent Execution &rarr; Response / Media Output
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {[
                ['01. Multimodal Input', 'Accepts text, codebases, screenshots, diagrams, documents, and spoken audio.'],
                ['02. Mixture-of-Experts (MoE)', 'Activates specialized expert sub-networks per token (pioneered in 314B Grok-1).'],
                ['03. Long-Context Memory', 'Scales from 128K tokens (Grok-1.5) up to reported million-token project contexts.'],
                ['04. Think & DeepSearch', 'Spends extra inference compute on complex math/code and synthesizes multi-source research.'],
                ['05. Tool & Multi-Agent Loop', 'Calls web search, calculators, code environments, or coordinates parallel Heavy agents.'],
                ['06. Imagine & Voice Output', 'Generates written answers, software, Aurora/Imagine visuals, videos, or real-time speech.'],
              ].map(([step, desc]) => (
                <div key={step} className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                  <div className="text-xs font-mono text-cyan-300 mb-1">{step}</div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="where-used" badge="Ecosystem" title="Where Grok Models Can Be Used">
            <SubGrid
              items={[
                ['Grok Web & Mobile App', 'Conversational AI, Think mode, DeepSearch, and voice/image interaction on grok.com and mobile.'],
                ['X Platform Integration', 'Real-time access to public discussions and trending information on X (starting with X Premium+).'],
                ['xAI API & Developer Console', 'REST API access for Grok reasoning, fast, vision, coding, Imagine, and Voice models.'],
                ['Coding & Build Agents', 'Grok Code Fast 1 and Grok Build 0.1 for multi-file debugging, full-stack apps, and terminal workflows.'],
                ['Open-Weight Research', 'Grok-1 Apache 2.0 open weights enabling local experimentation, fine-tuning, and academic study.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="safety-limitations" badge="Responsible AI" title="Training, Safety &amp; Limitations">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Colossus Training &amp; Alignment</h3>
              <p>
                Grok models are trained on xAI&apos;s <strong className="text-white">Colossus</strong> supercomputing cluster
                using large-scale pre-training followed by reinforcement learning to improve reasoning accuracy, tool use,
                and helpfulness.
              </p>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Limitations</h3>
              <ul className="grid sm:grid-cols-2 gap-2 list-disc list-inside text-slate-300 text-sm">
                <li>Can generate inaccurate or fabricated details—always verify critical facts and code.</li>
                <li>Real-time X/web search results depend on source accuracy and availability.</li>
                <li>Complex multi-agent and coding tasks still require human review and oversight.</li>
                <li>Future-dated 2026 specifications should be verified against official xAI announcements.</li>
              </ul>
            </div>
          </SectionCard>

          <SectionCard id="tech-evolution" badge="6 Stages" title="Overall Technological Evolution of Grok">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                ['Stage 1: Basic Chat', 'Grok-0 and Grok-1 established natural-language understanding and conversational intelligence.'],
                ['Stage 2: Context & Vision', 'Grok-1.5 and Grok-2 expanded context windows, math, coding, and image understanding.'],
                ['Stage 3: Deep Reasoning', 'Grok 3 introduced Think modes and DeepSearch for multi-stage analytical problem solving.'],
                ['Stage 4: Tools & Agents', 'Grok 4 added external tool usage, coding specialists, and Heavy multi-agent reasoning.'],
                ['Stage 5: Long-Context Agents', '4.20–4.7 timeline emphasises massive context, multi-agent coordination, and long-running workflows.'],
                ['Stage 6: Multimodal Ecosystem', 'Imagine (Image/Video) and Voice families extend Grok across text, visuals, video, and speech.'],
              ].map(([stage, desc]) => (
                <div key={stage} className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                  <div className="text-xs font-mono text-cyan-300 mb-1">{stage}</div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="summary-matrix" badge="At a Glance" title="Grok AI Evolution Matrix">
            <div className="sm:hidden space-y-2.5">
              {matrixRows.map(([targetId, gen, yr, desc]) => (
                <a
                  key={gen}
                  href={`#${targetId}`}
                  className="block p-3.5 rounded-2xl bg-cosmos-800/70 border border-white/10 active:scale-[0.99] transition"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-sm text-cyan-300 underline">{gen}</span>
                    <span className="text-xs font-mono text-slate-400 shrink-0">{yr}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</div>
                </a>
              ))}
            </div>

            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-cyan-300">
                    <th className="py-2.5 pr-4">Generation / Family</th>
                    <th className="py-2.5 pr-4">Timeline</th>
                    <th className="py-2.5">Key Breakthroughs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {matrixRows.map(([targetId, gen, yr, desc]) => (
                    <tr key={gen} className="hover:bg-white/5 transition">
                      <td className="py-2.5 pr-4 font-bold">
                        <a href={`#${targetId}`} className="text-cyan-300 underline decoration-cyan-500/40 hover:text-cyan-200">
                          {gen}
                        </a>
                      </td>
                      <td className="py-2.5 pr-4 text-cyan-300 font-mono whitespace-nowrap">{yr}</td>
                      <td className="py-2.5 text-slate-300">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pt-4">
              <h3 className="text-base sm:text-lg font-bold text-white mb-3">Quick Guide to Choosing</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  ['Need speed & low latency', 'Fast / mini'],
                  ['Need coding & debugging', 'Code Fast 1 / Build'],
                  ['Need deep reasoning & agents', 'Think / Heavy / Multi-Agent'],
                  ['Need image, video or voice', 'Imagine / Voice'],
                ].map(([need, pick]) => (
                  <div
                    key={need}
                    className="p-4 rounded-2xl bg-cosmos-800/70 border border-cyan-400/20 text-center"
                  >
                    <div className="text-xs text-slate-400 mb-1">{need}</div>
                    <div className="text-sm sm:text-base font-extrabold text-cyan-300">{pick}</div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          <SectionCard id="conclusion" badge="2023 → 2026" title="Conclusion – From Grok-0 to the Advanced AI Era">
            <p>
              Starting with Grok-0 and Grok-1 in 2023, xAI expanded through Grok-1.5 and Grok-2 (multimodal &amp; 128K
              context), Grok 3 (Colossus reasoning &amp; DeepSearch), Grok 4 (tool integration &amp; multi-agent Heavy),
              and the Imagine and Voice families—transforming conversational AI into a full multimodal, agentic ecosystem.
            </p>
            <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-400/30 text-white font-semibold flex items-start gap-3">
              <Rocket className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
              <span>
                From its experimental beginning in 2023 to the advanced AI development direction of 2026, Grok demonstrates
                how language understanding, reasoning, coding, visual generation, video creation, voice interaction, and
                autonomous agents come together to create a more capable AI ecosystem.
              </span>
            </div>
            <div className="pt-2 space-y-1.5 text-xs text-slate-400">
              <div className="font-semibold text-cyan-300">Official References:</div>
              <div className="flex flex-wrap gap-3">
                {[
                  ['xAI Official', 'https://x.ai/'],
                  ['Grok', 'https://grok.com/'],
                  ['xAI Docs', 'https://docs.x.ai/'],
                ].map(([label, url]) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                  >
                    {label} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
