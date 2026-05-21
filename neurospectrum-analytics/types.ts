export type NeuroType = 'ADHD' | 'Autism' | 'AuDHD' | 'HSP' | 'Neurotypical';

export interface AssessmentQuestion {
  id: number;
  text: string;
  categoryHint: NeuroType[]; // Hints at what this question targets primarily
  type: 'scale' | 'boolean'; // 1-5 scale or Yes/No
}

export interface AssessmentAnswer {
  questionId: number;
  value: number; // 1-5 for scale, 0/1 for boolean
  questionText: string;
}

export interface AnalysisResult {
  composition: {
    name: NeuroType;
    value: number; // Percentage 0-100
    color: string;
    description: string;
  }[];
  summary: string;
  superpowers: {
    title: string;
    description: string;
    relatedType: NeuroType;
  }[];
  growthPotential: {
    strategy: string;
    description: string;
  }[];
  clinicalObservations: string;
}

export enum AppState {
  WELCOME = 'WELCOME',
  ASSESSMENT = 'ASSESSMENT',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
}