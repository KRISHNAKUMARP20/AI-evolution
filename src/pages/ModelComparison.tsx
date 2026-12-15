import React from 'react';
import { ModelComparisonChart } from '../components/models/ModelComparison';

export const ModelComparison: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <h1 className="text-4xl font-black gradient-text mb-3">Model Comparison</h1>
        <p className="text-slate-400">
          Quantitative benchmark progression across generations of GPT models.
        </p>
      </div>
      <ModelComparisonChart />
    </div>
  );
};
