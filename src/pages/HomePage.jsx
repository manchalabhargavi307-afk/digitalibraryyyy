import React, { useState, useMemo, useEffect } from 'react';
import { StudentCard } from '../components/StudentCard';
import { subjectsConfig, getSubjectConfig } from '../data/subjectsConfig';
import { getSubjectModules } from '../utils/syllabusStorage';
import { hackathonItemsData } from '../data/careerHackathonData';
import {
  programmingLanguageTracks,
  upcomingSkillsRoadmaps
} from '../data/skillLearnData';
import { useCareer } from '../context/CareerContext';
import {
  Database,
  Cloud,
  Trophy,
  GraduationCap,
  Briefcase,
  Wrench,
  ChevronRight,
  Target,
  Flame,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  X
} from 'lucide-react';

const STREAK_KEY = 'skilllearn_streak_state';

function getAndUpdateStreak() {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) {
      const init = { count: 1, lastDate: today };
      localStorage.setItem(STREAK_KEY, JSON.stringify(init));
      return 1;
    }
    const parsed = JSON.parse(raw);
    if (parsed.lastDate === today) {
      return Math.max(1, parsed.count || 1);
    }
    const prev = new Date(parsed.lastDate);
    const now = new Date(today);
    const diffDays = Math.round((now - prev) / (1000 * 60 * 60 * 24));
    const nextCount = diffDays === 1 ? (parsed.count || 1) + 1 : 1;
    localStorage.setItem(STREAK_KEY, JSON.stringify({ count: nextCount, lastDate: today }));
    return nextCount;
  } catch {
    return 1;
  }
}

export const HomePage = ({
  activeSubject = 'data-science',
  onNavigate,
  onSelectSubject,
  onOpenExperiment,
  onOpenLab,
  onOpenSandbox,
  onOpenTools,
  onOpenIdCard,
  onOpenAbout,
  onZoomAvatar
}) => {
  const { targetRoleId, targetRole, submittedProjects } = useCareer();
  const [activeExpModal, setActiveExpModal] = useState(null);
  const [syllabusVersion, setSyllabusVersion] = useState(0);

  useEffect(() => {
    const bump = () => setSyllabusVersion((v) => v + 1);
    window.addEventListener('syllabus-updated', bump);
    return () => window.removeEventListener('syllabus-updated', bump);
  }, []);

  const activeSubjectConfig = getSubjectConfig(activeSubject);
  const activeModules = useMemo(
    () => getSubjectModules(activeSubjectConfig.id),
    [activeSubjectConfig.id, syllabusVersion]
  );
  const dsModulesCount = useMemo(
    () => getSubjectModules('data-science').length,
    [syllabusVersion]
  );
  const ccModulesCount = useMemo(
    () => getSubjectModules('cloud-computing').length,
    [syllabusVersion]
  );

  const labNumbers = Array.from(
    { length: activeSubjectConfig.labGroupCount },
    (_, i) => i + 1
  );

  // Live telemetry computed from localStorage for the 3 Bento Cards
  const stats = useMemo(() => {
    // 1. Active Subjects Progress
    const dsConfig = subjectsConfig['data-science'];
    const ccConfig = subjectsConfig['cloud-computing'];

    let dsTouched = 0;
    let ccTouched = 0;
    try {
      dsConfig.modules.forEach((m) => {
        if (localStorage.getItem(`module_content_${m.id}`)) dsTouched++;
      });
      dsConfig.labs.forEach((l) => {
        if (localStorage.getItem(`user_code_${l.id}`)) dsTouched++;
      });
      ccConfig.modules.forEach((m) => {
        if (localStorage.getItem(`cloud-computing_module_content_${m.id}`)) ccTouched++;
      });
      ccConfig.labs.forEach((l) => {
        if (localStorage.getItem(`cloud_lab_code_${l.id}`)) ccTouched++;
      });
    } catch {}

    const dsTotal = dsConfig.modules.length + dsConfig.labs.length;
    const ccTotal = ccConfig.modules.length + ccConfig.labs.length;
    // Show baseline syllabus access + live lab/note edits
    const dsPct = Math.min(100, Math.max(20, Math.round(((dsTouched + 6) / dsTotal) * 100)));
    const ccPct = Math.min(100, Math.max(15, Math.round(((ccTouched + 2) / ccTotal) * 100)));

    // 2. Career Role Milestones & Linked Hackathons
    let roleMilestoneDone = 0;
    let roleMilestoneTotal = targetRole ? targetRole.milestones.length : 0;
    if (targetRole) {
      try {
        const saved = JSON.parse(localStorage.getItem('careers_role_milestones') || '{}');
        roleMilestoneDone = targetRole.milestones.filter((m) => saved[m.id]).length;
      } catch {}
    }
    const linkedHackathons = targetRoleId
      ? hackathonItemsData.filter((h) => h.roleIds.includes(targetRoleId)).length
      : hackathonItemsData.length;

    // 3. SkillLearn Completion & Streak
    const totalChallenges = programmingLanguageTracks.reduce(
      (sum, t) => sum + t.challenges.length,
      0
    );
    const totalUpcoming = upcomingSkillsRoadmaps.reduce(
      (sum, r) => sum + r.milestones.length,
      0
    );

    let solvedCount = 0;
    let upcomingDone = 0;
    try {
      const savedSolved = JSON.parse(
        localStorage.getItem('skilllearn_solved_challenges') || '{}'
      );
      solvedCount = programmingLanguageTracks.reduce(
        (sum, t) => sum + t.challenges.filter((c) => savedSolved[c.id]).length,
        0
      );

      const savedUpcoming = JSON.parse(
        localStorage.getItem('skilllearn_upcoming_progress') || '{"gai-1":true}'
      );
      upcomingDone = upcomingSkillsRoadmaps.reduce(
        (sum, r) => sum + r.milestones.filter((m) => savedUpcoming[m.id]).length,
        0
      );
    } catch {}

    const skillTotal = totalChallenges + totalUpcoming;
    const skillDone = solvedCount + upcomingDone;
    const skillPct = skillTotal > 0 ? Math.round((skillDone / skillTotal) * 100) : 0;
    const streakDays = getAndUpdateStreak();

    return {
      dsPct,
      ccPct,
      dsTouched,
      ccTouched,
      roleMilestoneDone,
      roleMilestoneTotal,
      linkedHackathons,
      solvedCount,
      totalChallenges,
      upcomingDone,
      totalUpcoming,
      skillPct,
      streakDays
    };
  }, [targetRole, targetRoleId]);

  const handleExpClick = (num) => {
    const matching = activeSubjectConfig.labs.filter((e) => e.expNumber === num);
    if (matching.length === 1) {
      const lab = matching[0];
      if (onOpenLab) {
        onOpenLab(activeSubjectConfig.id, lab);
      } else {
        onOpenExperiment(lab.moduleId, lab.id);
      }
    } else if (matching.length > 1) {
      setActiveExpModal({ num, parts: matching });
    } else if (activeSubjectConfig.labs[0]) {
      const fallback = activeSubjectConfig.labs[0];
      if (onOpenLab) onOpenLab(activeSubjectConfig.id, fallback);
      else onOpenExperiment(fallback.moduleId, fallback.id);
    }
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 pt-3 pb-7 space-y-6">
      {/* Command Center Intro + Student Details / Digital ID Card Widget */}
      <div className="flex flex-col lg:flex-row gap-5 items-stretch lg:items-start justify-between">
        <div className="flex-1 min-w-0 bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Student Command Center · Unified Platform
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
              Welcome back to your Digital Library &amp; Lab Hub
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Track Data Science and Cloud Computing syllabus progress, align your target career role with hackathons, practice programming challenges, and launch the Pyodide Wasm or Cloud YAML sandbox in one click.
            </p>
          </div>

          {/* Primary Quick-Launch Actions */}
          <div className="flex flex-wrap gap-2.5 mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={onOpenTools}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all cursor-pointer"
            >
              <Wrench className="w-4 h-4" />
              <span>Launch Pyodide Playground</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/cloud-sandbox')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#030817]/90 dark:hover:bg-[#0c234e] text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-cyan-500/30 font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              <Cloud className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
              <span>Cloud YAML Sandbox</span>
            </button>
          </div>
        </div>

        {/* Preserved Student Details / Digital ID Card Widget */}
        <div className="w-full lg:w-auto">
          <StudentCard
            onOpenIdCard={onOpenIdCard}
            onOpenAbout={onOpenAbout}
            onZoomAvatar={onZoomAvatar}
          />
        </div>
      </div>

      {/* ORIGINAL 3-COLUMN CORE BENTO ROW (Synced to Last-Opened Subject) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card 1: MODULES */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="text-lg">📚</span> MODULES
              </h2>
              <span className="text-xs text-blue-600 dark:text-cyan-300 font-mono font-medium">
                {activeModules.length} Modules · {activeSubjectConfig.shortName}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {activeSubjectConfig.modulesDescription}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {activeModules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate(`${activeSubjectConfig.routes.modulesBase}/${mod.id}`)}
                  className="min-w-[54px] px-4 py-2.5 text-center font-bold text-lg rounded-xl bg-slate-100 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 text-slate-800 hover:text-white border border-slate-200 hover:border-blue-400 dark:bg-[#030817] dark:hover:bg-gradient-to-r dark:hover:from-blue-600 dark:hover:to-cyan-500 dark:text-slate-200 dark:hover:text-white dark:border-[rgba(125,190,255,0.20)] dark:hover:border-cyan-400 transition-all shadow-sm cursor-pointer"
                >
                  {mod.id}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={() => onNavigate(activeSubjectConfig.routes.modulesAll)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-300 dark:hover:text-cyan-200 cursor-pointer"
            >
              <span>Browse &amp; Edit {activeSubjectConfig.name} Notes</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: LAB EXPERIMENTS */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="text-lg">🧪</span> {activeSubjectConfig.labsTitle}
              </h2>
              <span className="text-xs text-blue-600 dark:text-cyan-300 font-mono font-medium">
                {activeSubjectConfig.labsBadge}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {activeSubjectConfig.labsDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {labNumbers.map((num) => {
                const parts = activeSubjectConfig.labs.filter((e) => e.expNumber === num);
                const hasSub = parts.length > 1;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleExpClick(num)}
                    className="min-w-[48px] px-3.5 py-2 text-center font-bold text-base rounded-xl bg-slate-100 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 text-slate-800 hover:text-white border border-slate-200 hover:border-blue-400 dark:bg-[#030817] dark:hover:bg-gradient-to-r dark:hover:from-blue-600 dark:hover:to-cyan-500 dark:text-slate-200 dark:hover:text-white dark:border-[rgba(125,190,255,0.20)] dark:hover:border-cyan-400 transition-all relative group shadow-sm cursor-pointer"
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
              onClick={() => onNavigate(activeSubjectConfig.routes.labsDirectory)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-300 dark:hover:text-cyan-200 cursor-pointer"
            >
              <span>View Full {activeSubjectConfig.shortName} Lab Directory</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 3: TOOLS & PLAYGROUND / SANDBOX */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="text-lg">🛠️</span> {activeSubjectConfig.sandbox.title}
              </h2>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-medium">
                {activeSubjectConfig.sandbox.badge}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {activeSubjectConfig.sandbox.description}
            </p>
            <div className="p-3 bg-slate-50 dark:bg-[#030817]/80 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 font-mono">
              {activeSubjectConfig.sandbox.features.map((feat, idx) => (
                <div key={idx}>✓ {feat}</div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={() =>
                onOpenSandbox
                  ? onOpenSandbox(activeSubjectConfig.id)
                  : onOpenTools()
              }
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 dark:shadow-cyan-500/20 transition-all cursor-pointer"
            >
              <Wrench className="w-4 h-4" />
              <span>{activeSubjectConfig.sandbox.buttonLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3 QUICK-ACCESS BENTO CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* BENTO CARD 1: Active Subjects Progress (Data Science & Cloud Computing) */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-600/25 text-blue-600 dark:text-cyan-300 flex items-center justify-center">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Active Subjects
                  </h2>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    2 Enrolled Courses
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-cyan-500/15 dark:text-cyan-300 border border-blue-200 dark:border-cyan-500/30">
                Live
              </span>
            </div>

            <div className="space-y-3 mt-3">
              {/* Data Science Progress Row */}
              <button
                type="button"
                onClick={() => onSelectSubject('data-science')}
                className="w-full text-left p-3 rounded-xl bg-slate-50/90 hover:bg-blue-50/70 dark:bg-[#030817]/75 dark:hover:bg-[#0c234e]/75 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-cyan-400/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                    Data Science
                  </span>
                  <span className="font-mono font-bold text-blue-600 dark:text-cyan-300">
                    {stats.dsPct}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-1.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                    style={{ width: `${stats.dsPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  <span>{dsModulesCount} Modules · 10 Python Labs</span>
                  <span className="text-blue-600 dark:text-cyan-400 group-hover:underline">
                    {activeSubjectConfig.id === 'data-science' ? 'Active ●' : 'Open →'}
                  </span>
                </div>
              </button>

              {/* Cloud Computing Progress Row */}
              <button
                type="button"
                onClick={() => onSelectSubject('cloud-computing')}
                className="w-full text-left p-3 rounded-xl bg-slate-50/90 hover:bg-indigo-50/70 dark:bg-[#030817]/75 dark:hover:bg-[#0c234e]/75 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Cloud className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    Cloud Computing
                  </span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-cyan-300">
                    {stats.ccPct}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-1.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-400"
                    style={{ width: `${stats.ccPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  <span>{ccModulesCount} Modules · 6 Cloud Labs</span>
                  <span className="text-indigo-600 dark:text-cyan-400 group-hover:underline">
                    {activeSubjectConfig.id === 'cloud-computing' ? 'Active ●' : 'Open →'}
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/40 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('#/exps')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-300 dark:hover:text-cyan-200 cursor-pointer"
            >
              DS Lab Directory
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/cloud-labs')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-cyan-200 cursor-pointer"
            >
              Cloud Lab Directory
            </button>
          </div>
        </div>

        {/* BENTO CARD 2: Current Target Career Role -> 1-Click Linked Hackathons */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-300 flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Target Career Goal
                  </h2>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    Synced with Hackathons
                  </span>
                </div>
              </div>
              {submittedProjects.length > 0 && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                  {submittedProjects.length} Built
                </span>
              )}
            </div>

            {targetRole ? (
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-blue-50/90 to-cyan-50/70 dark:from-[#071a3e] dark:to-[#030b1e] border border-blue-200 dark:border-cyan-500/30 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-black text-slate-900 dark:text-white">
                    {targetRole.title}
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0" />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                  {targetRole.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono">
                  <span className="text-blue-700 dark:text-cyan-300 font-semibold">
                    Milestones: {stats.roleMilestoneDone}/{stats.roleMilestoneTotal}
                  </span>
                  <span className="text-amber-700 dark:text-amber-300 font-semibold">
                    {stats.linkedHackathons} Matched Hackathon{stats.linkedHackathons === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#030817]/75 border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  No Target Role Selected Yet
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Pick Data Scientist, Cloud Solutions Architect, ML Engineer, or Full-Stack AI Developer in Careers to personalize recommended hackathons.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/40 flex flex-col sm:flex-row gap-2">
            {targetRole ? (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('#/hackathons')}
                  className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Linked Hackathons</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('#/careers')}
                  className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  Switch
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('#/careers')}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Select Target Role in Careers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* BENTO CARD 3: SkillLearn Streak & Completion Stats */}
        <div className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    SkillLearn Stats
                  </h2>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                    Languages &amp; Roadmaps
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300 border border-orange-200 dark:border-orange-500/30">
                <Flame className="w-3.5 h-3.5" />
                {stats.streakDays}d Streak
              </span>
            </div>

            {/* Completion Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-[11px] font-mono mb-1">
                <span className="text-slate-500 dark:text-slate-400">Overall Mastery</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-300">
                  {stats.skillPct}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${stats.skillPct}%` }}
                />
              </div>
            </div>

            {/* 2 Mini Stat Tiles */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#030817]/75 border border-slate-200 dark:border-slate-800">
                <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  Challenges Solved
                </span>
                <span className="text-lg font-black text-slate-900 dark:text-white">
                  {stats.solvedCount}
                  <span className="text-xs font-mono font-normal text-slate-500">
                    /{stats.totalChallenges}
                  </span>
                </span>
                <span className="block text-[10px] text-blue-600 dark:text-cyan-400">
                  Py · SQL · Java · Go
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#030817]/75 border border-slate-200 dark:border-slate-800">
                <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  Upcoming Skills
                </span>
                <span className="text-lg font-black text-slate-900 dark:text-white">
                  {stats.upcomingDone}
                  <span className="text-xs font-mono font-normal text-slate-500">
                    /{stats.totalUpcoming}
                  </span>
                </span>
                <span className="block text-[10px] text-emerald-600 dark:text-emerald-400">
                  GenAI · MLOps · Sec
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700/40">
            <button
              type="button"
              onClick={() => onNavigate('#/skilllearn')}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 hover:from-emerald-500 hover:to-cyan-400 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Continue SkillLearn</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sub-experiment Picker Modal */}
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
                    const mId = part.moduleId;
                    const pId = part.id;
                    setActiveExpModal(null);
                    onOpenExperiment(mId, pId);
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
