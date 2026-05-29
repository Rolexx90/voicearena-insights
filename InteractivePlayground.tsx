/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DEFECTS_DATA, MODEL_PROFILES } from '../data';
import { DefectTagRank, ModelProfile } from '../types';
import { Sparkles, Info, ArrowUpRight, TrendingUp, BarChart2 } from 'lucide-react';

export default function InteractiveCharts() {
  const [sortBy, setSortBy] = useState<'lossRate' | 'predictiveLift' | 'occurrences'>('lossRate');
  const [selectedDefect, setSelectedDefect] = useState<DefectTagRank | null>(DEFECTS_DATA[0]);
  const [modelCompareLeft, setModelCompareLeft] = useState<string>('Gemini 3.1 Flash TTS');
  const [modelCompareRight, setModelCompareRight] = useState<string>('OpenAI gpt-4o-mini-tts');

  // Process data for Chart 1
  const sortedDefects = [...DEFECTS_DATA].sort((a, b) => {
    if (sortBy === 'lossRate') return b.lossRate - a.lossRate;
    if (sortBy === 'predictiveLift') return b.predictiveLift - a.predictiveLift;
    return b.occurrences - a.occurrences;
  });

  const mLeft = MODEL_PROFILES.find(m => m.model === modelCompareLeft) || MODEL_PROFILES[0];
  const mRight = MODEL_PROFILES.find(m => m.model === modelCompareRight) || MODEL_PROFILES[5];

  const compareMetrics = [
    { key: 'urv', label: 'Unnatural Robotic (URV)', color: '#ef4444' },
    { key: 'severeMispron', label: 'Severe Mispronunciation', color: '#b91c1c' },
    { key: 'mildMispron', label: 'Mild Mispronunciation', color: '#f97316' },
    { key: 'irrPacing', label: 'Irregular Pacing', color: '#84cc16' },
    { key: 'hallucination', label: 'Hallucination', color: '#06b6d4' },
    { key: 'missingWord', label: 'Missing Word', color: '#6366f1' },
    { key: 'noise', label: 'Noise & Distortion', color: '#eab308' },
  ];

  return (
    <div className="space-y-12">
      {/* Chart 1: Defect Tag Predictors of Defeat */}
      <section id="defect-charts-inner" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-slate-100 text-slate-700">
                <BarChart2 className="w-4 h-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Interactive Figure 1
              </span>
            </div>
            <h3 className="text-xl font-display font-semibold text-slate-900 leading-tight">
              Defect Predictability Matrix: Loss Probability vs. Lift
            </h3>
            <p className="text-slate-500 text-sm mt-1 max-w-2xl">
              Compare how tags increase a model&#39;s likelihood of losing. Click columns to sort or tap rows to inspect individual profiles.
            </p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-lg self-start">
            <button
              onClick={() => setSortBy('lossRate')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${sortBy === 'lossRate' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Loss Rate
            </button>
            <button
              onClick={() => setSortBy('predictiveLift')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${sortBy === 'predictiveLift' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Predictive Lift
            </button>
            <button
              onClick={() => setSortBy('occurrences')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${sortBy === 'occurrences' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Volume (N)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* SVG Bar Chart Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative w-full h-[320px] bg-slate-50/50 rounded-xl border border-slate-100 p-4">
              {/* Vertical dotted grid lines */}
              <div className="absolute inset-0 flex justify-between pointer-events-none px-4 py-8">
                {[0, 25, 50, 75, 100].map((v) => (
                  <div key={v} className="h-full border-r border-dashed border-slate-200/80 flex flex-col justify-end">
                    <span className="font-mono text-[10px] text-slate-400 translate-x-1/2 select-none">{v}%</span>
                  </div>
                ))}
              </div>

              {/* Chart content of bars */}
              <div className="relative h-full flex flex-col justify-between py-4 pr-6">
                {sortedDefects.map((def, idx) => {
                  const widthPct = def.lossRate;
                  const isSelected = selectedDefect?.defect === def.defect;
                  return (
                    <div
                      key={def.defect}
                      onClick={() => setSelectedDefect(def)}
                      className={`group flex items-center gap-3 cursor-pointer py-1 px-2 rounded-lg transition-all ${isSelected ? 'bg-slate-100/80 border-l-4 border-slate-900' : 'hover:bg-slate-50 border-l-4 border-transparent'}`}
                    >
                      <div className="w-36 truncate text-right">
                        <span className={`text-xs font-medium transition ${isSelected ? 'font-bold text-slate-900' : 'text-slate-600 group-hover:text-slate-900'}`}>
                          {def.label}
                        </span>
                      </div>
                      <div className="flex-1 h-7 relative flex items-center">
                        {/* Underlay tracking bar */}
                        <div className="absolute top-1 bottom-1 left-0 right-0 bg-slate-200/30 rounded-md" />
                        {/* Actual bar */}
                        <div
                          className={`absolute top-1 bottom-1 left-0 rounded-md transition-all duration-500 ${
                            def.defect === 'severe_mispronunciation'
                              ? 'bg-gradient-to-r from-rose-500 to-crimson-600'
                              : def.defect === 'unnatural_robotic_voice'
                              ? 'bg-gradient-to-r from-orange-400 to-red-500'
                              : 'bg-gradient-to-r from-slate-600 to-slate-800'
                          }`}
                          style={{ width: `${widthPct}%` }}
                        />
                        {/* Overlay text */}
                        <span className="absolute left-3 font-mono text-xs font-semibold text-white mix-blend-difference">
                          {def.lossRate}% Loss Rate
                        </span>
                      </div>
                      <div className="w-16 text-right">
                        <span className="font-mono text-xs font-bold text-slate-800">
                          {def.predictiveLift.toFixed(2)}x
                        </span>
                        <p className="text-[9px] text-slate-400 font-mono">lift</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              <Info className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                <strong>Baseline Error Rate Penalty:</strong> Expected non-tie loss rate for an average matchup with any defect is 50%. A loss rate of 91.4% means an opponent with zero tagged defects is overwhelmingly favoured.
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200/60 p-5 flex flex-col justify-between">
            {selectedDefect ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold ${
                    selectedDefect.defect === 'severe_mispronunciation'
                      ? 'bg-rose-100 text-rose-800 border border-rose-200'
                      : 'bg-slate-200 text-slate-800'
                  }`}>
                    {selectedDefect.defect}
                  </span>
                  <div className="flex items-center gap-1 font-mono text-xs text-slate-400">
                    <span>N = {selectedDefect.occurrences.toLocaleString()}</span>
                  </div>
                </div>

                <h4 className="text-xl font-display font-bold text-slate-900">
                  {selectedDefect.label}
                </h4>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedDefect.description || 'Descriptive details regarding the selected acoustic category.'}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white rounded-lg p-3 border border-slate-200/80">
                    <span className="block text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      Loss Rate (Non-tie)
                    </span>
                    <span className="text-2xl font-display font-extrabold text-rose-600">
                      {selectedDefect.lossRate}%
                    </span>
                  </div>
                  <div className="bg-white rounded-lg p-3 border border-slate-200/80">
                    <span className="block text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      Predictive Lift
                    </span>
                    <span className="text-2xl font-display font-extrabold text-slate-800">
                      {selectedDefect.predictiveLift.toFixed(2)}x
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Probability of loss WITHOUT tag:</span>
                    <span className="font-mono font-medium">{selectedDefect.pLossNoTag}%</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Probability of loss WITH tag:</span>
                    <span className="font-mono font-bold text-rose-600">{selectedDefect.lossRate}%</span>
                  </div>
                  <div className="h-px bg-slate-200 my-2" />
                  <div className="bg-orange-50 border border-orange-100 rounded p-2.5 text-orange-850 flex gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      The ratio represents an absolute lift of{' '}
                      <strong>{((selectedDefect.lossRate - selectedDefect.pLossNoTag) / selectedDefect.pLossNoTag * 100).toFixed(0)}%</strong>{' '}
                      in defeat likelihood.
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <p>Click any defect bar on the left to inspect its detailed parameters and statistical implications.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chart 2: Interactive Model Head-to-Head Profile Comparison */}
      <section id="model-comparison-inner" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1 rounded bg-slate-100 text-slate-700">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Interactive Figure 2
              </span>
            </div>
            <h3 className="text-xl font-display font-semibold text-slate-900 leading-tight">
              Head-to-Head Defect Density Profiles
            </h3>
            <p className="text-slate-500 text-sm mt-1">
              Compare the occurrences of defect tags as a percentage of each model&#39;s total appearances on VoiceArena.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500">Compare:</span>
              <select
                id="compare-left-select"
                value={modelCompareLeft}
                onChange={(e) => setModelCompareLeft(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400"
              >
                {MODEL_PROFILES.map((m) => (
                  <option key={m.model} value={m.model}>
                    {m.model} ({m.winRate}% Win)
                  </option>
                ))}
              </select>
            </div>
            <span className="text-xs font-semibold font-mono text-slate-300">vs</span>
            <div className="flex items-center gap-1.5">
              <select
                id="compare-right-select"
                value={modelCompareRight}
                onChange={(e) => setModelCompareRight(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-400"
              >
                {MODEL_PROFILES.map((m) => (
                  <option key={m.model} value={m.model}>
                    {m.model} ({m.winRate}% Win)
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main comparative bar-grid */}
          <div className="space-y-4">
            <h4 className="text-sm font-mono font-semibold text-slate-400 uppercase tracking-wider">
              Profile Comparison View
            </h4>
            <div className="space-y-3 bg-slate-50 rounded-xl p-4 border border-slate-100">
              {compareMetrics.map((met) => {
                const valLeft = (mLeft as any)[met.key];
                const valRight = (mRight as any)[met.key];
                const maxVal = Math.max(...MODEL_PROFILES.map(m => (m as any)[met.key]));
                
                return (
                  <div key={met.key} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-medium text-slate-700">{met.label}</span>
                      <div className="flex items-center gap-1.5 font-mono text-[11px]">
                        <span className="text-slate-800 font-bold">{valLeft}%</span>
                        <span className="text-slate-300">/</span>
                        <span className="text-slate-500">{valRight}%</span>
                      </div>
                    </div>
                    
                    <div className="h-4 flex rounded overflow-hidden bg-slate-200/55 my-1">
                      {/* Left model bar (starts from left, goes to actual length) */}
                      <div 
                        style={{ width: `${(valLeft / (maxVal || 1)) * 50}%` }}
                        className="bg-slate-900 border-r border-white/40 transition-all duration-300"
                        title={`${mLeft.model}: ${valLeft}%`}
                      />
                      {/* Gap or space separating them visually */}
                      <div 
                        style={{ width: `${(valRight / (maxVal || 1)) * 50}%` }}
                        className="bg-slate-400 border-l border-white/40 transition-all duration-300"
                        title={`${mRight.model}: ${valRight}%`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex items-center gap-4 text-xs font-mono justify-center bg-slate-50 p-2 rounded-lg border border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-slate-900 rounded-sm" />
                <span className="text-slate-700">{mLeft.model}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-slate-400 rounded-sm" />
                <span className="text-slate-600">{mRight.model}</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid Summarizing comparison */}
          <div className="space-y-4">
            <h4 className="text-sm font-mono font-semibold text-slate-400 uppercase tracking-wider">
              Diagnostic Summary & Key Delta
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 text-white rounded-xl p-4 shadow-sm">
                <p className="font-mono text-[9px] text-slate-400 uppercase tracking-wider truncate">
                  {mLeft.model}
                </p>
                <span className="text-3xl font-display font-extrabold block text-white mt-1">
                  {mLeft.winRate}%
                </span>
                <span className="text-xs text-slate-300">Overall Win Rate</span>
                <div className="mt-3 pt-3 border-t border-white/10 text-xs text-slate-300">
                  <span className="font-mono font-bold text-orange-400">{(mLeft.severeMispron + mLeft.mildMispron).toFixed(1)}%</span> total mispronunciation rate across general evaluations.
                </div>
              </div>

              <div className="bg-slate-100 border border-slate-200 rounded-xl p-4">
                <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider truncate">
                  {mRight.model}
                </p>
                <span className="text-3xl font-display font-extrabold block text-slate-800 mt-1">
                  {mRight.winRate}%
                </span>
                <span className="text-xs text-slate-500">Overall Win Rate</span>
                <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-500">
                  <span className="font-mono font-bold text-slate-800">{(mRight.severeMispron + mRight.mildMispron).toFixed(1)}%</span> total mispronunciation rate across general evaluations.
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-900 leading-relaxed space-y-2 mt-4">
              <span className="font-mono font-bold uppercase block text-blue-800 tracking-wide flex items-center gap-1.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-600" /> Statistical Comparison
              </span>
              <p>
                {mLeft.winRate > mRight.winRate ? mLeft.model : mRight.model} holds a significant advantage of <strong>{(Math.abs(mLeft.winRate - mRight.winRate)).toFixed(1)}%</strong> in human pairwise preference matchups.
              </p>
              <p>
                The primary divergence occurs in <strong>Severe Mispronunciation</strong> where there is a <strong>{(Math.abs(mLeft.severeMispron - mRight.severeMispron)).toFixed(1)}%</strong> delta, representing the single most acute predictive driver of human preference decay.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
