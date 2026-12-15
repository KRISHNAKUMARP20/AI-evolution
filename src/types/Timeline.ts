export interface TimelineEvent {
  id: string;
  year: string;
  date: string;
  title: string;
  modelId?: string;
  category: 'Foundation' | 'Scaling' | 'Alignment' | 'Multimodal' | 'Reasoning';
  summary: string;
  impact: string;
  highlights: string[];
  color: string;
}
