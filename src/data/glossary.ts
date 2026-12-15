export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  { term: 'Transformer', category: 'Architecture', definition: 'A neural network architecture relying on self-attention mechanisms rather than recurrence or convolutions.' },
  { term: 'Token', category: 'NLP', definition: 'A sub-word unit of text (roughly 4 characters in English) processed by a language model.' },
  { term: 'Self-Attention', category: 'Architecture', definition: 'Mechanism allowing a model to weigh the importance of different tokens in a sequence relative to each other.' },
  { term: 'RLHF', category: 'Training', definition: 'Reinforcement Learning from Human Feedback — aligning model outputs with human preferences.' },
  { term: 'Context Window', category: 'Inference', definition: 'The maximum number of tokens a model can attend to in a single prompt + response.' },
  { term: 'Mixture of Experts (MoE)', category: 'Architecture', definition: 'Sparse architecture activating only a subset of specialized sub-networks per token.' },
  { term: 'Hallucination', category: 'Safety', definition: 'When a language model generates confident-sounding but factually incorrect information.' },
  { term: 'Test-Time Compute', category: 'Reasoning', definition: 'Allocating extra computation during inference for chain-of-thought reasoning and verification.' },
];
