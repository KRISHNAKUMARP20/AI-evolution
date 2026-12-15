export interface GPTModel {
  id: string;
  name: string;
  version: string;
  releaseDate: string;
  parameters: string;
  parameterCountBillions: number;
  contextWindow: string;
  contextTokens: number;
  trainingData: string;
  architecture: string;
  modalities: string[];
  keyBreakthrough: string;
  description: string;
  benchmarks: {
    mmlu: number;
    humanEval: number;
    gsm8k: number;
    reasoning: number;
  };
  color: string;
  gradient: string;
  image: string;
  featured?: boolean;
}
