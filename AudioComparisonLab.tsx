/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SURPRISE_FINDINGS } from '../data';
import { HelpCircle, ChevronRight, Eye, Lightbulb, ShieldAlert, Sparkles } from 'lucide-react';

export default function SurpriseFindingsSection() {
  const [activeFinding, setActiveFinding] = useState<number>(1);

  const selectedFinding = SURPRISE_FINDINGS.find((f) => f.id === activeFinding) || SURPRISE_FINDINGS[0];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6" id="surprise-findings-grid">
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="p-1 rounded bg-slate-100 text-slate-700">
            <Lightbulb className="w-4 h-4 text-amber-500" />
          </span>
          <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Table Q5 (Interactive)
          </span>
        </div>
        <h3 className="text-xl font-display font-semibold text-slate-900 leading-tight">
          Findings That Challenge Conventional TTS Assumptions
        </h3>
        <p className="text-slate-500 text-sm mt-1">
          Certain patterns in VoiceArena human preference data directly oppose standard automatic metric criteria or textbook assumptions. Select a finding on the left to read the full technical context on the right.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Side: Finding selectors */}
        <div className="md:col-span-5 space-y-2">
          {SURPRISE_FINDINGS.map((finding) => (
            <button
              key={finding.id}
              onClick={() => setActiveFinding(finding.id)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs flex items-start gap-3 focus:outline-none focus:ring-1 focus:ring-slate-300 ${
                activeFinding === finding.id
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className={`font-mono font-bold px-1.5 rounded text-[10px] sm:text-xs shrink-0 ${
                activeFinding === finding.id ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-800'
              }`}>
                {finding.id}
              </span>
              <span className="font-semibold leading-relaxed shrink truncate max-w-[280px] text-left">
                {finding.finding.split('(')[0]}
              </span>
              <ChevronRight className={`w-4 h-4 ml-auto shrink-0 transition-transform ${activeFinding === finding.id ? 'rotate-90' : ''}`} />
            </button>
          ))}
        </div>

        {/* Right Side: Analytical why it surprises */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl p-5 border border-slate-200/70 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3 text-amber-600" /> RESEARCH HIGHLIGHT
            </span>

            <h4 className="text-lg font-display font-bold text-slate-900 leading-snug">
              {selectedFinding.finding}
            </h4>

            <div className="h-px bg-slate-200 my-4" />

            <div className="space-y-3">
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest block font-semibold">
                Why This Surprises Researchers:
              </span>
              <p className="text-slate-650 text-sm leading-relaxed">
                {selectedFinding.whyItSurprises}
              </p>
            </div>
          </div>

          <div className="mt-8 p-3.5 bg-white border border-slate-200/80 rounded-lg flex gap-3 text-xs text-slate-500 items-start">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <div>
              <strong>Conclusion:</strong> Standard academic metrics (MUSHRA, MOS, WER) often treat audio fidelity as a single composite dimension. Human preference optimization requires error-specific weights.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
