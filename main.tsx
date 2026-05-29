/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EVALUATOR_COMMENTS } from '../data';
import { MessageSquare, Filter, RefreshCw, Quote, ArrowUpDown } from 'lucide-react';

export default function EvaluatorSection() {
  const [selectedLang, setSelectedLang] = useState<string>('all');
  const [selectedModel, setSelectedModel] = useState<string>('all');

  const languages = ['all', ...Array.from(new Set(EVALUATOR_COMMENTS.map((c) => c.lang)))];
  const models = ['all', ...Array.from(new Set(EVALUATOR_COMMENTS.map((c) => c.model)))];

  const filteredComments = EVALUATOR_COMMENTS.filter((c) => {
    const matchLang = selectedLang === 'all' || c.lang === selectedLang;
    const matchModel = selectedModel === 'all' || c.model === selectedModel;
    return matchLang && matchModel;
  });

  const languageLabels: Record<string, string> = {
    all: 'All Languages',
    'ja-JP': 'Japanese (ja-JP)',
    'ar-MSA': 'Arabic (ar-MSA)',
    'en-US': 'English (en-US)'
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6" id="evaluator-comments-section">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded bg-slate-100 text-slate-700">
              <MessageSquare className="w-4 h-4" />
            </span>
            <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Qualitative Proofs
            </span>
          </div>
          <h3 className="text-xl font-display font-semibold text-slate-900 leading-tight">
            VoiceArena Evaluator Transcripts
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Direct qualitative annotations logged by native speaker annotators during pairwise battles.
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg p-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              id="lang-filter"
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              {languages.map((l) => (
                <option key={l} value={l}>
                  {languageLabels[l] || l}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg p-1.5">
            <select
              id="model-filter"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="all">All Models</option>
              {models.filter(m => m !== 'all').map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {(selectedLang !== 'all' || selectedModel !== 'all') && (
            <button
              onClick={() => {
                setSelectedLang('all');
                setSelectedModel('all');
              }}
              className="flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors p-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredComments.length > 0 ? (
          filteredComments.map((c, i) => (
            <div
              key={i}
              className={`border border-slate-250/70 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between ${
                c.defect === 'severe_mispronunciation'
                  ? 'bg-gradient-to-br from-rose-50/20 to-white hover:border-rose-200'
                  : c.comment.includes('Won despite')
                  ? 'bg-gradient-to-br from-emerald-50/10 to-white hover:border-emerald-200'
                  : 'bg-white hover:border-slate-300'
              } transition-all duration-200 group`}
            >
              {/* Giant watermark quotation icon */}
              <Quote className="absolute -top-1 -right-1 w-16 h-16 text-slate-100/60 pointer-events-none transform rotate-180 group-hover:text-slate-200/50 transition-colors" />

              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold text-slate-400">
                    <span>{c.lang}</span>
                    <span>•</span>
                    <span className="text-slate-500">{c.model}</span>
                  </div>
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                      c.defect === 'severe_mispronunciation'
                        ? 'bg-rose-100 text-rose-800 border border-rose-150'
                        : c.defect === 'hallucination_extra_content'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {c.defectLabel}
                  </span>
                </div>

                <p className="text-slate-700 text-sm italic font-sans leading-relaxed">
                  &ldquo;{c.comment}&rdquo;
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between relative z-10">
                <span className="text-[10px] font-mono text-slate-400">VoiceArena Preference Battle ID: v-{30129 + i}</span>
                {c.comment.includes('Won despite') && (
                  <span className="bg-emerald-100 text-emerald-800 text-[9px] font-mono px-1.5 py-0.5 rounded-sm font-semibold">
                    ⭐ Defect Overridden
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 text-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-xl">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-sm">No evaluator comments match the selected language and model filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
