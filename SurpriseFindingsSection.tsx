/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, TableOfContents, Star, MessageSquare, Compass, BarChart2, ShieldAlert } from 'lucide-react';

interface SidebarNavProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
}

export default function SidebarNav({ activeSection, setActiveSection }: SidebarNavProps) {
  const sections = [
    { id: 'summary', label: '1. Executive Summary', icon: BookOpen },
    { id: 'introduction', label: '2. The TTS Quality Paradox', icon: Compass },
    { id: 'methodology', label: '3. Methodology & Protocol', icon: TableOfContents },
    { id: 'defects-rank', label: '4. Defect Taxonomy & Impact', icon: BarChart2 },
    { id: 'model-profiles', label: '5. Model Profiles (Q2)', icon: Star },
    { id: 'language-patterns', label: '6. Language Specifics (Q4)', icon: Compass },
    { id: 'model-language-heatmap', label: '7. Model × Language Matrix', icon: BarChart2 },
    { id: 'what-humans-heard', label: '8. What Humans Actually Heard', icon: ShieldAlert },
    { id: 'evaluator-comments', label: '9. Evaluator Comments Explorer', icon: MessageSquare },
    { id: 'discussion', label: '10. Why Pronunciation Rules', icon: ShieldAlert },
    { id: 'surprise-findings', label: '11. Researcher Surprises (Q5)', icon: Star },
    { id: 'blog-topics', label: '12. Title Design & Published Insights', icon: BookOpen },
    { id: 'limitations', label: '13. Study Limitations', icon: ShieldAlert },
    { id: 'recommendations', label: '14. Actionable Guidelines', icon: ShieldAlert },
  ];

  const handleScrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <aside id="sidebar-nav" className="hidden lg:block w-72 shrink-0 sticky top-24 self-start max-h-[80vh] overflow-y-auto pr-4 scrollbar-thin">
      <div className="flex items-center gap-2 mb-4 px-2">
        <TableOfContents className="w-4 h-4 text-slate-500" />
        <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Article Contents
        </span>
      </div>
      <nav aria-label="Article section navigation" className="space-y-1">
        {sections.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              id={`nav-btn-${sec.id}`}
              onClick={() => handleScrollTo(sec.id)}
              className={`w-full text-left flex items-start gap-3 py-2.5 px-3 rounded-lg text-sm transition-all focus:outline-none focus:ring-1 focus:ring-slate-300 ${
                isActive
                  ? 'bg-slate-900 text-white font-medium shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${isActive ? 'text-orange-400' : 'text-slate-400'}`} />
              <span className="leading-snug">{sec.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-8 pt-6 border-t border-slate-200 px-3">
        <h4 className="font-mono text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wider">
          RESEARCH SIGNAL
        </h4>
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-xs text-slate-500 space-y-2">
          <div>
            <span className="font-bold text-slate-700">Dataset size:</span> 44,387 paired battles
          </div>
          <div>
            <span className="font-bold text-slate-700">Evaluation:</span> Multi-lingual crowdsourced
          </div>
          <div>
            <span className="font-bold text-slate-700">Audit Cycle:</span> Q2 2026 Release
          </div>
        </div>
      </div>
    </aside>
  );
}
