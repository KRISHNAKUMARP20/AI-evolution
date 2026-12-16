import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Layers, ShieldAlert, Sparkles } from 'lucide-react';

const toc = [
  { id: 'sec-1', label: '1. Introduction to ChatGPT' },
  { id: 'sec-2', label: '2. What is AI?' },
  { id: 'sec-3', label: '3. What Does GPT Mean?' },
  { id: 'sec-4', label: '4. ChatGPT vs GPT' },
  { id: 'sec-5', label: '5. History & Evolution' },
  { id: 'sec-6', label: '6. How ChatGPT Works' },
  { id: 'sec-7', label: '7. Transformer Architecture' },
  { id: 'sec-8', label: '8. How ChatGPT is Trained' },
  { id: 'sec-9', label: '9. AI Technologies' },
  { id: 'sec-10', label: '10. Types of GPT Models' },
  { id: 'sec-11', label: '11. Features & Capabilities' },
  { id: 'sec-12', label: '12. ChatGPT vs Search' },
  { id: 'sec-13', label: '13. Real-World Applications' },
  { id: 'sec-14', label: '14. Limitations' },
  { id: 'sec-15', label: '15. Safety & Ethics' },
  { id: 'sec-16', label: '16. Future of ChatGPT' },
  { id: 'sec-17', label: '17. Glossary' },
  { id: 'sec-18', label: '18. Conclusion' },
];

const SectionCard: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({
  id,
  title,
  children,
}) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.45 }}
    className="glass-panel rounded-3xl p-6 sm:p-8 scroll-mt-24"
  >
    <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 gradient-text">
      {title}
    </h2>
    <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
      {children}
    </div>
  </motion.section>
);

export const CompleteGuide: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          COMPLETE 18-CHAPTER GUIDE
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white mb-3">
          CHATGPT &ndash; Complete Guide to{' '}
          <span className="gradient-text">Artificial Intelligence</span>
        </h1>
        <p className="text-slate-400">
          Everything from Narrow AI and Transformers to GPT-5, RLHF training, safety, and the future of AI.
        </p>
      </div>

      {/* Mobile Quick Chapter Bar */}
      <div className="lg:hidden mb-6 overflow-x-auto pb-2 flex gap-2">
        {toc.map((item) => (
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
        {/* Sticky Table of Contents */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-24 glass-panel rounded-2xl p-4 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3 px-2">
            Chapters
          </div>
          <nav className="space-y-1">
            {toc.map((item) => (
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

        {/* Main 18 Sections */}
        <div className="lg:col-span-3 space-y-8">
          <SectionCard id="sec-1" title="1. Introduction to ChatGPT">
            <p>
              ChatGPT is an Artificial Intelligence (AI) conversational system developed by OpenAI. It allows people to
              communicate with computers using natural human language. Users can type questions, give instructions,
              upload supported files, share images, and interact through voice.
            </p>
            <ul className="grid sm:grid-cols-2 gap-2 list-disc list-inside text-slate-300">
              <li>Learning and explaining educational subjects</li>
              <li>Writing essays, emails, reports, and documents</li>
              <li>Creating and debugging computer programs</li>
              <li>Translating between languages</li>
              <li>Summarising documents and long articles</li>
              <li>Analysing data and solving mathematical problems</li>
              <li>Generating and understanding images</li>
              <li>Brainstorming ideas and planning projects</li>
              <li>Researching information using search tools</li>
              <li>Completing multi-step tasks with supported tools</li>
            </ul>
            <p className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-200 font-medium">
              Main idea: ChatGPT is an AI assistant designed to help people understand information, create content,
              solve problems, and complete tasks through conversation.
            </p>
          </SectionCard>

          <SectionCard id="sec-2" title="2. What is Artificial Intelligence?">
            <p>
              Artificial Intelligence is a branch of computer science that develops computer systems capable of
              performing tasks that normally require human-like intelligence—such as recognising images, understanding
              speech, translating languages, identifying patterns, and making predictions.
            </p>
            <div className="grid md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-cosmos-800/70 border border-white/10">
                <h3 className="font-bold text-white mb-1">1. Narrow AI (ANI)</h3>
                <p className="text-xs text-slate-300">
                  Designed for specific tasks: voice assistants, face recognition, spam detection, recommendations, and chatbots.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/70 border border-white/10">
                <h3 className="font-bold text-white mb-1">2. Artificial General Intelligence (AGI)</h3>
                <p className="text-xs text-slate-300">
                  Proposed AI capable of human-level learning across broad tasks. Remains a research goal; current ChatGPT models have not achieved it.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-cosmos-800/70 border border-white/10">
                <h3 className="font-bold text-white mb-1">3. Artificial Superintelligence (ASI)</h3>
                <p className="text-xs text-slate-300">
                  Hypothetical intelligence significantly exceeding human capabilities across many areas. A theoretical concept, not an existing technology.
                </p>
              </div>
            </div>
          </SectionCard>

          <SectionCard id="sec-3" title="3. What Does GPT Mean?">
            <p>GPT stands for <strong className="text-white">Generative Pre-trained Transformer</strong>:</p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-cosmos-800/60 border border-white/5">
                <div className="font-bold text-cyan-300 mb-1">Generative</div>
                <p className="text-xs">Creates new content—text, code, summaries, ideas, and images—from a prompt.</p>
              </div>
              <div className="p-4 rounded-xl bg-cosmos-800/60 border border-white/5">
                <div className="font-bold text-purple-300 mb-1">Pre-trained</div>
                <p className="text-xs">Learns language patterns, facts, and relationships from large data collections before task adaptation.</p>
              </div>
              <div className="p-4 rounded-xl bg-cosmos-800/60 border border-white/5">
                <div className="font-bold text-emerald-300 mb-1">Transformer</div>
                <p className="text-xs">2017 neural network architecture using attention to process relationships between input tokens.</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard id="sec-4" title="4. What is ChatGPT and What is GPT?">
            <p>
              <strong className="text-white">GPT:</strong> The underlying AI model or model family that processes information and generates outputs.
            </p>
            <p>
              <strong className="text-white">ChatGPT:</strong> The application and service through which people interact with AI models—providing conversations, file handling, voice, image capabilities, and search.
            </p>
          </SectionCard>

          <SectionCard id="sec-5" title="5. History and Evolution of GPT">
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                ['GPT-1 (2018)', 'Early demonstration of Transformer pre-training + task-specific adaptation.'],
                ['GPT-2 (2019)', 'Larger-scale modelling with coherent multi-paragraph text generation.'],
                ['GPT-3 (2020)', 'Massive scale unlocking few-shot & zero-shot prompting and code assistance.'],
                ['InstructGPT (2022)', 'Introduced human demonstrations and RLHF for instruction following.'],
                ['ChatGPT (Nov 30, 2022)', 'Conversational research preview powered by GPT-3.5.'],
                ['GPT-4 (2023)', 'Stronger reasoning, complex instructions, and image input support.'],
                ['GPT-4o (2024)', 'Omni-modal native design across text, image, and real-time audio.'],
                ['o1, o3 & o4-mini (2024–2025)', 'Reasoning-focused branch spending more compute on difficult problems.'],
                ['GPT-5 (2025)', 'Unified model experience with stronger general-purpose intelligence.'],
                ['GPT-6 & Later (2026+)', 'Next-generation autonomous agentic intelligence, 2M+ context, and native multimodal reasoning.'],
              ].map(([title, desc]) => (
                <div key={title} className="p-4 rounded-xl bg-cosmos-800/60 border border-white/5">
                  <div className="font-bold text-cyan-300 text-sm">{title}</div>
                  <div className="text-xs text-slate-300 mt-1">{desc}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-amber-300/90">
              Important: Evolution is a branching model family tree (GPT language models, GPT-4o multimodal, and o-series reasoning), not a single straight line.
            </p>
          </SectionCard>

          <SectionCard id="sec-6" title="6. How Does ChatGPT Work?">
            <div className="p-3 rounded-xl bg-cosmos-950 font-mono text-xs text-cyan-300 text-center">
              User Input &rarr; Tokenization &rarr; Embeddings &rarr; Transformer Processing &rarr; Output Prediction &rarr; Generated Response
            </div>
            <ol className="list-decimal list-inside space-y-2">
              <li><strong className="text-white">User Input:</strong> Enter a question or instruction (e.g., &ldquo;What is Java?&rdquo;).</li>
              <li><strong className="text-white">Tokenization:</strong> Text is split into sub-word units called tokens.</li>
              <li><strong className="text-white">Embeddings:</strong> Tokens convert into numerical vectors capturing meaning.</li>
              <li><strong className="text-white">Transformer Processing:</strong> Attention layers identify relationships between words and pronouns.</li>
              <li><strong className="text-white">Predicting the Next Token:</strong> Calculates probability scores for candidate next tokens.</li>
              <li><strong className="text-white">Response Generation:</strong> Generates output token by token until complete.</li>
            </ol>
          </SectionCard>

          <SectionCard id="sec-7" title="7. Transformer Architecture">
            <p>
              Core components include <strong className="text-white">Input Embedding</strong>, <strong className="text-white">Positional Information</strong>, <strong className="text-white">Self-Attention</strong> (resolving references like &ldquo;it&rdquo; in a sentence), <strong className="text-white">Feed-Forward Networks</strong>, <strong className="text-white">Multiple Layers</strong>, and the <strong className="text-white">Output Layer</strong>.
            </p>
          </SectionCard>

          <SectionCard id="sec-8" title="8. How is ChatGPT Trained?">
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {[
                ['Stage 1: Data Collection', 'Publicly available data, partnerships, and trainer-generated examples.'],
                ['Stage 2: Data Preparation', 'Filtering, formatting, deduplication, and safety checks.'],
                ['Stage 3: Pre-training', 'Predicting next/missing tokens across massive corpora.'],
                ['Stage 4: Supervised Fine-Tuning', 'Training on curated instruction-response demonstrations.'],
                ['Stage 5: Human Feedback (RLHF)', 'Human preference rankings guide reinforcement learning.'],
                ['Stage 6: Evaluation & Testing', 'Testing accuracy, reasoning, coding, safety, and reliability.'],
                ['Stage 7: Deployment', 'Serving trained parameters via ChatGPT and developer APIs (inference).'],
              ].map(([s, d]) => (
                <div key={s} className="p-3.5 rounded-xl bg-cosmos-800/60 border border-white/5">
                  <div className="font-bold text-white">{s}</div>
                  <div className="text-slate-300 mt-1">{d}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="sec-9" title="9. Important AI Technologies Behind ChatGPT">
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              {[
                ['Machine Learning (ML)', 'Learning patterns from data to make predictions.'],
                ['Deep Learning (DL)', 'Multi-layer neural networks learning complex representations.'],
                ['Natural Language Processing (NLP)', 'Enabling computers to process human language.'],
                ['Large Language Models (LLMs)', 'Models trained on vast corpora to understand and generate text.'],
                ['Neural Networks', 'Interconnected mathematical units learning from data.'],
                ['Reinforcement Learning', 'Using reward signals to improve behaviour.'],
                ['Computer Vision', 'Interpreting visual information such as images.'],
                ['Multimodal AI', 'Working across text, images, audio, and video.'],
              ].map(([t, d]) => (
                <div key={t} className="p-3 rounded-xl bg-cosmos-800/50 border border-white/5">
                  <span className="font-bold text-cyan-300">{t}:</span> {d}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="sec-10" title="10. Different Types of GPT Models">
            <ul className="list-disc list-inside space-y-1.5">
              <li><strong className="text-white">General-Purpose Models:</strong> Broad writing, explanation, coding, and analysis.</li>
              <li><strong className="text-white">Reasoning Models:</strong> Extra computation for multi-step problem solving.</li>
              <li><strong className="text-white">Multimodal Models:</strong> Process and generate text, images, and audio.</li>
              <li><strong className="text-white">Smaller &amp; Efficient Models:</strong> Optimized for speed, resource usage, and cost.</li>
              <li><strong className="text-white">Coding-Focused Models:</strong> Specialized for software development and code analysis.</li>
            </ul>
          </SectionCard>

          <SectionCard id="sec-11" title="11. ChatGPT Features and Capabilities">
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              {[
                '1. Text Generation',
                '2. Question Answering',
                '3. Coding Assistance (Java, Python, JS, C/C++, SQL, PHP)',
                '4. Image Understanding',
                '5. Image Generation',
                '6. Voice Interaction',
                '7. File Analysis',
                '8. Web Search',
                '9. Data Analysis',
                '10. Translation',
                '11. Learning Assistance',
                '12. Multi-step Task Assistance',
              ].map((feat) => (
                <div key={feat} className="p-3 rounded-xl bg-cosmos-800/60 border border-white/5 text-slate-200 font-medium">
                  {feat}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="sec-12" title="12. ChatGPT vs Traditional Search Engines">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-cyan-300">
                    <th className="py-2.5 pr-4">Feature</th>
                    <th className="py-2.5 pr-4">ChatGPT</th>
                    <th className="py-2.5">Traditional Search Engine</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    ['Main purpose', 'Conversational assistance', 'Finding web pages'],
                    ['Response', 'Generates an answer', 'Displays search results'],
                    ['Follow-up questions', 'Supports conversation', 'Usually requires a new search'],
                    ['Content creation', 'Can generate content', 'Mainly finds existing content'],
                    ['Coding assistance', 'Can explain and generate code', 'Finds tutorials and examples'],
                    ['Current information', 'Depends on search tools', 'Searches indexed web content'],
                    ['Reliability', 'Can make mistakes', 'Search results also require evaluation'],
                  ].map(([f, c, s]) => (
                    <tr key={f}>
                      <td className="py-2.5 pr-4 font-semibold text-white">{f}</td>
                      <td className="py-2.5 pr-4 text-slate-300">{c}</td>
                      <td className="py-2.5 text-slate-400">{s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          <SectionCard id="sec-13" title="13. Real-World Applications of ChatGPT">
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              {[
                ['Education', 'Explaining lessons, exam notes, practice problems, and quizzes.'],
                ['Software Development', 'Writing programs, debugging, explaining algorithms, and code reviews.'],
                ['Business', 'Preparing reports, drafting emails, and supporting customer service.'],
                ['Healthcare Information', 'Explaining general terminology (not a replacement for medical professionals).'],
                ['Research', 'Summarising material, comparing concepts, and organising questions.'],
                ['Creative Work', 'Story ideas, scripts, marketing content, and brainstorming.'],
              ].map(([area, desc]) => (
                <div key={area} className="p-4 rounded-xl bg-cosmos-800/60 border border-white/5">
                  <div className="font-bold text-white mb-1">{area}</div>
                  <div className="text-slate-300">{desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="sec-14" title="14. Limitations of ChatGPT">
            <ul className="list-disc list-inside space-y-1.5">
              <li><strong className="text-white">Hallucinations:</strong> May generate confident but inaccurate or fabricated information.</li>
              <li><strong className="text-white">Outdated Information:</strong> May lack recent events unless retrieved via tools.</li>
              <li><strong className="text-white">Context Limitations:</strong> Limits on how much information can be processed at once.</li>
              <li><strong className="text-white">Mathematical &amp; Programming Errors:</strong> May make calculation or code bugs.</li>
              <li><strong className="text-white">Bias &amp; Lack of Consciousness:</strong> Can reflect training biases and has no human feelings.</li>
              <li><strong className="text-white">Privacy:</strong> Avoid sharing passwords or sensitive financial credentials.</li>
            </ul>
          </SectionCard>

          <SectionCard id="sec-15" title="15. AI Safety, Security, and Ethics">
            <div className="flex flex-wrap gap-2">
              {['Privacy', 'Security', 'Fairness', 'Transparency', 'Human Oversight', 'Content Safety', 'Accountability'].map(
                (item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" /> {item}
                  </span>
                )
              )}
            </div>
          </SectionCard>

          <SectionCard id="sec-16" title="16. The Future of ChatGPT">
            <p>
              Future directions include <strong className="text-white">Advanced Reasoning</strong>,{' '}
              <strong className="text-white">AI Agents</strong>,{' '}
              <strong className="text-white">Multimodal Interaction</strong>,{' '}
              <strong className="text-white">Personalised Learning</strong>,{' '}
              <strong className="text-white">Software Engineering</strong>,{' '}
              <strong className="text-white">Robotics</strong>, and ongoing{' '}
              <strong className="text-white">AGI Research</strong>.
            </p>
          </SectionCard>

          <SectionCard id="sec-17" title="17. Glossary of Important AI Terms">
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
              {[
                ['AI', 'Artificial Intelligence'],
                ['ML / DL', 'Machine Learning / Deep Learning'],
                ['NLP / LLM', 'Natural Language Processing / Large Language Model'],
                ['GPT', 'Generative Pre-trained Transformer'],
                ['Token', 'A unit of text processed by a model'],
                ['Embedding', 'Numerical representation of information'],
                ['RLHF', 'Reinforcement Learning from Human Feedback'],
                ['Hallucination', 'Inaccurate or fabricated AI-generated answer'],
              ].map(([k, v]) => (
                <div key={k} className="p-3 rounded-xl bg-cosmos-800/50 border border-white/5">
                  <span className="font-bold text-cyan-300">{k}:</span> {v}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard id="sec-18" title="18. Conclusion">
            <p>
              ChatGPT represents a landmark development in Artificial Intelligence—combining language modelling,
              transformer architecture, machine learning, and deep learning to support natural-language interaction.
              Understanding how it works, what it can do, and where its limitations exist is essential for using AI responsibly.
            </p>
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/15 to-purple-500/15 border border-cyan-400/30 text-white font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
              Explore GPT UNIVERSE &ndash; Discover the technology, understand the models, and follow the evolution of Artificial Intelligence.
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};
