import React, { useState, useEffect } from 'react';
import { getSubjectConfig } from '../data/subjectsConfig';
import {
  getSubjectModules,
  saveModuleEdit,
  resetBaseModule,
  addCustomModule,
  deleteCustomModule
} from '../utils/syllabusStorage';
import {
  ArrowLeft,
  Edit3,
  Check,
  RotateCcw,
  Database,
  Cloud,
  Plus,
  Trash2,
  X,
  FilePlus2
} from 'lucide-react';

export const ModulesPage = ({
  subjectId = 'data-science',
  moduleId = 1,
  onNavigate,
  onSwitchSubject
}) => {
  const subjectConfig = getSubjectConfig(subjectId);
  const [modulesList, setModulesList] = useState(() => getSubjectModules(subjectConfig.id));

  // Refresh modules whenever subject changes or syllabus updates
  useEffect(() => {
    const sync = () => setModulesList(getSubjectModules(subjectConfig.id));
    sync();
    window.addEventListener('syllabus-updated', sync);
    return () => window.removeEventListener('syllabus-updated', sync);
  }, [subjectConfig.id]);

  const parsedModId = parseInt(moduleId, 10) || 1;
  const currentModule =
    modulesList.find((m) => m.id === parsedModId) || modulesList[0];

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(currentModule?.title || '');
  const [editedHtml, setEditedHtml] = useState(currentModule?.html || '');

  // Add Module / Add Syllabus Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newModTitle, setNewModTitle] = useState('');
  const [newModContent, setNewModContent] = useState('');

  // Append Syllabus Section Modal (quick-add topics to current module)
  const [isAddSyllabusOpen, setIsAddSyllabusOpen] = useState(false);
  const [sectionHeading, setSectionHeading] = useState('');
  const [sectionBody, setSectionBody] = useState('');

  useEffect(() => {
    if (!currentModule) return;
    setEditedTitle(currentModule.title);
    setEditedHtml(currentModule.html);
    setIsEditing(false);
  }, [currentModule?.id, currentModule?.title, currentModule?.html, subjectConfig.id]);

  if (!currentModule) return null;

  const dsCount = getSubjectModules('data-science').length;
  const ccCount = getSubjectModules('cloud-computing').length;

  const handleSave = () => {
    saveModuleEdit(subjectConfig.id, currentModule.id, {
      title: editedTitle || currentModule.title,
      html: editedHtml
    });
    setModulesList(getSubjectModules(subjectConfig.id));
    setIsEditing(false);
  };

  const handleReset = () => {
    if (window.confirm('Reset this module back to original syllabus notes?')) {
      resetBaseModule(subjectConfig.id, currentModule.id);
      setModulesList(getSubjectModules(subjectConfig.id));
      setIsEditing(false);
    }
  };

  const handleDeleteCustom = () => {
    if (window.confirm(`Delete custom module "${currentModule.title}"?`)) {
      deleteCustomModule(subjectConfig.id, currentModule.id);
      const remaining = getSubjectModules(subjectConfig.id);
      setModulesList(remaining);
      const fallback = remaining[0]?.id || 1;
      onNavigate?.(`${subjectConfig.routes.modulesBase}/${fallback}`);
    }
  };

  const handleCreateModule = (e) => {
    e.preventDefault();
    if (!newModTitle.trim()) return;
    const created = addCustomModule(subjectConfig.id, {
      title: newModTitle,
      content:
        newModContent.trim() ||
        `<h3>${newModTitle.trim()}</h3><p>Add your lecture notes and key concepts here.</p>`
    });
    setModulesList(getSubjectModules(subjectConfig.id));
    setNewModTitle('');
    setNewModContent('');
    setIsAddModalOpen(false);
    onNavigate?.(`${subjectConfig.routes.modulesBase}/${created.id}`);
  };

  const handleAppendSyllabus = (e) => {
    e.preventDefault();
    if (!sectionHeading.trim() && !sectionBody.trim()) return;

    const lines = sectionBody
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    let bodyHtml = '';
    if (lines.length > 0 && lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
      bodyHtml = `<ul>${lines.map((l) => `<li>${l.slice(2)}</li>`).join('')}</ul>`;
    } else if (lines.length > 0) {
      bodyHtml = lines.map((l) => `<p>${l}</p>`).join('');
    }

    const headingHtml = sectionHeading.trim() ? `<h3>${sectionHeading.trim()}</h3>` : '';
    const updatedHtml = `${currentModule.html}\n${headingHtml}${bodyHtml}`;

    saveModuleEdit(subjectConfig.id, currentModule.id, {
      title: currentModule.title,
      html: updatedHtml
    });
    setModulesList(getSubjectModules(subjectConfig.id));
    setSectionHeading('');
    setSectionBody('');
    setIsAddSyllabusOpen(false);
  };

  const insertSnippet = (snippet) => {
    setEditedHtml((prev) => `${prev}\n${snippet}`);
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-4 pb-12">
      {/* Subject Toggle Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-3 rounded-2xl bg-white/90 dark:bg-[#071430]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] shadow-sm backdrop-blur-xl">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          Syllabus Modules Subject:
        </span>
        <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-100 dark:bg-[#030817] border border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() =>
              onSwitchSubject
                ? onSwitchSubject('data-science')
                : onNavigate?.('#/modules')
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              subjectConfig.id === 'data-science'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Data Science ({dsCount} Modules)</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onSwitchSubject
                ? onSwitchSubject('cloud-computing')
                : onNavigate?.('#/cloud-modules')
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              subjectConfig.id === 'cloud-computing'
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Cloud Computing ({ccCount} Modules)</span>
          </button>
        </div>
      </div>

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onNavigate
                ? onNavigate(subjectConfig.routes.subject)
                : (window.location.hash = subjectConfig.routes.subject)
            }
            className="p-2 rounded-xl bg-white/90 hover:bg-slate-100 text-slate-700 hover:text-slate-900 dark:bg-slate-800/80 dark:hover:bg-slate-700 dark:text-slate-300 dark:hover:text-white border border-slate-200 dark:border-slate-700 transition-colors shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400">
                MODULE {currentModule.id}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {subjectConfig.name.toUpperCase()} ({subjectConfig.courseCode})
              </span>
              {currentModule.isCustom && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                  Custom
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {currentModule.title}
            </h1>
          </div>
        </div>

        {/* Action Buttons: Add Syllabus, Edit Syllabus, Add Module */}
        <div className="flex flex-wrap items-center gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg text-xs font-bold shadow-md cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" /> Save Syllabus
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditedTitle(currentModule.title);
                  setEditedHtml(currentModule.html);
                  setIsEditing(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              {!currentModule.isCustom && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 dark:bg-amber-500/15 dark:hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-semibold border border-amber-200 dark:border-amber-500/30 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Default
                </button>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsAddSyllabusOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 dark:text-emerald-300 dark:border-emerald-500/30 rounded-lg text-xs font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5" /> Add Syllabus
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditedTitle(currentModule.title);
                  setEditedHtml(currentModule.html);
                  setIsEditing(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 hover:text-blue-600 border border-slate-300 dark:bg-[#071430] dark:hover:bg-[#0c234e] dark:text-slate-200 dark:hover:text-cyan-300 dark:border-cyan-500/30 rounded-lg text-xs font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Syllabus
              </button>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-lg text-xs font-bold shadow-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Module
              </button>
              {currentModule.isCustom && (
                <button
                  type="button"
                  onClick={handleDeleteCustom}
                  title="Delete custom module"
                  className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 dark:bg-rose-500/15 dark:hover:bg-rose-500/25 dark:text-rose-300 dark:border-rose-500/30 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Module Switcher Tabs + Quick Add Module Pill */}
      <div className="flex items-center gap-2 overflow-x-auto py-3 my-2 scrollbar-none">
        {modulesList.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() =>
              onNavigate
                ? onNavigate(`${subjectConfig.routes.modulesBase}/${m.id}`)
                : (window.location.hash = `${subjectConfig.routes.modulesBase}/${m.id}`)
            }
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer ${
              m.id === currentModule.id
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-blue-500 shadow-md'
                : 'bg-white/85 text-slate-700 hover:text-slate-900 border-slate-200 hover:border-slate-300 dark:bg-[#071430]/70 dark:text-slate-300 dark:hover:text-white dark:border-slate-800 dark:hover:border-slate-700 shadow-sm'
            }`}
          >
            Module {m.id}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-blue-50 hover:bg-blue-100 text-blue-700 border border-dashed border-blue-400 dark:bg-cyan-500/10 dark:hover:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/40 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> New Module
        </button>
      </div>

      {/* Content Viewer / Editor */}
      <div className="bg-white/95 dark:bg-[#071430]/85 border border-slate-200/90 dark:border-[rgba(125,190,255,0.22)] rounded-2xl p-6 md:p-8 shadow-xl backdrop-blur-xl">
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Module Title
              </label>
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-cyan-500/40 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Syllabus Content (HTML or Plain Text)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => insertSnippet('<h3>New Section Heading</h3>')}
                    className="px-2 py-1 rounded-md text-[11px] font-mono bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-cyan-300 cursor-pointer"
                  >
                    + Heading
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet('<p>Add detailed explanation here...</p>')}
                    className="px-2 py-1 rounded-md text-[11px] font-mono bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-cyan-300 cursor-pointer"
                  >
                    + Paragraph
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      insertSnippet('<ul>\n  <li>Key topic 1</li>\n  <li>Key topic 2</li>\n</ul>')
                    }
                    className="px-2 py-1 rounded-md text-[11px] font-mono bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-cyan-300 cursor-pointer"
                  >
                    + Bullet List
                  </button>
                </div>
              </div>

              <textarea
                value={editedHtml}
                onChange={(e) => setEditedHtml(e.target.value)}
                className="w-full min-h-[480px] p-4 bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-cyan-500/40 rounded-xl text-slate-900 dark:text-slate-100 font-mono text-xs leading-relaxed focus:outline-none"
              />
            </div>
          </div>
        ) : (
          <div
            className="max-w-none text-slate-800 dark:text-slate-200 text-sm leading-relaxed
              [&_h3]:text-blue-700 dark:[&_h3]:text-cyan-300 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:border-b [&_h3]:border-slate-200 dark:[&_h3]:border-slate-800 [&_h3]:pb-1.5
              [&_p]:my-3 [&_p]:text-slate-700 dark:[&_p]:text-slate-300
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ul]:text-slate-700 dark:[&_ul]:text-slate-300
              [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_ol]:text-slate-700 dark:[&_ol]:text-slate-300
              [&_table]:w-full [&_table]:border-collapse [&_table]:my-4
              [&_th]:bg-slate-100 dark:[&_th]:bg-slate-800/80 [&_th]:p-2.5 [&_th]:text-left [&_th]:text-blue-700 dark:[&_th]:text-cyan-300 [&_th]:text-xs [&_th]:border [&_th]:border-slate-300 dark:[&_th]:border-slate-700
              [&_td]:p-2.5 [&_td]:border [&_td]:border-slate-200 dark:[&_td]:border-slate-800 [&_td]:text-xs"
            dangerouslySetInnerHTML={{ __html: currentModule.html }}
          />
        )}
      </div>

      {/* Add New Module Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#071430] border border-slate-200 dark:border-cyan-500/40 rounded-2xl p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Add New Module — {subjectConfig.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Create Module {modulesList.length + 1} with syllabus notes. Saved automatically in your browser.
            </p>

            <form onSubmit={handleCreateModule} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Module Title *
                </label>
                <input
                  type="text"
                  required
                  value={newModTitle}
                  onChange={(e) => setNewModTitle(e.target.value)}
                  placeholder={
                    subjectConfig.id === 'cloud-computing'
                      ? 'e.g., Terraform Infrastructure as Code & GitOps'
                      : 'e.g., Deep Learning & Neural Networks'
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Syllabus Notes (Plain text, &ldquo;- &rdquo; bullets, or HTML)
                </label>
                <textarea
                  rows={6}
                  value={newModContent}
                  onChange={(e) => setNewModContent(e.target.value)}
                  placeholder={`# 1. Overview\nEnter syllabus summary here.\n\n- Key Topic 1\n- Key Topic 2`}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Create Module
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Syllabus Section Modal (Append to Current Module) */}
      {isAddSyllabusOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#071430] border border-slate-200 dark:border-cyan-500/40 rounded-2xl p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsAddSyllabusOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Add Syllabus Topic to Module {currentModule.id}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Append a new heading and syllabus points directly to this module.
            </p>

            <form onSubmit={handleAppendSyllabus} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Topic Heading *
                </label>
                <input
                  type="text"
                  required
                  value={sectionHeading}
                  onChange={(e) => setSectionHeading(e.target.value)}
                  placeholder="e.g., 6. Model Evaluation Metrics"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Syllabus Notes or Bullet Points (start lines with &ldquo;- &rdquo; for bullets) *
                </label>
                <textarea
                  rows={5}
                  required
                  value={sectionBody}
                  onChange={(e) => setSectionBody(e.target.value)}
                  placeholder={`- Precision, Recall & F1-Score\n- ROC-AUC Curve Interpretation\n- Confusion Matrix Analysis`}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#030817] border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddSyllabusOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-500 hover:from-emerald-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Append to Syllabus
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
