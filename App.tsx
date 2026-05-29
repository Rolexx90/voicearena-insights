/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MODEL_PROFILES, LANGUAGE_PATTERNS, SEVERE_MISPRON_BY_LANG } from '../data';
import { ModelProfile } from '../types';
import { ArrowUpDown, HelpCircle, AlertTriangle, CheckCircle, Flame, Globe, Sparkles } from 'lucide-react';

export default function InteractiveTables() {
  // Sorting state for Model Profiles
  const [modelProfilesSortField, setModelProfilesSortField] = useState<keyof ModelProfile>('winRate');
  const [modelProfilesSortAsc, setModelProfilesSortAsc] = useState<boolean>(false);

  // Sorting handler
  const handleModelProfileSort = (field: keyof ModelProfile) => {
    if (modelProfilesSortField === field) {
      setModelProfilesSortAsc(!modelProfilesSortAsc);
    } else {
      setModelProfilesSortField(field);
      setModelProfilesSortAsc(false);
    }
  };

  const sortedModelProfiles = [...MODEL_PROFILES].sort((a, b) => {
    const valA = a[modelProfilesSortField];
    const valB = b[modelProfilesSortField];

    if (typeof valA === 'string' && typeof valB === 'string') {
      return modelProfilesSortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    if (typeof valA === 'number' && typeof valB === 'number') {
      return modelProfilesSortAsc ? valA - valB : valB - valA;
    }
    return 0;
  });

  // Heatmap helper to map percentage to CSS color scale
  const getSevereMispronColorClass = (val: number | undefined) => {
    if (val === undefined || val === -1) return 'bg-slate-50 text-slate-400';
    if (val < 5) return 'bg-emerald-50 text-emerald-800 border-emerald-100';
    if (val < 15) return 'bg-amber-50 text-amber-800 border-amber-100';
    if (val < 25) return 'bg-orange-100/70 text-orange-850 border-orange-200';
    return 'bg-red-100 text-red-900 border-red-200 font-semibold';
  };

  return (
    <div className="space-y-16">
      {/* Q2 — Model Profiles */}
      <section id="model-profiles-table" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-slate-100 text-slate-700">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Table Q2 (Interactive)
              </span>
            </div>
            <h3 className="text-xl font-display font-semibold text-slate-900">
              Model Defect density profiles & win rates
            </h3>
            <p className="text-slate-500 text-sm mt-1 max-w-3xl">
              Defect occurrence rate calculated as percentage of each model&#39;s total appearances on VoiceArena. Click column headers to re-rank models dynamically.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-sm border-collapse" id="model-profiles-data-table">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[11px] text-slate-500 uppercase tracking-wider select-none">
                <th
                  onClick={() => handleModelProfileSort('model')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Model
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('winRate')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1 text-slate-950">
                    Win Rate
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('urv')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    URV (Robotic)
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('severeMispron')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Severe Mispron
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('mildMispron')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Mild Mispron
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('irrPacing')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Irr. Pacing
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('hallucination')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Hallucination
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('missingWord')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Missing Word
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th
                  onClick={() => handleModelProfileSort('noise')}
                  className="py-3 px-4 font-semibold cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    Noise
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedModelProfiles.map((m) => (
                <tr
                  key={m.model}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    m.model.includes('Gemini') ? 'bg-indigo-50/15' : ''
                  }`}
                >
                  <td className="py-3.5 px-4 font-medium text-slate-950 font-display text-sm">
                    {m.model}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold font-mono ${
                        m.winRate >= 70
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : m.winRate >= 50
                          ? 'bg-blue-50 text-blue-700 border border-blue-100'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {m.winRate}%
                    </span>
                  </td>
                  <td className={`py-3.5 px-4 font-mono text-xs ${m.isBoldURV ? 'text-red-700 font-bold bg-red-50/40' : 'text-slate-600'}`}>
                    {m.urv}%
                  </td>
                  <td className={`py-3.5 px-4 font-mono text-xs ${m.severeMispron > 20 ? 'text-red-750 font-bold bg-rose-50/30' : 'text-slate-600'}`}>
                    {m.severeMispron}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {m.mildMispron}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {m.irrPacing}%
                  </td>
                  <td className={`py-3.5 px-4 font-mono text-xs ${m.isBoldHallu ? 'text-purple-700 font-bold bg-purple-50/20' : 'text-slate-600'}`}>
                    {m.hallucination}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {m.missingWord}%
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {m.noise}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex bg-slate-50 border-t border-slate-100 p-3 rounded-b-xl items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-red-50/40 border border-red-100 inline-block rounded-sm" />
            <span>Colours indicate standout peak defect rates (ex. OpenAI gpt-4o-mini-tts robotic 36.2%)</span>
          </div>
        </div>
      </section>

      {/* Q4 — Language-Specific Patterns */}
      <section id="language-patterns-table" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <span className="p-1 rounded bg-slate-100 text-slate-700">
            <Globe className="w-4 h-4" />
          </span>
          <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Table Q3
          </span>
        </div>
        <h3 className="text-xl font-display font-semibold text-slate-900 mb-2">
          Language-Specific Peak Predictors
        </h3>
        <p className="text-slate-550 text-sm mb-6 max-w-3xl">
          A breakdown of how language targets experience different structural failure points. Pacing limits dominate English, whereas robotic prosody and severe mispronunciation destroy user experience in Asian and Arabic locales.
        </p>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-sm border-collapse" id="language-patterns-table-view">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[11px] text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Language</th>
                <th className="py-3.5 px-4 font-semibold">Top Loss Predictor</th>
                <th className="py-3.5 px-4 font-semibold">Loss Rate (Non-tie)</th>
                <th className="py-3.5 px-4 font-semibold">Predictive Lift</th>
                <th className="py-3.5 px-4 font-semibold">Standout Pattern Observed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150">
              {LANGUAGE_PATTERNS.map((lang) => (
                <tr key={lang.language} className="hover:bg-slate-50/60 transition">
                  <td className="py-4 px-4 font-semibold text-slate-900 font-mono text-xs">
                    {lang.label}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium ${
                        lang.topLossPredictor === 'severe_mispronunciation'
                          ? 'bg-rose-100 text-rose-800'
                          : lang.topLossPredictor === 'unnatural_robotic_voice'
                          ? 'bg-orange-100 text-orange-900'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {lang.topLossPredictorLabel}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-rose-600 text-sm">
                    {lang.lossRate}%
                  </td>
                  <td className="py-4 px-4 font-mono text-slate-800 font-bold">
                    {lang.lift.toFixed(2)}x
                  </td>
                  <td className="py-4 px-4 text-slate-600 text-xs leading-relaxed max-w-sm">
                    {lang.standoutPattern}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Model × Language Matrix Heatmap */}
      <section id="model-language-heatmap-matrix" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded bg-slate-100 text-slate-700">
              <Flame className="w-4 h-4 text-orange-500" />
            </span>
            <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Diagnostic Matrix Heatmap
            </span>
          </div>
          <h3 className="text-xl font-display font-semibold text-slate-900">
            Severe Mispronunciation Rate by Model × Language (%)
          </h3>
          <p className="text-slate-500 text-sm mt-1 max-w-3xl">
            Heatmap showing severe mispronunciation percentages. Red highlights representing extreme failures (e.g. Azure Dragon HD Omni approaching 50% severe mispronunciation rate in Japanese).
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-center text-sm border-collapse" id="model-lang-heatmap-grid">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-mono text-[11px] text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4 text-left font-semibold">Model</th>
                <th className="py-3 px-3 font-semibold">Arabic (ar-MSA)</th>
                <th className="py-3 px-3 font-semibold">English (en-US)</th>
                <th className="py-3 px-3 font-semibold">Hindi (hi-IN)</th>
                <th className="py-3 px-3 font-semibold">Japanese (ja-JP)</th>
                <th className="py-3 px-3 font-semibold">Portuguese (pt-BR)</th>
                <th className="py-3 px-3 font-semibold">Vietnamese (vi-VN)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {SEVERE_MISPRON_BY_LANG.map((m) => (
                <tr key={m.model} className="hover:bg-slate-50/55 transition-colors">
                  <td className="py-4 px-4 text-left font-display font-medium text-slate-900 text-sm">
                    {m.model}
                  </td>
                  <td className={`py-4 px-3 border-l border-slate-100 font-mono ${getSevereMispronColorClass(m.arMSA)}`}>
                    {m.arMSA}%
                  </td>
                  <td className={`py-4 px-3 border-l border-slate-100 font-mono ${getSevereMispronColorClass(m.enUS)}`}>
                    {m.enUS}%
                  </td>
                  <td className={`py-4 px-3 border-l border-slate-100 font-mono ${getSevereMispronColorClass(m.hiIN)}`}>
                    {m.hiIN}%
                  </td>
                  <td className={`py-4 px-3 border-l border-slate-100 font-mono ${getSevereMispronColorClass(m.jaJP)}`}>
                    {m.jaJP}%
                  </td>
                  <td className={`py-4 px-3 border-l border-slate-100 font-mono ${getSevereMispronColorClass(m.ptBR)}`}>
                    {m.ptBR}%
                  </td>
                  <td className={`py-4 px-3 border-l border-slate-100 font-mono ${getSevereMispronColorClass(m.viVN)}`}>
                    {m.viVN}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 bg-slate-50 p-4 border border-slate-100 rounded-xl">
          <div className="flex items-center gap-1">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>
              <strong>Crucial Takeaway:</strong> Baseline multilingual capability is not continuous. A model showing robust results in English can represent near-total catastrophic failure in Arabic or Japanese.
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px]">
            <span className="font-semibold text-slate-600">HEAT SCALE:</span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-emerald-50 border border-emerald-100 inline-block rounded-sm" /> &lt;5% (Excellent)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-amber-50 border border-amber-100 inline-block rounded-sm" /> 5-15% (Mild warning)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-orange-100 border border-orange-250 inline-block rounded-sm" /> 15-25% (Impaired)
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-red-100 border border-red-200 inline-block rounded-sm animate-pulse" /> &gt;25% (Catastrophic)
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
