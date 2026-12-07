import React, { useState } from 'react';
import {
  GraduationCap,
  Code2,
  Sparkles,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Play,
  Lightbulb,
  RotateCcw,
  BookOpen,
  Terminal,
  Clock
} from 'lucide-react';
import {
  programmingLanguageTracks,
  upcomingSkillsRoadmaps
} from '../data/skillLearnData';

const UPCOMING_STORAGE_KEY = 'skilllearn_upcoming_progress';
const SOLVED_CHALLENGES_KEY = 'skilllearn_solved_challenges';

export const SkillLearnPage = ({ onOpenPlayground }) => {
  const [activeSubTab, setActiveSubTab] = useState('languages'); // 'languages' | 'upcoming'
  const [selectedLangId, setSelectedLangId] = useState('python');
  const [copiedId, setCopiedId] = useState(null);
  const [openHintId, setOpenHintId] = useState(null);

  const [solvedChallenges, setSolvedChallenges] = useState(() => {
    try {
      const saved = localStorage.getItem(SOLVED_CHALLENGES_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [upcomingProgress, setUpcomingProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(UPCOMING_STORAGE_KEY);
      return saved ? JSON.parse(saved) : { 'gai-1': true };
    } catch {
      return { 'gai-1': true };
    }
  });

  const activeTrack =
    programmingLanguageTracks.find((t) => t.id === selectedLangId) ||
    programmingLanguageTracks[0];

  const handleCopySnippet = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {}
  };

  const toggleSolvedChallenge = (challengeId) => {
    setSolvedChallenges((prev) => {
      const next = { ...prev, [challengeId]: !prev[challengeId] };
      try {
        localStorage.setItem(SOLVED_CHALLENGES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleUpcomingMilestone = (milestoneId) => {
    setUpcomingProgress((prev) => {
      const next = { ...prev, [milestoneId]: !prev[milestoneId] };
      try {
        localStorage.setItem(UPCOMING_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetUpcomingProgress = () => {
    if (window.confirm('Reset all Upcoming Skills roadmap checkboxes?')) {
      setUpcomingProgress({});
      try {
        localStorage.removeItem(UPCOMING_STORAGE_KEY);
      } catch {}
    }
  };

  // Load the selected coding challenge directly into our Pyodide Wasm Playground (#/tools)
  const handleTryInPlayground = (challenge) => {
    try {
      localStorage.setItem('user_code_tools', challenge.playgroundCode);
    } catch (err) {
      console.error('Could not preload challenge into playground:', err);
    }
    if (onOpenPlayground) {
      onOpenPlayground();
    } else {
      window.location.hash = '#/tools';
    }
  };

  const totalMilestones = upcomingSkillsRoadmaps.reduce(
    (sum, r) => sum + r.milestones.length,
    0
  );
  const completedMilestones = upcomingSkillsRoadmaps.reduce(
    (sum, r) => sum + r.milestones.filter((m) => upcomingProgress[m.id]).length,
    0
  );
  const overallRoadmapPct = Math.round((completedMilestones / totalMilestones) * 100);

  const difficultyBadgeStyle = (difficulty) => {
    if (difficulty === 'Easy') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30';
    }
    if (difficulty === 'Medium') {
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30';
    }
    return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30';
  };

  return (
    <div className="max-w-[1220px] mx-auto px-4 py-6 md:py-8">
      {/* Header + 2-Sub-Tab Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Interactive Learning Hub · Cheat Sheets, Challenges &amp; Roadmaps
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1 flex items-center gap-2.5">
            <GraduationCap className="w-7 h-7 text-blue-600 dark:text-cyan-400" />
            <span>SkillLearn</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Practice core programming languages in our browser-based Pyodide runner and track emerging tech roadmaps.
          </p>
        </div>

        {/* Clean 2-Sub-Tab Switcher */}
        <div
          role="tablist"
          aria-label="SkillLearn Sections"
          className="inline-flex p-1 rounded-2xl bg-slate-200/80 dark:bg-[#071430]/90 border border-slate-300/70 dark:border-[rgba(125,190,255,0.22)] self-start md:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'languages'}
            onClick={() => setActiveSubTab('languages')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'languages'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Programming Languages</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSubTab === 'upcoming'}
            onClick={() => setActiveSubTab('upcoming')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'upcoming'
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Upcoming Skills</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: PROGRAMMING LANGUAGES */}
      {activeSubTab === 'languages' && (
        <div className="space-y-6">
          {/* Language Track Selector Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {programmingLanguageTracks.map((track) => {
              const isSelected = track.id === activeTrack.id;
              const solvedInTrack = track.challenges.filter(
                (c) => solvedChallenges[c.id]
              ).length;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setSelectedLangId(track.id);
                    setOpenHintId(null);
                  }}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-blue-400 shadow-lg shadow-blue-500/20'
                      : 'bg-white/90 dark:bg-[#071430]/85 text-slate-900 dark:text-slate-100 border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] hover:border-blue-400 dark:hover:border-cyan-400/50 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-blue-50 text-blue-700 dark:bg-cyan-500/15 dark:text-cyan-300'
                      }`}
                    >
                      {track.shortTag}
                    </span>
                    <span
                      className={`text-[10px] font-mono ${
                        isSelected ? 'text-cyan-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {solvedInTrack}/{track.challenges.length} Solved
                    </span>
                  </div>
                  <div className="text-base font-extrabold">{track.name}</div>
                  <p
                    className={`text-[11px] mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-blue-50' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {track.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Runtime Info Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#071430]/85 border border-slate-200 dark:border-[rgba(125,190,255,0.22)] shadow-sm">
            <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
              <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
              <span>
                <strong className="text-slate-900 dark:text-white">{activeTrack.name} Track:</strong>{' '}
                {activeTrack.runtimeNote}
              </span>
            </div>
            <span className="text-[11px] font-mono font-semibold text-blue-600 dark:text-cyan-400">
              {activeTrack.cheatSheet.length} Cheat Sheets · {activeTrack.challenges.length} Challenges
            </span>
          </div>

          {/* 2-Column Content: Syntax Cheat Sheet + Coding Challenges */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* LEFT (5 cols): Syntax Cheat Sheet */}
            <div className="lg:col-span-5 bg-white/90 dark:bg-[#071430]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl space-y-3.5 h-fit">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>{activeTrack.name} Syntax Cheat Sheet</span>
                </h2>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  Quick Ref
                </span>
              </div>

              {activeTrack.cheatSheet.map((item, idx) => {
                const snippetKey = `${activeTrack.id}-cs-${idx}`;
                return (
                  <div
                    key={snippetKey}
                    className="rounded-xl bg-slate-50 dark:bg-[#030817]/80 border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <div className="px-3 py-2 flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80">
                      <span className="text-xs font-bold text-slate-800 dark:text-cyan-300">
                        {item.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopySnippet(snippetKey, item.code)}
                        className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-300 cursor-pointer"
                      >
                        {copiedId === snippetKey ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-3 text-[11px] font-mono text-slate-800 dark:text-slate-200 overflow-x-auto leading-relaxed">
                      <code>{item.code}</code>
                    </pre>
                    <div className="px-3 pb-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.note}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT (7 cols): Interactive Coding Challenges */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>{activeTrack.name} Coding Challenges</span>
                </h2>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Click &ldquo;Try in Playground&rdquo; to execute in browser
                </span>
              </div>

              {activeTrack.challenges.map((challenge, idx) => {
                const isSolved = !!solvedChallenges[challenge.id];
                const isHintOpen = openHintId === challenge.id;

                return (
                  <div
                    key={challenge.id}
                    className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl transition-all"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400">
                          #{idx + 1}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {challenge.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${difficultyBadgeStyle(
                            challenge.difficulty
                          )}`}
                        >
                          {challenge.difficulty}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleSolvedChallenge(challenge.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                            isSolved
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40'
                              : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
                          }`}
                        >
                          {isSolved ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Circle className="w-3.5 h-3.5" />
                          )}
                          <span>{isSolved ? 'Solved' : 'Mark Solved'}</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                      {challenge.prompt}
                    </p>

                    {/* Starter Code Preview */}
                    <pre className="p-3 rounded-xl bg-slate-50 dark:bg-[#030817]/85 border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-800 dark:text-cyan-200 overflow-x-auto leading-relaxed mb-3">
                      <code>{challenge.starterSnippet}</code>
                    </pre>

                    {/* Hint Drawer */}
                    {isHintOpen && (
                      <div className="mb-3 p-3 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>{challenge.hint}</span>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-700/50">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenHintId(isHintOpen ? null : challenge.id)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-300 dark:hover:text-amber-200 cursor-pointer"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>{isHintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTryInPlayground(challenge)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Try in Playground</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: UPCOMING SKILLS ROADMAPS */}
      {activeSubTab === 'upcoming' && (
        <div className="space-y-6">
          {/* Overall Roadmap Progress Banner */}
          <div className="bg-white/90 dark:bg-[#071430]/90 border border-slate-200 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-4 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Upcoming Skills Roadmap Progress
                </span>
                <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-300">
                  {completedMilestones}/{totalMilestones} Milestones ({overallRoadmapPct}%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${overallRoadmapPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={resetUpcomingProgress}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-700 self-start sm:self-auto cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          </div>

          {/* 4 Structured Roadmap Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {upcomingSkillsRoadmaps.map((roadmap) => {
              const doneCount = roadmap.milestones.filter(
                (m) => upcomingProgress[m.id]
              ).length;
              const pct = Math.round((doneCount / roadmap.milestones.length) * 100);

              return (
                <div
                  key={roadmap.id}
                  className="bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-5 shadow-xl backdrop-blur-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-cyan-300 border border-indigo-200 dark:border-cyan-500/30">
                        {roadmap.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5" /> {roadmap.timeline}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                      {roadmap.title}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {roadmap.description}
                    </p>

                    {/* Per-Card Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-500 dark:text-slate-400">
                          {doneCount} of {roadmap.milestones.length} completed
                        </span>
                        <span className="font-bold text-blue-600 dark:text-cyan-300">
                          {pct}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {/* Interactive Progress Checkboxes (saved to localStorage) */}
                    <div className="space-y-2">
                      {roadmap.milestones.map((milestone) => {
                        const checked = !!upcomingProgress[milestone.id];
                        return (
                          <label
                            key={milestone.id}
                            className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/90 hover:bg-blue-50/60 dark:bg-[#030817]/70 dark:hover:bg-[#0c234e]/60 border border-slate-200 dark:border-slate-800 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleUpcomingMilestone(milestone.id)}
                              className="mt-0.5 h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-cyan-500 cursor-pointer accent-blue-600"
                            />
                            <span
                              className={`text-xs font-medium leading-snug ${
                                checked
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {milestone.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
