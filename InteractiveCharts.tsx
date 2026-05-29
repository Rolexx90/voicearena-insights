/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DefectTagRank {
  defect: string;
  label: string;
  occurrences: number;
  lossRate: number; // e.g. 0.914
  winRate: number;  // e.g. 0.051
  pLossNoTag: number; // e.g. 0.445
  predictiveLift: number; // e.g. 2.06
  description?: string;
}

export interface ModelProfile {
  model: string;
  winRate: number; // e.g. 0.869
  urv: number;       // % of total appearances
  mildMispron: number;
  severeMispron: number;
  irrPacing: number;
  hallucination: number;
  missingWord: number;
  noise: number;
  isBoldURV?: boolean;
  isBoldSevereMis?: boolean;
  isBoldHallu?: boolean;
}

export interface LanguagePattern {
  language: string;
  label: string;
  topLossPredictor: string;
  topLossPredictorLabel: string;
  lossRate: number;
  lift: number;
  standoutPattern: string;
}

export interface SevereMispronunciationByLanguage {
  model: string;
  arMSA: number; // % or -1 for unavailable
  enUS: number;
  hiIN: number;
  jaJP: number;
  ptBR: number;
  viVN: number;
}

export interface EvaluatorComment {
  lang: string;
  model: string;
  defect: string;
  defectLabel: string;
  comment: string;
}

export interface SurpriseFinding {
  id: number;
  finding: string;
  whyItSurprises: string;
}

export interface BlogTopic {
  title: string;
  claim: string;
  strength: 'Very strong' | 'Strong' | 'Moderate';
}
