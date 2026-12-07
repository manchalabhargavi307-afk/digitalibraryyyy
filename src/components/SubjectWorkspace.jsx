import React, { useState, useEffect } from 'react';
import {
  Database,
  Cloud,
  BookOpen,
  FlaskConical,
  Wrench,
  ChevronRight,
  X
} from 'lucide-react';
import { subjectsConfig } from '../data/subjectsConfig';
import { getSubjectModules } from '../utils/syllabusStorage';

export const SubjectWorkspace = ({
  subjectConfig,
  onSelectSubject,
  onNavigate,
  onOpenLab,
  onOpenSandbox
}) => {
  const [activeExpModal, setActiveExpModal] = useState(null);
  const [liveModules, setLiveModules] = useState(() => getSubjectModules(subjectConfig.id));

  useEffect(() => {
    const sync = () => setLiveModules(getSubjectModules(subjectConfig.id));
    sync();
    window.addEventListener('syllabus-updated', sync);
    return () => window.removeEventListener('syllabus-updated', sync);
  }, [subjectConfig.id]);

  const isCloud = subjectConfig.id === 'cloud-computing';
  const labNumbers = Array.from({ length: subjectConfig.labGroupCount }, (_, i) => i + 1);

  const handleLabNumberClick = (num) => {
    const matching = subjectConfig.labs.filter((e) => e.expNumber === num);
    if (matching.length === 1) {
      onOpenLab(subjectConfig.id, matching[0]);
    } else if (matching.length > 1) {
      setActiveExpModal({ num, parts: matching });
    } else if (subjectConfig.labs[0]) {
      onOpenLab(subjectConfig.id, subjectConfig.labs[0]);
    }
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 py-6 md:py-8">
      {/* Subject Header & Inline Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Academic Subjects · MBU Digital Library
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1">
            {subjectConfig.name}
          </h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Course Code: {subjectConfig.courseCode} · {subjectConfig.subtitle}
          </p>
        </div>

        {/* Inline Subject Switcher */}
        <div className="inline-flex p-1 rounded-2xl bg-slate-200/80 dark:bg-[#071430]/90 border border-slate-300/70 dark:border-[rgba(125,190,255,0.22)] self-start md:self-auto">
          {Object.values(subjectsConfig).map((sub) => {
            const selected = sub.id === subjectConfig.id;
            const SubIcon = sub.id === 'cloud-computing' ? Cloud : Database;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSelectSubject(sub.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selected
                    ? sub.id === 'cloud-computing'
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md'
                      : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <SubIcon className="w-3.5 h-3.5" />
                <span>{sub.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified 3-Card Core Subject Hub */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 1: SYLLABUS MODULES */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span>SYLLABUS MODULES</span>
              </h2>
              <span className="text-xs text-blue-600 dark:text-cyan-300 font-mono font-medium">
                {liveModules.length} Modules
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {subjectConfig.modulesDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {liveModules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate(`${subjectConfig.routes.modulesBase}/${mod.id}`)}
                  className={`min-w-[50px] px-3.5 py-2 text-center font-bold text-base rounded-xl bg-slate-100 text-slate-800 hover:text-white border border-slate-200 dark:bg-[#030817] dark:text-slate-200 dark:hover:text-white dark:border-[rgba(125,190,255,0.20)] transition-all shadow-sm cursor-pointer ${
                    isCloud
                      ? 'hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-500 hover:border-indigo-400 dark:hover:border-cyan-400'
                      : 'hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:border-blue-400 dark:hover:border-cyan-400'
                  }`}
                >
                  {mod.id}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={() => onNavigate(subjectConfig.routes.modulesAll)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-300 dark:hover:text-cyan-200 cursor-pointer"
            >
              <span>Browse All Syllabus Notes</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: LAB EXPERIMENTS / HANDS-ON LABS */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span>{subjectConfig.labsTitle}</span>
              </h2>
              <span className="text-xs text-blue-600 dark:text-cyan-300 font-mono font-medium">
                {subjectConfig.labsBadge}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {subjectConfig.labsDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {labNumbers.map((num) => {
                const parts = subjectConfig.labs.filter((e) => e.expNumber === num);
                const hasSub = parts.length > 1;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleLabNumberClick(num)}
                    className={`min-w-[46px] px-3 py-2 text-center font-bold text-sm rounded-xl bg-slate-100 text-slate-800 hover:text-white border border-slate-200 dark:bg-[#030817] dark:text-slate-200 dark:hover:text-white dark:border-[rgba(125,190,255,0.20)] transition-all relative shadow-sm cursor-pointer ${
                      isCloud
                        ? 'hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-500 hover:border-indigo-400 dark:hover:border-cyan-400'
                        : 'hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:border-blue-400 dark:hover:border-cyan-400'
                    }`}
                  >
                    {num}
                    {hasSub && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-cyan-400 ring-2 ring-white dark:ring-[#030817]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={() => onNavigate(subjectConfig.routes.labsDirectory)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-300 dark:hover:text-cyan-200 cursor-pointer"
            >
              <span>View Full Lab Directory</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 3: INTERACTIVE SANDBOX / PLAYGROUND */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{subjectConfig.sandbox.title}</span>
              </h2>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                {subjectConfig.sandbox.badge}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {subjectConfig.sandbox.description}
            </p>
            <div className="p-3 bg-slate-50 dark:bg-[#030817]/80 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 font-mono">
              {subjectConfig.sandbox.features.map((feat, idx) => (
                <div key={idx}>✓ {feat}</div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={() => onOpenSandbox(subjectConfig.id)}
              className={`w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
                isCloud
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-indigo-500/20'
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-blue-500/20 dark:shadow-cyan-500/20'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>{subjectConfig.sandbox.buttonLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Syllabus Units Directory Grid */}
      <div className="mt-6 bg-white/90 dark:bg-[#071430]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            {subjectConfig.name} Syllabus Units
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Click any module to read or edit notes
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {liveModules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(`${subjectConfig.routes.modulesBase}/${mod.id}`)}
              className="text-left p-4 rounded-xl bg-slate-50/90 hover:bg-blue-50/80 dark:bg-[#030817]/70 dark:hover:bg-[#0c234e]/70 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-cyan-400">
                  MODULE {mod.id}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors" />
              </div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                {mod.title.replace(/^Module \d+:\s*/, '')}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Sub-experiment Picker Modal (for multi-part labs like Data Science Exp 1, 4, 5, 6) */}
      {activeExpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-cyan-500/40 rounded-2xl p-5 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveExpModal(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white p-1 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <span className="text-blue-600 dark:text-cyan-400 font-mono">Exp {activeExpModal.num}</span>
              <span>Select Sub-Experiment</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              This laboratory exercise contains {activeExpModal.parts.length} distinct parts:
            </p>
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {activeExpModal.parts.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => {
                    setActiveExpModal(null);
                    onOpenLab(subjectConfig.id, part);
                  }}
                  className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-400 dark:bg-[#090e1a] dark:hover:bg-blue-900/30 dark:border-slate-800 dark:hover:border-cyan-500/50 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="min-w-0 pr-3">
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 block mb-0.5">
                      Part {part.partLetter.toUpperCase()} ({part.id})
                    </span>
                    <p className="text-xs text-slate-800 group-hover:text-blue-900 dark:text-slate-200 dark:group-hover:text-white font-medium truncate">
                      {part.title}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-cyan-400 flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
