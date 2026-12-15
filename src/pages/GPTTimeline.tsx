import React from 'react';
import { motion } from 'framer-motion';
import { EvolutionTimeline } from '../components/timeline/EvolutionTimeline';

export const GPTTimeline: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <h1 className="text-4xl sm:text-5xl font-black mb-4">
          <span className="gradient-text">GPT Evolution Timeline</span>
        </h1>
        <p className="text-slate-300 text-lg">
          Scroll through the breakthroughs from the 2017 Transformer paper to GPT-5&apos;s
          deliberative reasoning era.
        </p>
      </motion.div>
      <EvolutionTimeline />
    </div>
  );
};
