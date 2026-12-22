import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, ArrowLeft, Search, Rocket, ExternalLink } from 'lucide-react';

const toc = [
  { id: 'intro', label: 'Introduction' },
  { id: 'key-concepts', label: 'Key Concepts' },
  { id: 'early-claude', label: 'Claude 1 & 2 (2023)' },
  { id: 'claude-3', label: 'Claude 3 (2024)' },
  { id: 'claude-3-5', label: 'Claude 3.5 (2024)' },
  { id: 'claude-3-7', label: 'Claude 3.7 & Code (2025)' },
  { id: 'claude-4', label: 'Claude 4 (2025)' },
  { id: 'claude-4-5', label: 'Claude 4.5 (2025)' },
  { id: 'claude-4-6', label: 'Claude 4.6 (2026)' },
  { id: 'claude-4-7-8', label: 'Opus 4.7 & 4.8 (2026)' },
  { id: 'mythos', label: 'Mythos & Glasswing' },
  { id: 'fable', label: 'Claude Fable (2026)' },
  { id: 'claude-5-5', label: 'Claude 5.5 (2026)' },
  { id: 'models-explained', label: 'Models Explained' },
  { id: 'comparison-table', label: 'Comparison Table' },
  { id: 'where-used', label: 'Where Claude Is Used' },
  { id: 'safety-limitations', label: 'Training, Safety & Limits' },
  { id: 'overview', label: 'Overall Evolution' },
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
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className="glass-panel rounded-3xl p-5 sm:p-8 scroll-mt-24 border border-amber-400/15"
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
          <button
            key={name}
            type="button"
            onClick={() => setOpenIdx(isOpen ? null : idx)}
            className={`text-left p-4 rounded-2xl border transition ${
              isOpen
                ? 'bg-amber-500/10 border-amber-400/50'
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
            {isOpen && (
              <div className="mt-2.5 pt-2.5 border-t border-white/10 text-xs text-emerald-300 leading-relaxed">
                <strong>Purpose &amp; Use Case:</strong> {desc}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const ClaudeEvolution: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredToc = toc.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        to="/top-ai"
        className="inline-flex items-center gap-2 text-amber-300 hover:underline mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Top 5 AI
      </Link>

      <div className="mb-8 sm:mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold mb-4">
          <Brain className="w-3.5 h-3.5" />
          THE COMPLETE EVOLUTION (2023–2026)
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight">
          Claude AI <span className="text-amber-300">Evolution</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mb-6">
          From Claude 1 in 2023 to Claude 5.5 in 2026 — every generation, Artifacts, Computer Use, Claude Code, Mythos, and Fable explained clearly.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Claude chapters (e.g. 3.5, Opus, Mythos)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden -mx-4 px-4 mb-6 overflow-x-auto pb-2 flex gap-2">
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
              Claude is a family of artificial intelligence models developed by <strong className="text-white">Anthropic</strong>,
              an AI safety and research company founded in 2021. Introduced in 2023 to create helpful, reliable, and safe AI
              assistants, Claude evolved from natural-language Q&amp;A and summarization into multimodal understanding,
              complex coding, extended reasoning, tool use, and autonomous AI agents.
            </p>
          </SectionCard>

          <SectionCard id="key-concepts" badge="Foundations" title="Key Concepts">
            <p className="mb-2">
              Understanding these six concepts helps clarify how Claude models work and differ from one another:
            </p>
            <SubGrid
              items={[
                ['Token', 'The small piece of text (a word or part of a word) that a model reads and writes. Usage and limits are measured in tokens.'],
                ['Context window', 'How much text the model can keep in mind at once. Claude 2.1 introduced a 200K token window, and later models kept long context as a focus.'],
                ['Multimodal', 'Able to understand more than text. Claude can read images, screenshots, charts, and PDFs.'],
                ['Reasoning', 'The ability to think step by step before answering—helping with math, logic, and complex coding.'],
                ['Tool use', 'The ability to call tools such as web search, code execution, and file creation.'],
                ['Agent', 'A model that plans and completes multi-step tasks on its own using tools.'],
              ]}
            />
            <div className="mt-3 p-3.5 rounded-2xl bg-cosmos-950/70 border border-amber-400/20 font-mono text-xs sm:text-sm text-amber-300 text-center">
              Haiku &rarr; Sonnet &rarr; Opus &rarr; Mythos tier
            </div>
          </SectionCard>

          <SectionCard id="early-claude" badge="2023" title="The Early Claude Models (Claude 1 &amp; Claude 2)">
            <SubGrid
              items={[
                ['Claude 1.0', 'Marked Anthropic’s conversational AI debut for Q&A, writing, summarization, and basic coding.'],
                ['Claude Instant', 'Faster, more affordable model for quick Q&A, customer support, and short-form writing.'],
                ['Claude 1.1, 1.2 & 1.3', 'Incremental refinements improving conversational accuracy, instruction following, and text generation.'],
                ['Claude 2 (July 2023)', 'Major upgrade in coding, mathematical reasoning, detailed writing, and public chatbot access.'],
                ['Claude 2.1 (Nov 2023)', 'Introduced an ~200,000-token context window, better long-document analysis, and reduced hallucinations.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-3" badge="March 2024" title="The Multimodal Revolution – Claude 3">
            <p>
              In March 2024, Anthropic introduced three model tiers under one multimodal family supporting both text and images:
            </p>
            <SubGrid
              items={[
                ['Claude 3 Haiku', 'Fastest and most affordable tier for classification, extraction, customer support, and image understanding.'],
                ['Claude 3 Sonnet', 'Balanced speed and intelligence for programming, debugging, data analysis, and business workflows.'],
                ['Claude 3 Opus', 'Flagship tier for advanced math reasoning, complex coding, scientific explanations, and deep research.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-3-5" badge="June – October 2024" title="Claude 3.5 Generation">
            <SubGrid
              items={[
                ['Claude 3.5 Sonnet (June 2024)', 'Outperformed Claude 3 Opus at higher speed; introduced Artifacts workspace for live websites, React, and diagrams.'],
                ['Claude 3.5 Sonnet (Oct 2024)', 'Added experimental Computer Use—interpreting screenshots, moving cursors, clicking, and typing in apps.'],
                ['Claude 3.5 Haiku (Oct 2024)', 'Brought stronger coding, reasoning, and instruction following to the fast, low-cost tier.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-3-7" badge="February 2025" title="Reasoning &amp; Agentic Coding – Claude 3.7">
            <SubGrid
              items={[
                ['Claude 3.7 Sonnet (Hybrid Reasoning)', 'First hybrid reasoning model: choose Standard mode for fast answers or Extended Thinking mode for step-by-step math and coding.'],
                ['Claude Code', 'Terminal coding agent that reads repositories, edits files, runs tests, and debugs real software projects.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4" badge="May – August 2025" title="Claude 4 Generation">
            <SubGrid
              items={[
                ['Claude Opus 4', 'Built for multi-file code development, advanced debugging, and long-running agent workflows.'],
                ['Claude Sonnet 4', 'Balanced intelligence and speed for full-stack development, agentic tool usage, and analysis.'],
                ['Claude Opus 4.1 (Aug 2025)', 'Upgraded multi-file editing, debugging accuracy, research, data analysis, and task planning.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4-5" badge="Sep – Nov 2025" title="Claude 4.5 Generation">
            <SubGrid
              items={[
                ['Claude Sonnet 4.5 (Sep 2025)', 'Developed for complex software engineering, AI agents, computer use, and tool coordination.'],
                ['Claude Haiku 4.5 (Oct 2025)', 'Fast, efficient text, coding, image understanding, and high-volume agent workflows.'],
                ['Claude Opus 4.5 (Nov 2025)', 'Advanced engineering, spreadsheets, presentations, document creation, and token efficiency.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4-6" badge="February 2026" title="Claude 4.6 Generation">
            <SubGrid
              items={[
                ['Claude Opus 4.6 (Feb 5, 2026)', 'Advanced software development, code review, financial analysis, and 1M-token context window (beta).'],
                ['Claude Sonnet 4.6 (Feb 17, 2026)', 'Improved full-stack development, computer interaction, visual design, and 1M-token context (beta).'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-4-7-8" badge="2026" title="Claude Opus 4.7 &amp; 4.8">
            <SubGrid
              items={[
                ['Claude Opus 4.7', 'Focused on complex reasoning, software engineering, computer use, and long-context knowledge work.'],
                ['Claude Opus 4.8', 'Continued advancements in long-running tasks, large-context processing, and agentic software workflows.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="mythos" badge="Frontier Research • 2026" title="Claude Mythos Preview &amp; Project Glasswing">
            <SubGrid
              items={[
                ['Claude Mythos Preview', 'Frontier research model for deep code analysis, identifying software vulnerabilities, and defensive security research.'],
                ['Project Glasswing', 'Defensive cybersecurity initiative uniting Anthropic, AWS, Apple, Google, Microsoft, NVIDIA, Cisco, and CrowdStrike.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="fable" badge="2026" title="Claude Fable Generation (5, 5.1, 5.2)">
            <SubGrid
              items={[
                ['Claude Fable 5', 'Advanced model tier for demanding reasoning, detailed research, and long-running agent tasks.'],
                ['Claude Fable 5.1 & 5.2', 'Expanded multi-step task planning, tool usage, and long-horizon complex knowledge work.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="claude-5-5" badge="2026" title="Claude 5.5 Generation">
            <SubGrid
              items={[
                ['Claude Opus 5.5', 'Designed for long-running software development, complex research, and knowledge-work automation.'],
                ['Claude Sonnet 5.5', 'Balanced intelligence and speed for everyday coding, bug fixing, data analysis, and enterprise workflows.'],
                ['Claude Haiku 5.5', 'Fast, high-volume AI for Q&A, information extraction, classification, and automated routing.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="models-explained" badge="Tier Guide • Current Lineup" title="Claude Models Explained">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">How the Models Are Organized</h3>
              <p>
                Claude models come in tiers. Smaller models are faster and cheaper, and larger ones are more capable
                but slower and costlier. Anthropic offers several so people can pick the right balance of speed, cost,
                and ability for the job.
              </p>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Current Models</h3>
              <SubGrid
                items={[
                  [
                    'Claude Haiku 5.5 (claude-haiku-5-5)',
                    'The fastest and lightest model. Best for quick, simple tasks such as short answers, classification, summaries, and apps that need instant replies at low cost.',
                  ],
                  [
                    'Claude Sonnet 5.5 (claude-sonnet-5-5)',
                    'The balanced everyday model. Smart and efficient, handling writing, coding, analysis, and research well without being slow or expensive.',
                  ],
                  [
                    'Claude Sonnet 5.6 (claude-sonnet-5-6)',
                    'The newer Sonnet. Has the same balanced role as Sonnet 5.5 and is the latest version of the everyday tier.',
                  ],
                  [
                    'Claude Opus 5.6 (claude-opus-5-6)',
                    'The most capable model of the standard tiers. Best for hard problems such as complex coding, deep analysis, and long multi-step tasks, where quality matters more than speed.',
                  ],
                  [
                    'Claude Fable 5.2 (claude-fable-5-2)',
                    'A top-tier model from the Mythos generation. Shares the same underlying model as Mythos 5.2, but adds extra safety measures for biology and cybersecurity.',
                  ],
                ]}
              />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">The Mythos Tier</h3>
              <p className="mb-3">
                The Mythos tier sits above Opus and is Anthropic&apos;s most powerful class of model.
              </p>
              <SubGrid
                items={[
                  [
                    'Claude Mythos 5.2',
                    'The current Mythos-generation model, sharing its underlying model with Fable 5.2.',
                  ],
                  [
                    'Claude Mythos Preview',
                    'The first Mythos-class model. Not public and used only by a small number of trusted organizations through Project Glasswing.',
                  ],
                ]}
              />
              <div className="mt-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/25 text-xs sm:text-sm text-amber-200 leading-relaxed">
                <strong>Release &amp; Access Timeline:</strong> Fable 5 and Mythos 5 were first released on{' '}
                <strong>June 9, 2026</strong>. Access was suspended on <strong>June 12, 2026</strong> to comply with
                U.S. Department of Commerce export controls. The controls were lifted on <strong>June 30</strong>, and
                access was restored on <strong>July 1, 2026</strong>.
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Earlier Models</h3>
              <ul className="grid sm:grid-cols-2 gap-2 list-disc list-inside text-slate-300 text-xs sm:text-sm">
                <li><strong>Claude 1 &amp; Claude Instant (2023):</strong> First versions; Instant was the faster, cheaper option.</li>
                <li><strong>Claude 2 &amp; 2.1 (2023):</strong> Public chatbot, better coding, and a 200K token context window.</li>
                <li><strong>Claude 3 family (2024):</strong> Introduced Haiku, Sonnet, and Opus tiers plus image understanding.</li>
                <li><strong>Claude 3.5 Sonnet &amp; Haiku (2024):</strong> Stronger performance, Artifacts, and computer use.</li>
                <li><strong>Claude 3.7 Sonnet (2025):</strong> The first hybrid reasoning model.</li>
                <li><strong>Claude 4, 4.1 &amp; 4.5 families (2025):</strong> Better coding and long, agent-style tasks.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Quick Guide to Choosing</h3>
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

          <SectionCard id="comparison-table" badge="At a Glance" title="Claude Model Comparison Table">
            {/* Mobile Tap-Friendly Cards */}
            <div className="sm:hidden space-y-2.5">
              {[
                ['Haiku 5.5', 'Fastest', 'Good', 'Lowest', 'Quick, simple, high-volume tasks'],
                ['Sonnet 5.5 / 5.6', 'Fast', 'Strong', 'Medium', 'Everyday writing, coding, analysis'],
                ['Opus 5.6', 'Slower', 'Very high', 'Higher', 'Hard, complex, long tasks'],
                ['Fable / Mythos', 'Varies', 'Highest', 'Highest', 'Most demanding work'],
              ].map(([model, speed, cap, cost, best]) => (
                <div
                  key={model}
                  className="p-4 rounded-2xl bg-cosmos-800/70 border border-white/10"
                >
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

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto">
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

          <SectionCard id="overview" badge="2023 → 2026" title="Overall Evolution of Claude AI">
            <SubGrid
              items={[
                ['2023: Claude 1 & 2', 'Conversational AI, ~200K context, and improved document analysis.'],
                ['2024: Claude 3 & 3.5', 'Haiku/Sonnet/Opus tiers, multimodal vision, Artifacts, and Computer Use.'],
                ['2025: Claude 3.7, 4 & 4.5', 'Hybrid reasoning, Claude Code, and multi-step agentic engineering.'],
                ['2026: Claude 4.6, Mythos, Fable & 5.5', '1M context beta, defensive cybersecurity, and long-horizon autonomous workflows.'],
              ]}
            />
          </SectionCard>

          <SectionCard id="future" badge="Looking Ahead" title="Future of Claude AI &amp; Official References">
            <p>
              Claude continues evolving from answering questions to understanding information, reasoning deeply, and
              completing real-world multi-step tasks safely with human oversight.
            </p>
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-white font-semibold flex items-start gap-3">
              <Rocket className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <span>
                From Claude 1 to Claude 5.5: moving from conversational systems toward reliable, controllable AI agents.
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
