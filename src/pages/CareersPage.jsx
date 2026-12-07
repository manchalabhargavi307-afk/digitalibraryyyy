import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Circle,
  ChevronDown,
  FileText,
  Sparkles,
  TrendingUp,
  Target,
  Trophy,
  ArrowRight
} from 'lucide-react';
import { careersData } from '../data/platformData';
import { careerRolesData, hackathonItemsData } from '../data/careerHackathonData';
import { useCareer } from '../context/CareerContext';

const CHECKLIST_KEY = 'careers_readiness_checklist';
const MILESTONES_KEY = 'careers_role_milestones';

export const CareersPage = ({ onOpenAbout, onOpenIdCard, onNavigate }) => {
  const { targetRoleId, targetRole, selectTargetRole } = useCareer();

  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_KEY);
      return saved ? JSON.parse(saved) : { 'cr-1': true };
    } catch {
      return { 'cr-1': true };
    }
  });

  const [completedMilestones, setCompletedMilestones] = useState(() => {
    try {
      const saved = localStorage.getItem(MILESTONES_KEY);
      return saved ? JSON.parse(saved) : { 'ds-m1': true };
    } catch {
      return { 'ds-m1': true };
    }
  });

  const [openQuestionIdx, setOpenQuestionIdx] = useState(0);

  const toggleItem = (id) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleMilestone = (id) => {
    setCompletedMilestones((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(MILESTONES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const completedCount = careersData.readinessChecklist.filter((i) => checkedItems[i.id]).length;

  const matchingHackathonCount = targetRoleId
    ? hackathonItemsData.filter((h) => h.roleIds.includes(targetRoleId)).length
    : 0;

  return (
    <div className="max-w-[1220px] mx-auto px-4 py-6 md:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Career Tracks · Role Roadmaps &amp; Placement Readiness
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1 flex items-center gap-2.5">
            <Briefcase className="w-7 h-7 text-blue-600 dark:text-cyan-400" />
            <span>Careers Hub</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Select a Target Role below to personalize your roadmap and automatically highlight matching Hackathon Projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>View Student Resume</span>
          </button>
          <button
            type="button"
            onClick={onOpenIdCard}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/90 hover:bg-slate-100 dark:bg-[#071430]/90 dark:hover:bg-[#0c234e] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
          >
            <span>Open ID Card</span>
          </button>
        </div>
      </div>

      {/* Active Target Career Goal Linked Banner */}
      {targetRole && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-cyan-500/15 dark:from-blue-600/20 dark:via-indigo-600/20 dark:to-cyan-500/20 border border-blue-400/50 dark:border-cyan-400/40 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md flex-shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono font-bold uppercase text-blue-700 dark:text-cyan-300">
                Active Career Goal
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {targetRole.title}{' '}
                <span className="font-normal text-xs text-slate-600 dark:text-slate-300">
                  · {matchingHackathonCount} matching Hackathon{matchingHackathonCount === 1 ? '' : 's'} ready
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('#/hackathons') : (window.location.hash = '#/hackathons'))}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md self-start sm:self-auto cursor-pointer"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>View Recommended Hackathons</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 4 Interactive Career Role Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {careerRolesData.map((role) => {
          const isSelected = targetRoleId === role.id;
          const doneMilestones = role.milestones.filter((m) => completedMilestones[m.id]).length;
          const milestonePct = Math.round((doneMilestones / role.milestones.length) * 100);

          return (
            <div
              key={role.id}
              className={`rounded-2xl p-5 shadow-xl backdrop-blur-xl transition-all flex flex-col justify-between border-2 ${
                isSelected
                  ? 'bg-white dark:bg-gradient-to-br dark:from-[#0f2b5e]/95 dark:to-[#061533]/95 border-blue-500 dark:border-cyan-400 ring-2 ring-blue-500/20 dark:ring-cyan-400/20'
                  : 'bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] hover:border-blue-400 dark:hover:border-cyan-400/50'
              }`}
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                      <TrendingUp className="w-3 h-3" /> {role.demand}
                    </span>
                    <span className="text-[11px] font-mono font-semibold text-blue-600 dark:text-cyan-300">
                      {role.salaryRange}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-cyan-400 inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {role.match}
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                  {role.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {role.summary}
                </p>

                {/* Required Skills */}
                <div className="mb-4">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Required Skills
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {role.requiredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-[#030817]/80 text-slate-800 dark:text-cyan-200 border border-slate-200 dark:border-slate-800 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Roadmap Milestones */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Roadmap Milestones
                    </span>
                    <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-cyan-300">
                      {doneMilestones}/{role.milestones.length} ({milestonePct}%)
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {role.milestones.map((m) => {
                      const done = !!completedMilestones[m.id];
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => toggleMilestone(m.id)}
                          className="w-full flex items-start gap-2 p-2 rounded-xl bg-slate-50/90 hover:bg-blue-50/60 dark:bg-[#030817]/70 dark:hover:bg-[#0c234e]/70 border border-slate-200/80 dark:border-slate-800 text-left transition-colors cursor-pointer"
                        >
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400 dark:text-slate-500 flex-shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-xs leading-snug ${
                              done
                                ? 'line-through text-slate-400 dark:text-slate-500'
                                : 'text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {m.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Select Target Role Action */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700/50 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => selectTargetRole(role.id)}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                      : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-blue-500/20'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Target Role Selected</span>
                    </>
                  ) : (
                    <>
                      <Target className="w-4 h-4" />
                      <span>Select Target Role</span>
                    </>
                  )}
                </button>

                {isSelected && (
                  <button
                    type="button"
                    onClick={() => (onNavigate ? onNavigate('#/hackathons') : (window.location.hash = '#/hackathons'))}
                    className="py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-cyan-300 text-xs font-bold border border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    Hackathons →
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom 2-Column Section: Checklist + Interview Q&A */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Readiness Checklist */}
        <div className="bg-white/90 dark:bg-[#071430]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Placement Readiness Checklist
            </h2>
            <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-300">
              {completedCount}/{careersData.readinessChecklist.length} Done
            </span>
          </div>

          <div className="space-y-2.5">
            {careersData.readinessChecklist.map((item) => {
              const isDone = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/90 hover:bg-blue-50/60 dark:bg-[#030817]/70 dark:hover:bg-[#0c234e]/60 border border-slate-200 dark:border-slate-800 text-left transition-all cursor-pointer"
                >
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 dark:text-slate-500 flex-shrink-0 mt-0.5" />
                  )}
                  <span
                    className={`text-xs font-medium leading-relaxed ${
                      isDone
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interview Prep Accordion */}
        <div className="bg-white/90 dark:bg-[#071430]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Technical Interview Prep
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              DS · ML · Cloud · SQL
            </span>
          </div>

          <div className="space-y-2.5">
            {careersData.interviewTopics.map((item, idx) => {
              const isOpen = openQuestionIdx === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50/90 dark:bg-[#030817]/70 border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenQuestionIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-2 p-3.5 text-left cursor-pointer"
                  >
                    <div>
                      <span className="block text-[10px] font-mono font-bold uppercase text-blue-600 dark:text-cyan-400">
                        {item.topic}
                      </span>
                      <span className="block text-xs font-semibold text-slate-900 dark:text-white mt-0.5">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-cyan-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/70 dark:border-slate-800/80">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
