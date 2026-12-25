import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ArrowLeft, Search, Rocket, ExternalLink } from 'lucide-react';

const toc = [
  { id: 'intro', label: 'Introduction' },
  { id: 'key-concepts', label: 'Key Concepts' },
  { id: 'claude-1', label: 'Claude 1 (2023)' },
  { id: 'claude-2', label: 'Claude 2 (2023)' },
  { id: 'claude-3', label: 'Claude 3 (2024)' },
  { id: 'claude-3-5', label: 'Claude 3.5 (2024)' },
  { id: 'claude-3-7', label: 'Claude 3.7 & Code (2025)' },
  { id: 'claude-4', label: 'Claude 4 (2025)' },
  { id: 'claude-4-5', label: 'Claude 4.5 (2025)' },
  { id: 'claude-4-6', label: 'Claude 4.6 (2026)' },
  { id: 'claude-4-7-8', label: 'Opus 4.7 & 4.8 (2026)' },
  { id: 'mythos', label: 'Mythos Preview (2026)' },
  { id: 'fable', label: 'Fable & Mythos 5.x (2026)' },
  { id: 'claude-5-5', label: 'Claude 5.5 (2026)' },
  { id: 'claude-5-6', label: 'Claude 5.6 (2026)' },
  { id: 'how-claude-works', label: 'How Claude Works' },
  { id: 'capabilities', label: 'Capabilities & Applications' },
  { id: 'where-used', label: 'Where Claude Is Used' },
  { id: 'safety-limitations', label: 'Training, Safety & Limits' },
  { id: 'comparison-table', label: 'Claude 1 to 5.6 Matrix' },
  { id: 'future', label: 'Future & References' },
];

const SectionCard: React.FC<{ id: string; badge?: string; title: string; children: React.ReactNode }> = ({
  id,
  badge,
  title,
  children,
}) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 24, scale: 0.985 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.45, ease: 'easeOut' }}
    className="glass-panel rounded-3xl p-5 sm:p-8 scroll-mt-24 border border-amber-400/15 hover:border-amber-400/35 transition-colors"
  >
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-mono mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-xl sm:text-3xl font-extrabold text-amber-300 mb-4 leading-snug">{title}</h2>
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
                ? 'bg-amber-500/10 border-amber-400/50 shadow-lg'
                : 'bg-cosmos-800/60 border-white/5 hover:border-amber-400/30'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="font-bold text-amber-300 text-sm sm:text-base leading-snug">{name}</span>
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

const matrixRows: [string, string, string, string, string][] = [
  ['claude-1', 'Claude 1', '2023', 'Instant / 1.0–1.3', 'First conversational AI & fast Instant tier'],
  ['claude-2', 'Claude 2', '2023', '2 / 2.1 (200K ctx)', 'Public chatbot, coding & 200K context'],
  ['claude-3', 'Claude 3', '2024', 'Haiku / Sonnet / Opus', 'Multimodal vision & 3-tier family'],
  ['claude-3-5', 'Claude 3.5', '2024', 'Sonnet / Haiku', 'Artifacts & experimental Computer Use'],
  ['claude-3-7', 'Claude 3.7', '2025', 'Sonnet + Code', 'First hybrid reasoning & Claude Code'],
  ['claude-4', 'Claude 4', '2025', 'Opus / Sonnet / 4.1', 'Multi-file coding & agent workflows'],
  ['claude-4-5', 'Claude 4.5', '2025', 'Sonnet / Haiku / Opus', 'Advanced engineering & computer use'],
  ['claude-4-6', 'Claude 4.6', '2026', 'Opus / Sonnet', '1M-token context beta & agent planning'],
  ['claude-4-7-8', 'Opus 4.7–4.8', '2026', 'Opus', 'Long-context knowledge & coding work'],
  ['mythos', 'Mythos Preview', '2026', 'Glasswing', 'Restricted defensive cybersecurity'],
  ['fable', 'Fable / Mythos 5.x', '2026', '5 / 5.1 / 5.2', 'Top-tier reasoning & extra safety'],
  ['claude-5-5', 'Claude 5.5', '2026', 'Haiku / Sonnet / Opus', 'Standard tier family (speed to depth)'],
  ['claude-5-6', 'Claude 5.6', '2026', 'Sonnet / Opus', 'Upgraded everyday & peak standard tiers'],
];

export const ClaudeEvolution: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="claude-theme relative overflow-x-clip max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full bg-[#d97757]/25 blur-3xl"
      />
      <Link
        to="/top-ai"
        className="relative z-10 inline-flex items-center gap-2 text-amber-300 hover:underline mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mb-8 sm:mb-10 text-center max-w-3xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4">
          <Brain className="w-3.5 h-3.5 animate-pulse" />
          THE COMPLETE EVOLUTION (2023–2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Claude AI <span className="text-amber-300">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          Step-by-step from Claude 1 in 2023 to Claude 5.6 in 2026 — every generation, tier, Artifacts, Computer Use, Claude Code, Mythos, and Fable explained clearly.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Claude chapters (e.g. 3.5, Opus, 5.6)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>
      </motion.div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden sticky top-16 z-30 -mx-4 px-4 py-2 mb-6 overflow-x-auto flex gap-2 backdrop-blur-md">
        {filteredToc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 px-3 py-1.5 rounded-full glass-panel text-xs text-slate-300 hover:text-amber-300 whitespace-nowrap"
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-1 sticky top-24 glass-panel rounded-2xl p-4 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3 px-2">
            Claude Chapters
          </div>
          <nav className="space-y-1">
            {filteredToc.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-amber-300 hover:bg-white/5 transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-3 min-w-0 space-y-6 sm:space-y-8">
          <SectionCard id="intro" badge="Anthropic • Founded 2021" title="Introduction: The Birth of Claude AI">
            <p>
              Claude is a family of large language models (LLMs) developed by <strong className="text-white">Anthropic</strong>,
              an AI safety and research company founded in 2021. Introduced in 2023 to create helpful, honest, and harmless AI
              assistants, Claude evolved from natural-language Q&amp;A and summarization into multimodal understanding,
              complex coding, extended reasoning, tool use, and autonomous AI agents.
            </p>
            <p>
              Rather than releasing a single model, Anthropic organizes Claude into tiers so users can pick the best balance
              of speed, cost, and intelligence for every task.
            </p>
          </SectionCard>

          <SectionCard id="key-concepts" badge="Foundations" title="Key Concepts &amp; Tier Structure">
            <SubGrid
              items={[
                ['Token', 'The small piece of text (a word or part of a word) that a model reads and writes. Usage and limits are measured in tokens.'],
                ['Context window', 'How much text the model can keep in mind at once. Claude 2.1 introduced a 200K token window, and later models kept long context as a focus.'],
                ['Multimodal', 'Able to understand more than text. Claude can read images, screenshots, charts, and PDFs.'],
                ['Reasoning', 'Thinking step by step before answering—helping with math, logic, and complex coding.'],
                ['Tool use', 'Calling external tools such as web search, code execution, and file creation.'],
                ['Agent', 'A model that plans and completes multi-step tasks on its own using tools.'],
              ]}
            />
            <div className="mt-3 p-3.5 rounded-2xl bg-cosmos-950/70 border border-amber-400/20 font-mono text-xs sm:text-sm text-amber-300 text-center">
              Haiku &rarr; Sonnet &rarr; Opus &rarr; Mythos tier
            </div>
          </SectionCard>

          <SectionCard id="claude-1" badge="Step 1 • March 2023" title="Claude 1 – First Generation">
            <p>
              Claude 1 marked the beginning of Anthropic&apos;s conversational AI journey, designed to understand natural-language
              instructions, answer questions, write content, and assist with basic programming.
            </p>
            <SubGrid
              items={[
                ['Claude 1.0', 'Marked Anthropic’s conversational AI debut for Q&A, writing, summarization, and basic coding.'],
                ['Claude Instant', 'Faster, more affordable option for quick Q&A, customer support, and short-form writing.'],
                ['Claude 1.1', 'Incremental update improving conversational accuracy and instruction following.'],
                ['Claude 1.2 & 1.3', 'Refinements building on the original architecture for general text-based tasks.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-2" badge="Step 2 • July – Nov 2023" title="Claude 2 – Public Chatbot &amp; 200K Context">
            <p>
              Claude 2 brought stronger coding, mathematical reasoning, public chatbot access, and long-document processing
              to everyday research and professional writing.
            </p>
            <SubGrid
              items={[
                ['Claude 2 (July 2023)', 'Major upgrade in coding, mathematical reasoning, detailed writing, and public chatbot access.'],
                ['Claude 2.1 (Nov 2023)', 'Introduced an ~200,000-token context window, better long-document analysis, and fewer hallucinations.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-3" badge="Step 3 • March 2024" title="Claude 3 – The Multimodal Revolution">
            <p>
              In March 2024, Anthropic introduced three multimodal tiers under one family supporting both text and images:
            </p>
            <SubGrid
              items={[
                ['Claude 3 Haiku', 'Fastest and most affordable tier for classification, extraction, customer support, and image understanding.'],
                ['Claude 3 Sonnet', 'Balanced speed and intelligence for programming, debugging, data analysis, and business workflows.'],
                ['Claude 3 Opus', 'Flagship tier for advanced math reasoning, complex coding, scientific explanations, and deep research.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-3-5" badge="Step 4 • June – Oct 2024" title="Claude 3.5 – Artifacts &amp; Computer Use">
            <p>
              Claude 3.5 shifted AI from text answers toward interactive workspaces and software control.
            </p>
            <SubGrid
              items={[
                ['Claude 3.5 Sonnet (June 2024)', 'Outperformed Claude 3 Opus at higher speed; introduced Artifacts workspace for live websites, React, and diagrams.'],
                ['Claude 3.5 Sonnet (Oct 2024)', 'Added experimental Computer Use—interpreting screenshots, moving cursors, clicking, and typing in apps.'],
                ['Claude 3.5 Haiku (Oct 2024)', 'Brought stronger coding, reasoning, and instruction following to the fast, low-cost tier.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-3-7" badge="Step 5 • February 2025" title="Claude 3.7 – Hybrid Reasoning &amp; Claude Code">
            <p>
              Anthropic&apos;s first hybrid reasoning model let users choose between fast answers and extended step-by-step thinking.
            </p>
            <SubGrid
              items={[
                ['Claude 3.7 Sonnet (Hybrid Reasoning)', 'Standard mode for quick answers; Extended Thinking mode for step-by-step math, science, and complex coding.'],
                ['Claude Code', 'Terminal coding agent that reads repositories, edits files, runs tests, and debugs real software projects.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4" badge="Step 6 • May – Aug 2025" title="Claude 4 – Agentic Coding &amp; Planning">
            <p>
              In May 2025, Claude 4 focused on advanced coding, reasoning, tool usage, and long-running agent tasks.
            </p>
            <SubGrid
              items={[
                ['Claude Opus 4', 'Built for multi-file code development, advanced debugging, and long-running agent workflows.'],
                ['Claude Sonnet 4', 'Balanced intelligence and speed for full-stack development, agentic tool usage, and analysis.'],
                ['Claude Opus 4.1 (Aug 2025)', 'Upgraded multi-file editing, debugging accuracy, research, data analysis, and task planning.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4-5" badge="Step 7 • Sep – Nov 2025" title="Claude 4.5 – Full Professional Workflows">
            <p>
              Claude 4.5 refined agentic intelligence, computer interaction, document creation, and token efficiency.
            </p>
            <SubGrid
              items={[
                ['Claude Sonnet 4.5 (Sep 2025)', 'Developed for complex software engineering, AI agents, computer use, and tool coordination.'],
                ['Claude Haiku 4.5 (Oct 2025)', 'Fast, efficient text, coding, image understanding, and high-volume agent workflows.'],
                ['Claude Opus 4.5 (Nov 2025)', 'Advanced engineering, spreadsheets, presentations, document creation, and token efficiency.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4-6" badge="Step 8 • February 2026" title="Claude 4.6 – 1M Context &amp; Planning">
            <SubGrid
              items={[
                ['Claude Opus 4.6 (Feb 5, 2026)', 'Advanced software development, code review, financial analysis, and 1M-token context window (beta).'],
                ['Claude Sonnet 4.6 (Feb 17, 2026)', 'Improved full-stack development, computer interaction, visual design, and 1M-token context (beta).'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4-7-8" badge="Step 9 • 2026" title="Claude Opus 4.7 &amp; 4.8">
            <SubGrid
              items={[
                ['Claude Opus 4.7', 'Focused on complex reasoning, software engineering, computer use, and long-context knowledge work.'],
                ['Claude Opus 4.8', 'Continued advancements in long-running tasks, large-context processing, and agentic software workflows.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="mythos" badge="Step 10 • Frontier Research • 2026" title="Claude Mythos Preview &amp; Project Glasswing">
            <p>
              The Mythos tier sits above Opus as Anthropic&apos;s most powerful class of model. Mythos Preview is not public and is used only by trusted organizations for defensive cybersecurity.
            </p>
            <SubGrid
              items={[
                ['Claude Mythos Preview', 'Frontier research model for deep code analysis, identifying software vulnerabilities, and defensive security research.'],
                ['Project Glasswing', 'Defensive cybersecurity initiative uniting Anthropic, AWS, Apple, Google, Microsoft, NVIDIA, Cisco, and CrowdStrike.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="fable" badge="Step 11 • 2026" title="Claude Fable &amp; Mythos 5.x Generation">
            <SubGrid
              items={[
                ['Claude Fable 5 / 5.1', 'Advanced model tier for demanding reasoning, detailed research, and long-running agent tasks.'],
                ['Claude Fable 5.2 (claude-fable-5-2)', 'Top-tier model sharing the Mythos 5.2 base with extra safety measures for biology and cybersecurity.'],
                ['Claude Mythos 5.2', 'Current Mythos-generation model positioned above Opus for the most demanding work.'],
              ]}
            />
            <div className="mt-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/25 text-xs sm:text-sm text-amber-200 leading-relaxed">
              <strong>Release &amp; Access Timeline:</strong> Fable 5 and Mythos 5 were first released on{' '}
              <strong>June 9, 2026</strong>. Access was suspended on <strong>June 12, 2026</strong> to comply with
              U.S. Department of Commerce export controls. The controls were lifted on <strong>June 30</strong>, and
              access was restored on <strong>July 1, 2026</strong>.
            </div>
          </SectionCard>

          <SectionCard id="claude-5-5" badge="Step 12 • 2026" title="Claude 5.5 Generation">
            <SubGrid
              items={[
                ['Claude Haiku 5.5 (claude-haiku-5-5)', 'Fastest and lightest model for quick answers, classification, summaries, and instant low-cost replies.'],
                ['Claude Sonnet 5.5 (claude-sonnet-5-5)', 'Balanced everyday model for writing, coding, data analysis, research, and enterprise workflows.'],
                ['Claude Opus 5.5', 'Designed for long-running software development, complex research, and knowledge-work automation.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-5-6" badge="Step 13 • Latest 2026" title="Claude 5.6 Generation (Opus 5.6 &amp; Sonnet 5.6)">
            <p>
              The newest standard model release focuses on <strong className="text-white">Opus 5.6</strong> and{' '}
              <strong className="text-white">Sonnet 5.6</strong>—delivering major capability jumps at the same prices as 5.5.
            </p>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-cosmos-800/60 border border-amber-400/20">
                <h3 className="text-base sm:text-lg font-extrabold text-amber-300 mb-2">
                  Claude Opus 5.6 (claude-opus-5-6) &ndash; Most Capable
                </h3>
                <ul className="space-y-2 list-disc list-inside text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <li>Big step up from Opus 5.5 at the same price; reads sources more deeply and does more to check its own work.</li>
                  <li>Improved vision and spatial skills—better at building simulations, front-end web work, reading dense charts and documents, and making 3D models.</li>
                  <li>Can create images and videos, but only by writing software (it is not a native image or video model).</li>
                  <li>In tests, built a working virtual Linux computer in a browser tab within 10 minutes in 3 of 5 tries (Opus 5.5 did not finish), and solved a jigsaw puzzle via computer use in all 5 runs.</li>
                  <li>For security researchers in the Cyber Verification Program, matched or beat Mythos 5.2 at finding software vulnerabilities.</li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-cosmos-800/60 border border-amber-400/20">
                <h3 className="text-base sm:text-lg font-extrabold text-amber-300 mb-2">
                  Claude Sonnet 5.6 (claude-sonnet-5-6) &ndash; Everyday Model
                </h3>
                <ul className="space-y-2 list-disc list-inside text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <li>Much smarter than Sonnet 5.5 at the same per-token price, more dependable on high-volume work, and gives clearer answers.</li>
                  <li>Default model for Free plan users on <strong>claude.ai</strong>.</li>
                  <li>In a 540-page document audit, found <strong>94%</strong> of planted errors (vs. <strong>65%</strong> for Sonnet 5.5) and got all <strong>1,048</strong> slide edits right (vs. 44 missed by Sonnet 5.5).</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Source:{' '}
              <a
                href="https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-amber-300 hover:underline"
              >
                Anthropic &ndash; Claude Opus 5.6 and Sonnet 5.6 <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </SectionCard>

          <SectionCard id="how-claude-works" badge="Architecture &amp; Pipeline" title="How Claude Works">
            <div className="p-3.5 rounded-2xl bg-cosmos-950/80 border border-amber-400/20 font-mono text-xs sm:text-sm text-amber-300 text-center">
              Prompt &amp; Files &rarr; Tokenization &rarr; Context Window &rarr; Transformer Attention &rarr; Extended Thinking &rarr; Constitutional Safety &rarr; Response / Tool Action
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {[
                ['01. Input & Files', 'Accepts text, codebases, PDFs, spreadsheets, screenshots, and dense charts together.'],
                ['02. Tokenization', 'Splits language and code into sub-word tokens measured against the context limit.'],
                ['03. Long Context Attention', 'Maintains up to 200K tokens (and 1M beta in 4.6+) so large projects stay in memory.'],
                ['04. Hybrid Reasoning', 'Switches between fast direct replies and extended step-by-step thinking on hard tasks.'],
                ['05. Constitutional Safety', 'Applies Anthropic’s principle-guided alignment to keep outputs helpful, honest, and harmless.'],
                ['06. Tools & Agent Execution', 'Calls web search, runs code, edits files, or operates computer interfaces step by step.'],
              ].map(([step, desc]) => (
                <div key={step} className="p-4 rounded-2xl bg-cosmos-800/60 border border-white/5">
                  <div className="text-xs font-mono text-amber-300 mb-1">{step}</div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="capabilities" badge="Real-World Impact" title="Core Capabilities &amp; Applications">
            <SubGrid
              items={[
                ['Software Engineering & Claude Code', 'Reads multi-file repositories, writes features, fixes bugs, runs tests, and builds full-stack apps from terminal or desktop.'],
                ['Deep Document & Financial Analysis', 'Audits hundreds of pages, extracts structured tables, reviews contracts, and generates spreadsheets or slide decks.'],
                ['Visual & Spatial Understanding', 'Interprets screenshots, dense charts, diagrams, front-end layouts, 3D models, and interactive simulations.'],
                ['Artifacts Interactive Workspace', 'Generates live HTML/React prototypes, SVG graphics, flowcharts, and documents side-by-side for instant iteration.'],
                ['Computer Use & Automation', 'Views screens, moves cursors, clicks UI elements, types text, and completes multi-step browser or Linux workflows.'],
                ['Defensive Cybersecurity', 'Identifies and patches codebase vulnerabilities via Claude Security, Cyber Verification, and Project Glasswing.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="where-used" badge="Ecosystem" title="Where Claude Models Can Be Used">
            <SubGrid
              items={[
                ['The Claude App', 'Available on web, desktop, and mobile for everyday conversation, writing, and analysis.'],
                ['Claude Code', 'Agentic coding from the terminal, web, desktop, and mobile.'],
                ['Claude Security', 'Finds and patches vulnerabilities in a codebase.'],
                ['Claude API & Console', 'For developers building their own custom applications.'],
                ['Tool Integrations', 'Use Claude inside Chrome, Microsoft 365, Google Workspace, and Slack.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="safety-limitations" badge="Responsible AI" title="Training, Safety &amp; Limitations">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">How Claude Is Trained and Kept Safe</h3>
              <p>
                Claude is first trained on large amounts of text to learn language. It is then refined using human
                feedback and Anthropic&apos;s safety methods—including <strong className="text-white">Constitutional AI</strong>,
                where the model is guided by a written set of principles. The goal is for Claude to be{' '}
                <strong className="text-amber-300">helpful, honest, and harmless</strong>.
              </p>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Limitations</h3>
              <ul className="grid sm:grid-cols-2 gap-2 list-disc list-inside text-slate-300 text-sm">
                <li>Can make mistakes or sound confident when wrong—verify important facts.</li>
                <li>Without web search, knowledge stops at its training cutoff.</li>
                <li>Refuses harmful requests, such as building weapons or malware.</li>
              </ul>
            </div>
            <p className="text-xs text-amber-200/90 p-3 rounded-xl bg-amber-500/10 border border-amber-400/20">
              <strong>Note:</strong> Verify the exact 2026 release dates on Anthropic&apos;s official website before final use.
            </p>
          </SectionCard>

          <SectionCard id="comparison-table" badge="At a Glance" title="Claude 1 to 5.6 Evolution Matrix">
            {/* Mobile Tap-Friendly Cards */}
            <div className="sm:hidden space-y-2.5">
              {matrixRows.map(([targetId, gen, yr, tiers, brk]) => (
                <a
                  key={gen}
                  href={`#${targetId}`}
                  className="block p-3.5 rounded-2xl bg-cosmos-800/70 border border-white/10 active:scale-[0.99] transition"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-sm text-amber-300 underline">{gen}</span>
                    <span className="text-xs font-mono text-slate-400 shrink-0">{yr} • {tiers}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">{brk}</div>
                </a>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-amber-300">
                    <th className="py-2.5 pr-4">Generation</th>
                    <th className="py-2.5 pr-4">Year</th>
                    <th className="py-2.5 pr-4">Models / Tiers</th>
                    <th className="py-2.5">Key Breakthrough</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {matrixRows.map(([targetId, gen, yr, tiers, brk]) => (
                    <tr key={gen} className="hover:bg-white/5 transition">
                      <td className="py-2.5 pr-4 font-bold">
                        <a href={`#${targetId}`} className="text-amber-300 underline decoration-amber-500/40 hover:text-amber-200">
                          {gen}
                        </a>
                      </td>
                      <td className="py-2.5 pr-4 text-amber-300 font-mono">{yr}</td>
                      <td className="py-2.5 pr-4 text-slate-300">{tiers}</td>
                      <td className="py-2.5 text-slate-300">{brk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-4">
              <h3 className="text-base sm:text-lg font-bold text-white mb-3">Speed, Capability &amp; Cost Comparison</h3>
              <div className="sm:hidden space-y-2.5 mb-4">
                {[
                  ['Haiku 5.5', 'Fastest', 'Good', 'Lowest', 'Quick, simple, high-volume tasks'],
                  ['Sonnet 5.5 / 5.6', 'Fast', 'Strong', 'Medium', 'Everyday writing, coding, analysis'],
                  ['Opus 5.6', 'Slower', 'Very high', 'Higher', 'Hard, complex, long tasks'],
                  ['Fable / Mythos', 'Varies', 'Highest', 'Highest', 'Most demanding work'],
                ].map(([model, speed, cap, cost, best]) => (
                  <div key={model} className="p-4 rounded-2xl bg-cosmos-800/70 border border-white/10">
                    <div className="font-bold text-amber-300 text-sm mb-1.5">{model}</div>
                    <div className="grid grid-cols-3 gap-2 text-xs text-slate-300 mb-1.5">
                      <div><span className="text-slate-400 block text-[11px]">Speed</span>{speed}</div>
                      <div><span className="text-slate-400 block text-[11px]">Capability</span>{cap}</div>
                      <div><span className="text-slate-400 block text-[11px]">Cost</span>{cost}</div>
                    </div>
                    <div className="text-xs text-emerald-300"><strong>Best use:</strong> {best}</div>
                  </div>
                ))}
              </div>
              <div className="hidden sm:block overflow-x-auto mb-4">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-amber-300">
                      <th className="py-2.5 pr-4">Model</th>
                      <th className="py-2.5 pr-4">Speed</th>
                      <th className="py-2.5 pr-4">Capability</th>
                      <th className="py-2.5 pr-4">Cost</th>
                      <th className="py-2.5">Best use</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {[
                      ['Haiku 5.5', 'Fastest', 'Good', 'Lowest', 'Quick, simple, high-volume tasks'],
                      ['Sonnet 5.5 / 5.6', 'Fast', 'Strong', 'Medium', 'Everyday writing, coding, analysis'],
                      ['Opus 5.6', 'Slower', 'Very high', 'Higher', 'Hard, complex, long tasks'],
                      ['Fable / Mythos', 'Varies', 'Highest', 'Highest', 'Most demanding work'],
                    ].map(([model, speed, cap, cost, best]) => (
                      <tr key={model} className="hover:bg-white/5 transition">
                        <td className="py-2.5 pr-4 font-bold text-amber-300">{model}</td>
                        <td className="py-2.5 pr-4 text-slate-300">{speed}</td>
                        <td className="py-2.5 pr-4 text-slate-300">{cap}</td>
                        <td className="py-2.5 pr-4 text-slate-300">{cost}</td>
                        <td className="py-2.5 text-slate-300">{best}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white mb-3">Quick Guide to Choosing</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  ['Need speed & low cost', 'Haiku'],
                  ['Need an all-rounder', 'Sonnet'],
                  ['Need best standard quality', 'Opus'],
                  ['Need highest capability', 'Fable / Mythos'],
                ].map(([need, pick]) => (
                  <div
                    key={need}
                    className="p-4 rounded-2xl bg-cosmos-800/70 border border-amber-400/20 text-center"
                  >
                    <div className="text-xs text-slate-400 mb-1">{need}</div>
                    <div className="text-sm sm:text-base font-extrabold text-amber-300">{pick}</div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          <SectionCard id="future" badge="Looking Ahead" title="Future of Claude AI &amp; Official References">
            <p>
              Claude continues evolving from answering questions to understanding information, reasoning deeply, and
              completing real-world multi-step tasks safely with human oversight.
            </p>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-white font-semibold flex items-start gap-3">
              <Rocket className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <span>
                From Claude 1 to Claude 5.6: moving from conversational systems toward reliable, controllable AI agents.
              </span>
            </div>
            <div className="pt-2 space-y-1.5 text-xs text-slate-400">
              <div className="font-semibold text-amber-300">Official References:</div>
              <div className="flex flex-wrap gap-3">
                {[
                  ['Anthropic', 'https://www.anthropic.com/'],
                  ['Claude AI', 'https://claude.ai/'],
                  ['Claude Docs', 'https://docs.anthropic.com/'],
                  ['Anthropic News', 'https://www.anthropic.com/news'],
                  ['Models Overview', 'https://docs.anthropic.com/en/docs/about-claude/models/overview'],
                ].map(([label, url]) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber-300 hover:underline"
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
