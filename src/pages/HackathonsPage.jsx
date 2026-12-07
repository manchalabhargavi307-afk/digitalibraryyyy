import React, { useState, useEffect } from 'react';
import {
  Trophy,
  Users,
  Calendar,
  ExternalLink,
  Terminal,
  Sparkles,
  CheckCircle2,
  X,
  Target,
  PlusCircle,
  Award,
  CreditCard,
  Trash2
} from 'lucide-react';
import {
  careerRolesData,
  hackathonItemsData,
  getRoleById
} from '../data/careerHackathonData';
import { useCareer } from '../context/CareerContext';

export const HackathonsPage = ({ onOpenPlayground, onNavigate, onOpenIdCard }) => {
  const {
    targetRoleId,
    targetRole,
    submittedProjects,
    addSubmittedProject,
    removeSubmittedProject
  } = useCareer();

  // Auto-filter to the user's selected Career Goal when set
  const [selectedRoleFilter, setSelectedRoleFilter] = useState(targetRoleId || 'all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  // Submit Project Modal state
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formRoleId, setFormRoleId] = useState(targetRoleId || 'data-scientist');
  const [formTechStack, setFormTechStack] = useState('Python, React, Cloud');
  const [formRepoUrl, setFormRepoUrl] = useState('');
  const [formSummary, setFormSummary] = useState('');
  const [submitBanner, setSubmitBanner] = useState(null);

  // Sync filter whenever targetRoleId changes from Careers
  useEffect(() => {
    if (targetRoleId) {
      setSelectedRoleFilter(targetRoleId);
      setFormRoleId(targetRoleId);
    }
  }, [targetRoleId]);

  const openSubmitModal = (prefillItem = null) => {
    if (prefillItem) {
      setFormTitle(prefillItem.title);
      setFormRoleId(prefillItem.roleIds[0] || targetRoleId || 'data-scientist');
      setFormTechStack(prefillItem.techStack.join(', '));
      setFormRepoUrl(prefillItem.repoUrl || '');
      setFormSummary(prefillItem.summary || '');
    } else {
      setFormTitle('');
      setFormRoleId(targetRoleId || 'data-scientist');
      setFormTechStack('Python, React, Tailwind CSS');
      setFormRepoUrl('');
      setFormSummary('');
    }
    setIsSubmitOpen(true);
  };

  const handleSubmitBuild = (e) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const techList = formTechStack
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const saved = addSubmittedProject({
      title: formTitle,
      roleIds: [formRoleId],
      techStack: techList,
      repoUrl: formRepoUrl,
      summary: formSummary
    });

    setIsSubmitOpen(false);
    setSubmitBanner(`"${saved.title}" saved to your Student Profile & ID Card!`);
    setTimeout(() => setSubmitBanner(null), 6000);
  };

  const filteredItems = hackathonItemsData.filter((item) => {
    const matchesRole =
      selectedRoleFilter === 'all' || item.roleIds.includes(selectedRoleFilter);
    const matchesType =
      selectedTypeFilter === 'All' || item.type === selectedTypeFilter;
    return matchesRole && matchesType;
  });

  // Sort recommended items to the top when viewing "All Roles"
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (!targetRoleId) return 0;
    const aMatch = a.roleIds.includes(targetRoleId) ? 1 : 0;
    const bMatch = b.roleIds.includes(targetRoleId) ? 1 : 0;
    return bMatch - aMatch;
  });

  return (
    <div className="max-w-[1220px] mx-auto px-4 py-6 md:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Problem Statements &amp; Student Builds · Linked with Careers
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mt-1 flex items-center gap-2.5">
            <Trophy className="w-7 h-7 text-amber-500 dark:text-amber-400" />
            <span>Hackathon Projects</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Filter hackathon problem statements by career role and submit completed builds directly to your Student ID Card.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openSubmitModal(null)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-lg shadow-blue-500/20 self-start md:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Submit Project</span>
        </button>
      </div>

      {/* Submission Confirmation Banner */}
      {submitBanner && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/40 flex flex-wrap items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <span>{submitBanner}</span>
          </div>
          {onOpenIdCard && (
            <button
              type="button"
              onClick={onOpenIdCard}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>View on ID Card</span>
            </button>
          )}
        </div>
      )}

      {/* Career Goal Sync Banner */}
      {targetRole ? (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-blue-500/10 to-cyan-500/10 dark:from-amber-500/15 dark:via-blue-600/15 dark:to-cyan-500/15 border border-amber-400/50 dark:border-cyan-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-cyan-500 text-white flex items-center justify-center shadow-sm flex-shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase text-amber-700 dark:text-amber-300">
                Career Goal Active
              </span>
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Highlighting hackathons aligned with{' '}
                <span className="text-blue-600 dark:text-cyan-300 font-bold">{targetRole.title}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedRoleFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedRoleFilter('all')}
                className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Show All Roles
              </button>
            )}
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('#/careers') : (window.location.hash = '#/careers'))}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
            >
              Change Role
            </button>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-2xl bg-white/85 dark:bg-[#071430]/80 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Select a Target Role in <strong className="text-slate-900 dark:text-white">Careers</strong> to automatically filter &amp; badge recommended hackathons.
          </p>
          <button
            type="button"
            onClick={() => (onNavigate ? onNavigate('#/careers') : (window.location.hash = '#/careers'))}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
          >
            Choose Career Goal →
          </button>
        </div>
      )}

      {/* Filter Bar: Career Roles + Item Type */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Role Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedRoleFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              selectedRoleFilter === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-blue-500 shadow-sm'
                : 'bg-white/85 dark:bg-[#071430]/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-cyan-500/40'
            }`}
          >
            All Roles
          </button>

          {careerRolesData.map((role) => {
            const isActive = selectedRoleFilter === role.id;
            const isTarget = targetRoleId === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRoleFilter(role.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-blue-500 shadow-sm'
                    : 'bg-white/85 dark:bg-[#071430]/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-cyan-500/40'
                }`}
              >
                {isTarget && <Target className="w-3 h-3 text-amber-400" />}
                <span>{role.title}</span>
              </button>
            );
          })}
        </div>

        {/* Type Filter */}
        <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-[#071430]/90 border border-slate-300/70 dark:border-slate-800 self-start">
          {['All', 'Problem Statement', 'Student Build'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTypeFilter(t)}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                selectedTypeFilter === t
                  ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t === 'All' ? 'All' : t === 'Problem Statement' ? 'Problems' : 'Builds'}
            </button>
          ))}
        </div>
      </div>

      {/* Hackathon Problem Statements & Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sortedItems.map((project) => {
          const isRecommended = targetRoleId && project.roleIds.includes(targetRoleId);

          return (
            <div
              key={project.id}
              className={`rounded-2xl p-5 shadow-xl backdrop-blur-xl transition-all flex flex-col justify-between border-2 ${
                isRecommended
                  ? 'bg-white dark:bg-gradient-to-br dark:from-[#0f2b5e]/95 dark:to-[#051430]/95 border-amber-400 dark:border-cyan-400 ring-2 ring-amber-400/20 dark:ring-cyan-400/20'
                  : 'bg-white/90 dark:bg-gradient-to-br dark:from-[#0c234e]/85 dark:to-[#040f25]/85 border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] hover:border-blue-400 dark:hover:border-cyan-400/50'
              }`}
            >
              <div>
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {isRecommended && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm">
                        <Sparkles className="w-3 h-3" />
                        Recommended for your Career Goal
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-500/20 dark:text-cyan-300 border border-blue-200 dark:border-cyan-500/30">
                      {project.type}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {project.difficulty} · {project.duration}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {project.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  {project.summary}
                </p>

                {/* Career Role Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.roleIds.map((rId) => {
                    const roleObj = getRoleById(rId);
                    if (!roleObj) return null;
                    const highlighted = targetRoleId === rId;
                    return (
                      <span
                        key={rId}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          highlighted
                            ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-cyan-500/20 dark:text-cyan-200 dark:border-cyan-400/50'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30'
                        }`}
                      >
                        {roleObj.title}
                      </span>
                    );
                  })}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-[#030817]/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700/50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {project.year}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> Team of {project.teamSize}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {project.playgroundLink && (
                    <button
                      type="button"
                      onClick={onOpenPlayground}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold cursor-pointer"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Prototype</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openSubmitModal(project)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Submit Build</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm cursor-pointer"
                  >
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Student's Submitted Completed Builds (Synced with ID Card & Profile) */}
      {submittedProjects.length > 0 && (
        <div className="bg-white/90 dark:bg-[#071430]/85 border border-emerald-300/60 dark:border-emerald-500/30 rounded-2xl p-5 shadow-xl backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              <span>Your Submitted Builds ({submittedProjects.length})</span>
            </h2>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              Saved to Student Profile &amp; ID Card
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {submittedProjects.map((sub) => (
              <div
                key={sub.id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#030817]/80 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {sub.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeSubmittedProject(sub.id)}
                      title="Remove build"
                      className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {sub.summary || 'Completed hackathon project build.'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {sub.roleIds?.map((rId) => {
                      const r = getRoleById(rId);
                      return r ? (
                        <span
                          key={rId}
                          className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-cyan-500/20 dark:text-cyan-300"
                        >
                          {r.title}
                        </span>
                      ) : null;
                    })}
                    {sub.techStack?.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Submitted {sub.submittedAt}</span>
                  {sub.repoUrl && (
                    <a
                      href={sub.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 dark:text-cyan-400 font-semibold hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Repo / Demo</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Case Study / Problem Statement Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#071430] border border-slate-200 dark:border-cyan-500/40 rounded-2xl p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-mono font-bold uppercase text-blue-600 dark:text-cyan-400">
              {activeProject.type} · {activeProject.difficulty} · {activeProject.duration}
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 mb-2">
              {activeProject.title}
            </h3>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#030817]/70 border border-slate-200 dark:border-slate-800 mb-4">
              <span className="block text-[10px] font-mono font-bold uppercase text-blue-600 dark:text-cyan-400 mb-1">
                Problem Statement
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeProject.problemStatement}
              </p>
            </div>

            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Key Deliverables &amp; Highlights
            </h4>
            <ul className="space-y-2 mb-5">
              {activeProject.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>GitHub Reference</span>
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const item = activeProject;
                    setActiveProject(null);
                    openSubmitModal(item);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold cursor-pointer"
                >
                  Submit Completed Build
                </button>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submit Project Modal (Saves to Student Profile & ID Card) */}
      {isSubmitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#071430] border border-slate-200 dark:border-cyan-500/40 rounded-2xl p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsSubmitOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md">
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Submit Completed Project
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Saved directly to your Student Profile &amp; Digital ID Card
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmitBuild} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g., Campus RAG Syllabus Copilot"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Aligned Career Role
                  </label>
                  <select
                    value={formRoleId}
                    onChange={(e) => setFormRoleId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                  >
                    {careerRolesData.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Tech Stack (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formTechStack}
                    onChange={(e) => setFormTechStack(e.target.value)}
                    placeholder="Python, React, Docker"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  GitHub Repository or Live Demo URL
                </label>
                <input
                  type="url"
                  value={formRepoUrl}
                  onChange={(e) => setFormRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/project"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Build Summary &amp; Impact
                </label>
                <textarea
                  rows={3}
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Briefly describe what you built, key metrics, or hackathon outcome..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Save to Profile &amp; ID Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
