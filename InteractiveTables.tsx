/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DefectTagRank, ModelProfile, LanguagePattern, SevereMispronunciationByLanguage, EvaluatorComment, SurpriseFinding, BlogTopic } from './types';

export const METADATA = {
  totalVotes: 44387,
  totalModels: 9,
  totalDefects: 67263,
  totalLanguages: 6,
};

export const DEFECTS_DATA: DefectTagRank[] = [
  {
    defect: 'severe_mispronunciation',
    label: 'Severe Mispronunciation',
    occurrences: 10641,
    lossRate: 91.4,
    winRate: 5.1,
    pLossNoTag: 44.5,
    predictiveLift: 2.06,
    description: 'Critical articulation failure where key words (e.g. brand names, locations, technical terminology) are unrecognizable.'
  },
  {
    defect: 'hallucination_extra_content',
    label: 'Hallucination / Extra Content',
    occurrences: 5236,
    lossRate: 86.2,
    winRate: 8.3,
    pLossNoTag: 47.7,
    predictiveLift: 1.81,
    description: 'Inclusion of extra phonemes, digits, words, or structural patterns that were completely absent from the source script.'
  },
  {
    defect: 'unnatural_robotic_voice',
    label: 'Unnatural Robotic Voice',
    occurrences: 16873,
    lossRate: 84.9,
    winRate: 10.5,
    pLossNoTag: 40.2,
    predictiveLift: 2.11,
    description: 'Loss of human prosody, characterized by mechanical vocoding artifacts, synthetic flat tones, or rigid pitch transitions.'
  },
  {
    defect: 'missing_word',
    label: 'Missing Word',
    occurrences: 4044,
    lossRate: 84.5,
    winRate: 10.2,
    pLossNoTag: 48.2,
    predictiveLift: 1.75,
    description: 'Complete dropout of a script word, commonly occurring at start or end boundaries, or near numeric sequences.'
  },
  {
    defect: 'irregular_pacing',
    label: 'Irregular Pacing',
    occurrences: 10499,
    lossRate: 83.4,
    winRate: 11.6,
    pLossNoTag: 44.7,
    predictiveLift: 1.86,
    description: 'Abrupt pauses, inconsistent speech rates, or unnatural phrasing that breaks semantic breathing intervals.'
  },
  {
    defect: 'noise_distortion',
    label: 'Noise / Distortion',
    occurrences: 3748,
    lossRate: 76.6,
    winRate: 17.1,
    pLossNoTag: 48.6,
    predictiveLift: 1.58,
    description: 'Background hiss, digital clipping, pops, static, or electrical interference overlaying the synthesized signal.'
  },
  {
    defect: 'mild_mispronunciation',
    label: 'Mild Mispronunciation',
    occurrences: 16222,
    lossRate: 73.8,
    winRate: 18.1,
    pLossNoTag: 43.7,
    predictiveLift: 1.69,
    description: 'Slight phoneme deviations or sub-optimal phonetic durations that do not impair basic semantic comprehension.'
  }
];

export const MODEL_PROFILES: ModelProfile[] = [
  {
    model: 'Gemini 3.1 Flash TTS',
    winRate: 86.9,
    urv: 8.0,
    mildMispron: 7.3,
    severeMispron: 3.2,
    irrPacing: 3.4,
    hallucination: 2.7,
    missingWord: 2.0,
    noise: 1.7
  },
  {
    model: 'ElevenLabs Eleven v3',
    winRate: 71.1,
    urv: 14.8,
    mildMispron: 27.7,
    severeMispron: 15.9,
    irrPacing: 11.0,
    hallucination: 8.7,
    missingWord: 6.9,
    noise: 15.0
  },
  {
    model: 'Sarvam AI Bulbul-V3',
    winRate: 53.1,
    urv: 23.6,
    mildMispron: 24.1,
    severeMispron: 9.3,
    irrPacing: 18.2,
    hallucination: 8.4,
    missingWord: 6.7,
    noise: 9.6
  },
  {
    model: 'Fish Audio S2 Pro',
    winRate: 42.4,
    urv: 28.8,
    mildMispron: 18.3,
    severeMispron: 6.5,
    irrPacing: 26.0,
    hallucination: 4.8,
    missingWord: 4.1,
    noise: 11.5
  },
  {
    model: 'Cartesia Sonic-3',
    winRate: 40.3,
    urv: 17.8,
    mildMispron: 24.0,
    severeMispron: 14.2,
    irrPacing: 24.3,
    hallucination: 6.8,
    missingWord: 5.7,
    noise: 7.3
  },
  {
    model: 'OpenAI gpt-4o-mini-tts',
    winRate: 39.7,
    urv: 36.2,
    mildMispron: 20.6,
    severeMispron: 12.4,
    irrPacing: 14.8,
    hallucination: 6.6,
    missingWord: 5.9,
    noise: 3.6,
    isBoldURV: true
  },
  {
    model: 'MiniMax Speech 2.8 HD',
    winRate: 39.6,
    urv: 24.3,
    mildMispron: 24.0,
    severeMispron: 15.4,
    irrPacing: 17.7,
    hallucination: 6.8,
    missingWord: 6.5,
    noise: 5.3
  },
  {
    model: 'xAI Grok TTS',
    winRate: 37.6,
    urv: 20.2,
    mildMispron: 25.2,
    severeMispron: 23.0,
    irrPacing: 10.4,
    hallucination: 11.6,
    missingWord: 7.0,
    noise: 2.7,
    isBoldSevereMis: true,
    isBoldHallu: true
  },
  {
    model: 'Azure Dragon HD Omni',
    winRate: 30.8,
    urv: 30.8,
    mildMispron: 24.5,
    severeMispron: 16.9,
    irrPacing: 14.2,
    hallucination: 6.2,
    missingWord: 4.5,
    noise: 2.8
  }
];

export const LANGUAGE_PATTERNS: LanguagePattern[] = [
  {
    language: 'ar-MSA',
    label: 'Arabic (ar-MSA)',
    topLossPredictor: 'severe_mispronunciation',
    topLossPredictorLabel: 'Severe Mispronunciation',
    lossRate: 95.7,
    lift: 2.38,
    standoutPattern: 'Highest severe mispronunciation rate of any language (19.8%). Hallucination is also extremely punishing, resulting in a 92.5% loss rate.'
  },
  {
    language: 'hi-IN',
    label: 'Hindi (hi-IN)',
    topLossPredictor: 'unnatural_robotic_voice',
    topLossPredictorLabel: 'Unnatural Robotic Voice',
    lossRate: 90.1,
    lift: 2.52,
    standoutPattern: 'Highest URV lift of all languages. OpenAI gpt-4o-mini-tts has a 44.4% URV rate in Hindi — a near-catastrophic defect rate.'
  },
  {
    language: 'ja-JP',
    label: 'Japanese (ja-JP)',
    topLossPredictor: 'severe_mispronunciation',
    topLossPredictorLabel: 'Severe Mispronunciation',
    lossRate: 92.1,
    lift: 2.35,
    standoutPattern: 'Azure Dragon HD Omni has a 47.9% severe mispronunciation rate in Japanese, and xAI Grok hits 37.0%. Both are catastrophically bad.'
  },
  {
    language: 'en-US',
    label: 'English (en-US)',
    topLossPredictor: 'irregular_pacing',
    topLossPredictorLabel: 'Irregular Pacing',
    lossRate: 86.7,
    lift: 2.03,
    standoutPattern: 'Low defect rates overall. Severe mispronunciation drops to just 1.7%, confirming baseline English is handled robustly. Pacing remains the decisive factor.'
  },
  {
    language: 'pt-BR',
    label: 'Portuguese (pt-BR)',
    topLossPredictor: 'severe_mispronunciation',
    topLossPredictorLabel: 'Severe Mispronunciation',
    lossRate: 95.4,
    lift: 2.07,
    standoutPattern: 'Azure Dragon HD Omni suffers a 36.9% URV in Brazilian Portuguese — its highest defect rate across all tested languages.'
  },
  {
    language: 'vi-VN',
    label: 'Vietnamese (vi-VN)',
    topLossPredictor: 'unnatural_robotic_voice',
    topLossPredictorLabel: 'Unnatural Robotic Voice',
    lossRate: 84.9,
    lift: 2.29,
    standoutPattern: 'ElevenLabs noise_distortion spikes to 22.4% in Vietnamese — a 5–10x increase compared to its rate in other languages, likely signifying tonal language sensitivity.'
  }
];

export const SEVERE_MISPRON_BY_LANG: SevereMispronunciationByLanguage[] = [
  {
    model: 'Gemini 3.1 Flash TTS',
    arMSA: 4.9,
    enUS: 0.8, // estimated/baseline low
    hiIN: 0.9,
    jaJP: 5.1,
    ptBR: 1.2,
    viVN: 1.1
  },
  {
    model: 'ElevenLabs Eleven v3',
    arMSA: 14.7,
    enUS: 1.5,
    hiIN: 12.0,
    jaJP: 14.0,
    ptBR: 8.4,
    viVN: 9.1
  },
  {
    model: 'xAI Grok TTS',
    arMSA: 32.3,
    enUS: 1.4,
    hiIN: 18.0,
    jaJP: 37.0,
    ptBR: 19.5,
    viVN: 21.0
  },
  {
    model: 'Cartesia Sonic-3',
    arMSA: 26.0,
    enUS: 1.6,
    hiIN: 15.2,
    jaJP: 20.9,
    ptBR: 11.3,
    viVN: 14.5
  },
  {
    model: 'Azure Dragon HD Omni',
    arMSA: 21.7,
    enUS: 2.1,
    hiIN: 22.4,
    jaJP: 47.9,
    ptBR: 25.8,
    viVN: 18.6
  },
  {
    model: 'OpenAI gpt-4o-mini-tts',
    arMSA: 21.3,
    enUS: 1.3,
    hiIN: 18.9,
    jaJP: 10.7,
    ptBR: 14.2,
    viVN: 15.1
  }
];

export const EVALUATOR_COMMENTS: EvaluatorComment[] = [
  {
    lang: 'ja-JP',
    model: 'Azure Dragon HD Omni',
    defect: 'severe_mispronunciation',
    defectLabel: 'Severe Mispronunciation',
    comment: 'several key words badly mispronounced, including "Narita Airport," "luxury goods," "Bloomberg Japan," and "Asahi Shimbun."'
  },
  {
    lang: 'ar-MSA',
    model: 'xAI Grok TTS',
    defect: 'hallucination_extra_content',
    defectLabel: 'Hallucination',
    comment: 'Hallucinations, extra content and missing words within the numbers [credit card digits]'
  },
  {
    lang: 'ar-MSA',
    model: 'xAI Grok TTS',
    defect: 'hallucination_extra_content',
    defectLabel: 'Hallucination',
    comment: 'Hallucinated "at 1952", but pronunciation, pacing and the rest are more than perfect. (Won despite hallucination!)'
  },
  {
    lang: 'en-US',
    model: 'xAI Grok TTS',
    defect: 'mild_mispronunciation',
    defectLabel: 'Mild Mispronunciation',
    comment: '"innie" mispronounced (referring to the Severance TV show term)'
  }
];

export const SURPRISE_FINDINGS: SurpriseFinding[] = [
  {
    id: 1,
    finding: 'Hallucination beats noise as a loss predictor (1.81x vs 1.58x)',
    whyItSurprises: 'TTS researchers typically treat hallucination as an ASR/LLM problem. Humans punish it as severely as pure audio defects.'
  },
  {
    id: 2,
    finding: 'xAI Grok TTS hallucination rate is 18.0% in Arabic but only 1.4% in English',
    whyItSurprises: 'A 13x variation in hallucination rate by language suggests language-specific tokenization or training data gaps may be exposing fundamental reliability failures.'
  },
  {
    id: 3,
    finding: 'Gemini 3.1 Flash TTS wins 63.4% of matchups where it has mild mispronunciation',
    whyItSurprises: 'It wins even with defects because its opponent is usually worse. Robustness ranking matters more than defect presence per se.'
  },
  {
    id: 4,
    finding: 'Azure Dragon HD Omni has a 47.9% severe mispronunciation rate in Japanese',
    whyItSurprises: 'This is not a marginal failure — nearly half of all Azure outputs in Japanese trigger the worst mispronunciation tag. This indicates that a production system attempting localized deployment may face significant reliability barriers.'
  },
  {
    id: 5,
    finding: 'ElevenLabs noise_distortion spikes to 22.4% in Vietnamese (vs 2.6% in Arabic)',
    whyItSurprises: 'A nearly 9x language-dependent spike in audio artifact rate suggests that tonal language encoding or voice conversion may introduce unique signal path issues.'
  },
  {
    id: 6,
    finding: 'Mild mispronunciation is the most common defect (16,222) yet the weakest loss predictor',
    whyItSurprises: 'Volume is not salience. Humans tolerate mild mispronunciation considerably more than roboticness or pacing issues — which represents a correlation that runs contrary to what automatic metric designs often assume.'
  },
  {
    id: 7,
    finding: 'OpenAI gpt-4o-mini-tts has a 44.4% URV rate in Hindi and 49.2% in Vietnamese',
    whyItSurprises: 'The roboticness failure exhibits high correlation with regional dialect scaling — a model rated adequate for English demonstrates significant quality degradation in both non-tonal and tonal Asian languages.'
  }
];

export const BLOG_TOPICS: BlogTopic[] = [
  {
    title: '"The Mispronunciation Tax: Why 91% of Severe Cases Lose"',
    claim: 'Severe mispronunciation is the most loss-predictive defect in TTS evaluation, yet most benchmarks treat all mispronunciations equally. Our data shows a massive 17.6% gap between severe (91.4%) and mild (73.8%) loss rates.',
    strength: 'Very strong'
  },
  {
    title: '"TTS Hallucinations Are a Real Problem — Humans Notice"',
    claim: 'hallucination_extra_content is the second-most punishing defect after severe mispronunciation. xAI Grok TTS hits an 18.0% hallucination rate in Arabic — 13x its English rate. TTS evaluation must include faithfulness metrics.',
    strength: 'Very strong'
  },
  {
    title: '"Your TTS Model Works in English. Does it Work in Hindi?"',
    claim: 'OpenAI gpt-4o-mini-tts has a 36.2% URV rate overall but spikes to 44.4% in Hindi and 49.2% in Vietnamese. Azure Dragon HD Omni has 47.9% severe mispronunciation in Japanese. Multilingual TTS performance is discontinuous.',
    strength: 'Very strong'
  },
  {
    title: '"Robotic Voice Beats Mispronunciation as a Loss Signal"',
    claim: 'Despite mild mispronunciation occurring most frequently (16,222 cases), unnatural_robotic_voice has a higher lift coefficient (2.11x vs 1.69x). Naturalness remains a decisive human preference dimension.',
    strength: 'Strong'
  },
  {
    title: '"ElevenLabs Noise Problem in Vietnamese"',
    claim: 'ElevenLabs Eleven v3 shows a 22.4% noise_distortion rate in Vietnamese — 9x its Arabic rate — while maintaining strong overall win rates. Tonal languages may expose audio pipeline brittleness invisible in English evals.',
    strength: 'Strong'
  },
  {
    title: '"Gemini Wins Even When It\'s Wrong"',
    claim: 'Gemini 3.1 Flash TTS wins 63.4% of matchups where it carries a mild mispronunciation tag. The quality gap is large enough that defects do not matter. This challenges the "one defect = one loss" assumption common in TTS benchmarks.',
    strength: 'Strong'
  }
];
