import React, { useState } from 'react';
import { quizQuestions } from '../data/quizQuestions';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

export const Quiz: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = quizQuestions[current];

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 < quizQuestions.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h1 className="text-4xl font-black gradient-text mb-3">GPT Evolution Quiz</h1>
      <p className="text-slate-400 mb-8">Test your knowledge of Transformers, RLHF, and GPT milestones.</p>

      {finished ? (
        <div className="glass-panel rounded-3xl p-8 text-center">
          <div className="text-5xl font-black text-cyan-400 mb-3">
            {score} / {quizQuestions.length}
          </div>
          <p className="text-slate-300 mb-6">
            You scored {Math.round((score / quizQuestions.length) * 100)}%
          </p>
          <button
            onClick={reset}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-8">
          <div className="flex justify-between text-xs text-slate-400 mb-4">
            <span>Question {current + 1} of {quizQuestions.length}</span>
            <span>{q.category} • {q.difficulty}</span>
          </div>
          <h2 className="text-xl font-bold text-white mb-6">{q.question}</h2>
          <div className="space-y-3 mb-6">
            {q.options.map((opt, idx) => {
              const isCorrect = idx === q.correctIndex;
              const isSelected = idx === selected;
              let style = 'glass-panel hover:border-cyan-400/50 text-slate-200';
              if (selected !== null) {
                if (isCorrect) style = 'bg-emerald-500/20 border border-emerald-400 text-emerald-200';
                else if (isSelected) style = 'bg-rose-500/20 border border-rose-400 text-rose-200';
              }
              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 rounded-xl transition flex items-center justify-between ${style}`}
                >
                  <span>{opt}</span>
                  {selected !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                  {selected !== null && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400" />}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className="p-4 rounded-xl bg-cosmos-800/80 text-sm text-slate-300 mb-6">
              {q.explanation}
            </div>
          )}
          {selected !== null && (
            <button
              onClick={next}
              className="px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition"
            >
              {current + 1 < quizQuestions.length ? 'Next Question' : 'Finish Quiz'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
