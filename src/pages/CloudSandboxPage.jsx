import React, { useState, useEffect, useMemo } from 'react';
import Editor from '@monaco-editor/react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import {
  ArrowLeft,
  Cloud,
  Play,
  RotateCcw,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Terminal,
  FileCode2,
  Sparkles,
  Server
} from 'lucide-react';
import {
  cloudLabsData,
  cloudSandboxPresets,
  getCloudLabById
} from '../data/cloudComputingData';
import { useTheme } from '../context/ThemeContext';
import { ThemeToggle } from '../components/ThemeToggle';

// Lightweight client-side YAML / Dockerfile / Shell Cloud Config Analyzer & Topology Extractor
function analyzeCloudConfig(code, language) {
  const lines = code.split('\n');
  const checks = [];
  const warnings = [];
  const nodes = [];

  if (language === 'dockerfile') {
    const fromMatches = [...code.matchAll(/^\s*FROM\s+([^\s]+)(?:\s+AS\s+([^\s]+))?/gim)];
    if (fromMatches.length === 0) {
      warnings.push('Missing FROM base image instruction.');
    } else {
      checks.push(`Detected ${fromMatches.length} build stage(s): ${fromMatches.map((m) => m[2] || m[1]).join(' → ')}`);
      fromMatches.forEach((m, idx) => {
        nodes.push({
          type: idx === fromMatches.length - 1 ? 'Runtime Image' : 'Build Stage',
          name: m[2] || `stage-${idx + 1}`,
          detail: m[1]
        });
      });
    }
    if (/^\s*USER\s+(?!root)/im.test(code)) {
      checks.push('Security check passed: non-root USER configured.');
    } else {
      warnings.push('Security recommendation: add a non-root USER instruction.');
    }
    if (/^\s*HEALTHCHECK\s+/im.test(code)) {
      checks.push('Reliability check passed: HEALTHCHECK probe defined.');
    } else {
      warnings.push('Consider adding a HEALTHCHECK instruction for container orchestrators.');
    }
    const exposeMatch = code.match(/^\s*EXPOSE\s+(\d+)/im);
    if (exposeMatch) {
      nodes.push({ type: 'Exposed Port', name: `TCP :${exposeMatch[1]}`, detail: 'Container listener' });
    }
  } else if (language === 'shell') {
    const awsCmds = [...code.matchAll(/\baws\s+([a-z0-9-]+)\s+([a-z0-9-]+)/gi)];
    const azCmds = [...code.matchAll(/\baz\s+([a-z0-9-]+)\s+([a-z0-9-]+)/gi)];
    if (awsCmds.length > 0) {
      checks.push(`Parsed ${awsCmds.length} AWS CLI command(s).`);
      awsCmds.forEach((m) =>
        nodes.push({ type: 'AWS CLI', name: `${m[1]} ${m[2]}`, detail: 'Cloud resource action' })
      );
    }
    if (azCmds.length > 0) {
      checks.push(`Parsed ${azCmds.length} Azure CLI command(s).`);
      azCmds.forEach((m) =>
        nodes.push({ type: 'Azure CLI', name: `${m[1]} ${m[2]}`, detail: 'Cloud resource action' })
      );
    }
    if (/set\s+-e/i.test(code)) {
      checks.push('Strict bash error handling enabled (set -e).');
    }
    if (awsCmds.length === 0 && azCmds.length === 0) {
      warnings.push('No aws or az CLI commands detected in script.');
    }
  } else {
    // YAML / K8s / Docker Compose / AWS SAM
    const tabLines = lines
      .map((line, i) => (/\t/.test(line) ? i + 1 : null))
      .filter(Boolean);
    if (tabLines.length > 0) {
      warnings.push(`YAML syntax warning: tab characters found on line(s) ${tabLines.join(', ')} (use spaces).`);
    } else {
      checks.push('YAML indentation check passed (space-indented, no tabs).');
    }

    // Kubernetes documents
    const docs = code.split(/^---\s*$/m).filter((d) => d.trim().length > 0);
    let k8sCount = 0;
    docs.forEach((doc) => {
      const kindMatch = doc.match(/^\s*kind:\s*([^\s#]+)/m);
      const nameMatch = doc.match(/^\s*name:\s*([^\s#]+)/m);
      const apiMatch = doc.match(/^\s*apiVersion:\s*([^\s#]+)/m);
      if (kindMatch) {
        k8sCount++;
        nodes.push({
          type: kindMatch[1],
          name: nameMatch ? nameMatch[1] : 'unnamed',
          detail: apiMatch ? apiMatch[1] : 'Kubernetes Resource'
        });
      }
    });
    if (k8sCount > 0) {
      checks.push(`Validated ${k8sCount} Kubernetes manifest resource(s).`);
      if (/readinessProbe:/m.test(code) && /livenessProbe:/m.test(code)) {
        checks.push('Self-healing probes configured (readinessProbe + livenessProbe).');
      }
      if (/limits:/m.test(code) && /requests:/m.test(code)) {
        checks.push('Resource requests & limits configured for scheduler safety.');
      }
    }

    // Docker Compose services
    if (/^services:\s*$/m.test(code)) {
      const serviceBlock = code.split(/^services:\s*$/m)[1]?.split(/^(?:networks|volumes):/m)[0] || '';
      const svcMatches = [...serviceBlock.matchAll(/^  ([a-zA-Z0-9_-]+):\s*$/gm)];
      svcMatches.forEach((m) => {
        nodes.push({ type: 'Compose Service', name: m[1], detail: 'Docker Container' });
      });
      checks.push(`Validated Docker Compose stack with ${svcMatches.length} service(s).`);
    }

    // AWS SAM / CloudFormation
    if (/AWSTemplateFormatVersion/i.test(code)) {
      const resMatches = [...code.matchAll(/^  ([A-Za-z0-9]+):\s*\n\s+Type:\s*([^\s]+)/gm)];
      resMatches.forEach((m) => {
        nodes.push({ type: m[2], name: m[1], detail: 'AWS CloudFormation / SAM' });
      });
      checks.push(`Validated AWS SAM/CloudFormation template (${resMatches.length} resource(s)).`);
    }
  }

  return {
    valid: warnings.length === 0,
    checks,
    warnings,
    nodes,
    lineCount: lines.length
  };
}

export const CloudSandboxPage = ({ labId = null, onNavigate }) => {
  const { isDark } = useTheme();
  const isSandboxMode = !labId || labId === 'sandbox';
  const activeLab = isSandboxMode ? null : getCloudLabById(labId);

  const [selectedPresetId, setSelectedPresetId] = useState(cloudSandboxPresets[0].id);
  const activePreset =
    cloudSandboxPresets.find((p) => p.id === selectedPresetId) || cloudSandboxPresets[0];

  const storageKey = isSandboxMode
    ? `cloud_sandbox_${activePreset.id}`
    : `cloud_lab_code_${activeLab.id}`;

  const starterCode = isSandboxMode ? activePreset.code : activeLab.initialCode;
  const language = isSandboxMode ? activePreset.language : activeLab.language;
  const fileName = isSandboxMode ? activePreset.fileName : activeLab.fileName;

  const [code, setCode] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved !== null ? saved : starterCode;
    } catch {
      return starterCode;
    }
  });

  const [activeConsoleTab, setActiveConsoleTab] = useState('topology'); // 'topology' | 'validation' | 'expected'
  const [copied, setCopied] = useState(false);
  const [lastValidatedAt, setLastValidatedAt] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setCode(saved !== null ? saved : starterCode);
    } catch {
      setCode(starterCode);
    }
    setLastValidatedAt(new Date().toLocaleTimeString());
  }, [storageKey, starterCode]);

  const analysis = useMemo(() => analyzeCloudConfig(code, language), [code, language]);

  const handleCodeChange = (val) => {
    const next = val ?? '';
    setCode(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {}
  };

  const handleReset = () => {
    if (window.confirm('Reset configuration back to original template?')) {
      setCode(starterCode);
      try {
        localStorage.removeItem(storageKey);
      } catch {}
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const handleValidateClick = () => {
    setLastValidatedAt(new Date().toLocaleTimeString());
    setActiveConsoleTab('validation');
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 dark:bg-[#0b1120] text-slate-900 dark:text-slate-100 select-none transition-colors">
      {/* Top 48px IDE Header */}
      <header className="h-12 flex-shrink-0 bg-white dark:bg-[#070d1c] border-b border-slate-200 dark:border-slate-800 px-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('#/subjects/cloud-computing')}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            title="Back to Cloud Computing"
          >
            <ArrowLeft className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <Cloud className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
            <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 flex-shrink-0">
              {isSandboxMode ? 'SANDBOX' : `LAB ${activeLab.expNumber}`}
            </span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {isSandboxMode ? 'Cloud YAML & Architecture Sandbox' : activeLab.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <ThemeToggle className="hidden sm:inline-flex" />
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border ${
              analysis.valid
                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
            }`}
          >
            {analysis.valid ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5" />
            )}
            <span>{analysis.valid ? 'Config Valid' : `${analysis.warnings.length} Warning(s)`}</span>
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleValidateClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Validate &amp; Simulate</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 min-h-0 flex">
        <PanelGroup direction="horizontal">
          {/* LEFT SIDEBAR: Lab Guide or Sandbox Presets */}
          <Panel defaultSize={30} minSize={20} maxSize={45} id="cloud-sidebar">
            <aside className="h-full overflow-y-auto bg-[#090f1f] border-r border-slate-800 p-4 space-y-4 select-text">
              {/* Quick Switcher between Sandbox & 6 Labs */}
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Cloud Computing Labs &amp; Sandbox
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cloudLabsData.map((lab) => (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => onNavigate(`#/cloud-lab/${lab.id}`)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                        !isSandboxMode && activeLab.id === lab.id
                          ? 'bg-indigo-600 text-white border-indigo-400'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-cyan-500/40'
                      }`}
                    >
                      Lab {lab.expNumber}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onNavigate('#/cloud-sandbox')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                      isSandboxMode
                        ? 'bg-cyan-600 text-white border-cyan-400'
                        : 'bg-slate-900 text-cyan-300 border-slate-800 hover:border-cyan-500/40'
                    }`}
                  >
                    Sandbox
                  </button>
                </div>
              </div>

              {isSandboxMode ? (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-indigo-500/30">
                    <h2 className="text-sm font-bold text-white flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span>YAML &amp; Architecture Sandbox</span>
                    </h2>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Pick a cloud architecture blueprint below or write your own Kubernetes manifest, Docker Compose stack, Dockerfile, or AWS SAM template. Live validation and topology extraction update as you type.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Architecture Templates
                    </span>
                    {cloudSandboxPresets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSelectedPresetId(preset.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                          selectedPresetId === preset.id
                            ? 'bg-indigo-600/20 border-cyan-400/60 text-white'
                            : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-xs font-bold">{preset.label}</div>
                        <div className="text-[10px] font-mono text-cyan-400 mt-0.5">
                          {preset.fileName} ({preset.language})
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-cyan-400">
                      Module {activeLab.moduleId} · Lab {activeLab.expNumber}
                    </span>
                    <h2 className="text-base font-bold text-white mt-0.5">{activeLab.title}</h2>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 mb-1.5">
                      Aim
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{activeLab.aim}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 mb-2">
                      Core Concepts
                    </h3>
                    <ul className="space-y-1.5">
                      {activeLab.coreConcepts.map((c, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-2 [&_h3]:text-cyan-400 [&_h3]:font-bold [&_h3]:text-[11px] [&_h3]:uppercase [&_ol]:list-decimal [&_ol]:pl-4 [&_ol]:space-y-1 [&_code]:text-cyan-300 [&_code]:font-mono"
                    dangerouslySetInnerHTML={{ __html: activeLab.html }}
                  />
                </div>
              )}
            </aside>
          </Panel>

          <PanelResizeHandle className="w-1.5 bg-[#050914] hover:bg-cyan-500/70 transition-colors cursor-col-resize" />

          {/* RIGHT: Editor + Architecture/Validator Console */}
          <Panel defaultSize={70} minSize={35} id="cloud-editor-console">
            <PanelGroup direction="vertical">
              {/* TOP: Monaco Editor */}
              <Panel defaultSize={58} minSize={25} id="cloud-editor">
                <div className="h-full flex flex-col bg-[#0f172a]">
                  <div className="h-8 bg-[#0b1120] border-b border-slate-800 px-3 flex items-center justify-between text-[11px] font-mono">
                    <span className="flex items-center gap-1.5 text-cyan-300">
                      <FileCode2 className="w-3.5 h-3.5" />
                      {fileName}
                    </span>
                    <span className="text-slate-500">
                      {language.toUpperCase()} · {analysis.lineCount} lines
                    </span>
                  </div>
                  <div className="flex-1 min-h-0">
                    <Editor
                      height="100%"
                      language={language}
                      theme={isDark ? 'vs-dark' : 'light'}
                      value={code}
                      onChange={handleCodeChange}
                      options={{
                        fontSize: 13,
                        fontFamily: "'Fira Code', monospace",
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 2,
                        wordWrap: 'on'
                      }}
                    />
                  </div>
                </div>
              </Panel>

              <PanelResizeHandle className="h-1.5 bg-[#050914] hover:bg-cyan-500/70 transition-colors cursor-row-resize" />

              {/* BOTTOM: Architecture Topology & Validation Console */}
              <Panel defaultSize={42} minSize={20} maxSize={75} id="cloud-console">
                <div className="h-full flex flex-col bg-[#070d1c]">
                  <div className="h-9 border-b border-slate-800 px-3 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setActiveConsoleTab('topology')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                          activeConsoleTab === 'topology'
                            ? 'bg-indigo-600/30 text-cyan-300 border border-cyan-500/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Architecture Topology ({analysis.nodes.length})</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveConsoleTab('validation')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                          activeConsoleTab === 'validation'
                            ? 'bg-indigo-600/30 text-cyan-300 border border-cyan-500/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Validator &amp; Audit</span>
                      </button>

                      {!isSandboxMode && (
                        <button
                          type="button"
                          onClick={() => setActiveConsoleTab('expected')}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                            activeConsoleTab === 'expected'
                              ? 'bg-indigo-600/30 text-cyan-300 border border-cyan-500/40'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Terminal className="w-3.5 h-3.5" />
                          <span>Expected CLI Output</span>
                        </button>
                      )}
                    </div>

                    {lastValidatedAt && (
                      <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
                        Checked at {lastValidatedAt}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 select-text">
                    {activeConsoleTab === 'topology' && (
                      <div>
                        {analysis.nodes.length === 0 ? (
                          <p className="text-xs text-slate-400 font-mono">
                            Add Kubernetes resources, Docker Compose services, Dockerfile stages, or AWS/Azure CLI commands to visualize the architecture graph.
                          </p>
                        ) : (
                          <div className="flex flex-wrap items-center gap-3">
                            {analysis.nodes.map((node, idx) => (
                              <React.Fragment key={idx}>
                                <div className="min-w-[170px] p-3 rounded-xl bg-slate-900/90 border border-cyan-500/30 shadow-md">
                                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-cyan-400 mb-1">
                                    <Server className="w-3 h-3" />
                                    <span>{node.type}</span>
                                  </div>
                                  <div className="text-xs font-bold text-white">{node.name}</div>
                                  <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                                    {node.detail}
                                  </div>
                                </div>
                                {idx < analysis.nodes.length - 1 && (
                                  <span className="text-cyan-500 font-mono text-sm">→</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {activeConsoleTab === 'validation' && (
                      <div className="space-y-2 font-mono text-xs">
                        {analysis.checks.map((chk, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300"
                          >
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>{chk}</span>
                          </div>
                        ))}
                        {analysis.warnings.map((warn, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300"
                          >
                            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>{warn}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeConsoleTab === 'expected' && !isSandboxMode && (
                      <pre className="p-3.5 rounded-xl bg-[#030817] border border-slate-800 text-xs font-mono text-emerald-300 whitespace-pre-wrap leading-relaxed">
                        {activeLab.expectedOutput}
                      </pre>
                    )}
                  </div>
                </div>
              </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
};
