import React, { useState, useEffect, useCallback } from 'react';
import { TopNavBar } from './components/TopNavBar';
import { DataStreamBackground } from './components/DataStreamBackground';
import { HomePage } from './pages/HomePage';
import { SubjectsPage } from './pages/SubjectsPage';
import { HackathonsPage } from './pages/HackathonsPage';
import { SkillLearnPage } from './pages/SkillLearnPage';
import { CareersPage } from './pages/CareersPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { CloudSandboxPage } from './pages/CloudSandboxPage';
import { ModulesPage } from './pages/ModulesPage';
import { ExperimentsListPage } from './pages/ExperimentsListPage';
import { IdCardModal } from './components/IdCardModal';
import { AboutModal } from './components/AboutModal';
import { getExperimentById } from './data/experimentsData';
import { getLastOpenedSubject, setLastOpenedSubject } from './utils/syllabusStorage';

export const App = () => {
  const [currentRoute, setCurrentRoute] = useState(() => {
    return window.location.hash || '#/';
  });

  const [activeSubject, setActiveSubject] = useState(() => {
    const hash = window.location.hash || '';
    if (
      hash.startsWith('#/subjects/cloud-computing') ||
      hash.startsWith('#/cloud-')
    ) {
      setLastOpenedSubject('cloud-computing');
      return 'cloud-computing';
    }
    if (
      hash.startsWith('#/subjects/data-science') ||
      hash.startsWith('#/modules') ||
      hash.startsWith('#/module/') ||
      hash.startsWith('#/exps') ||
      hash.startsWith('#/exp/')
    ) {
      setLastOpenedSubject('data-science');
      return 'data-science';
    }
    return getLastOpenedSubject();
  });

  const [isIdCardOpen, setIsIdCardOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);

  const updateActiveSubject = useCallback((subjectId) => {
    setActiveSubject(subjectId);
    setLastOpenedSubject(subjectId);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      setCurrentRoute(hash);

      if (
        hash.startsWith('#/subjects/cloud-computing') ||
        hash.startsWith('#/cloud-')
      ) {
        updateActiveSubject('cloud-computing');
      } else if (
        hash.startsWith('#/subjects/data-science') ||
        hash.startsWith('#/modules') ||
        hash.startsWith('#/module/') ||
        hash.startsWith('#/exps') ||
        hash.startsWith('#/exp/')
      ) {
        updateActiveSubject('data-science');
      }

      if (hash === '#/id') {
        setIsIdCardOpen(true);
      } else if (hash === '#/about') {
        setIsAboutOpen(true);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [updateActiveSubject]);

  const goTo = useCallback((hash) => {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setCurrentRoute(hash);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const navigateToExperiment = useCallback(
    (modId, expId) => {
      goTo(`#/exp/${modId}/${expId}`);
    },
    [goTo]
  );

  const handleOpenLab = useCallback(
    (subjectId, lab) => {
      if (subjectId === 'cloud-computing') {
        goTo(`#/cloud-lab/${lab.id}`);
      } else {
        goTo(`#/exp/${lab.moduleId}/${lab.id}`);
      }
    },
    [goTo]
  );

  const handleOpenSandbox = useCallback(
    (subjectId) => {
      if (subjectId === 'cloud-computing') {
        goTo('#/cloud-sandbox');
      } else {
        goTo('#/tools');
      }
    },
    [goTo]
  );

  const handleSelectSubject = useCallback(
    (subjectId) => {
      updateActiveSubject(subjectId);
      goTo(`#/subjects/${subjectId}`);
    },
    [goTo, updateActiveSubject]
  );

  // Parse Hash Route
  const cleanHash = currentRoute.replace(/^#\/?/, '');
  const parts = cleanHash.split('/');
  const route = parts[0] || '';

  // 1. Full-screen Data Science Pyodide Wasm IDE Routes: #/exp/... and #/tools
  if (route === 'exp') {
    let targetExp;

    if (parts.length >= 3) {
      const p1 = parts[1];
      const p2 = parts[2];
      if (/^\d+$/.test(p1)) {
        targetExp = getExperimentById(p1, p2);
      } else {
        targetExp = getExperimentById(p2);
      }
    } else if (parts.length === 2) {
      targetExp = getExperimentById(parts[1]);
    } else {
      targetExp = getExperimentById('4a');
    }

    return (
      <WorkspacePage
        key={targetExp.id}
        expId={targetExp.id}
        moduleId={targetExp.moduleId}
        onNavigate={navigateToExperiment}
      />
    );
  }

  if (route === 'tools') {
    const toolsExp = getExperimentById('tools');
    return (
      <WorkspacePage
        key="tools"
        expId={toolsExp.id}
        moduleId={toolsExp.moduleId}
        onNavigate={navigateToExperiment}
      />
    );
  }

  // 2. Full-screen Cloud Computing Lab & YAML/Architecture Sandbox IDE Routes
  if (route === 'cloud-lab') {
    const targetLabId = parts[1] || 'cc1';
    return (
      <CloudSandboxPage
        key={targetLabId}
        labId={targetLabId}
        onNavigate={goTo}
      />
    );
  }

  if (route === 'cloud-sandbox') {
    return (
      <CloudSandboxPage
        key="cloud-sandbox"
        labId="sandbox"
        onNavigate={goTo}
      />
    );
  }

  // Determine active top-level tab for the navigation shell
  let activeTab = 'home';
  if (route === 'subjects') {
    activeTab = 'subjects';
  } else if (
    route === 'modules' ||
    route === 'module' ||
    route === 'cloud-modules' ||
    route === 'cloud-module'
  ) {
    activeTab = 'modules';
  } else if (route === 'exps' || route === 'cloud-labs') {
    activeTab = 'experiments';
  } else if (route === 'hackathons') {
    activeTab = 'hackathons';
  } else if (route === 'skilllearn') {
    activeTab = 'skilllearn';
  } else if (route === 'careers') {
    activeTab = 'careers';
  }

  // Resolve current subject from route if explicitly specified
  const resolvedSubject =
    (route === 'subjects' && parts[1] === 'cloud-computing') ||
    route === 'cloud-modules' ||
    route === 'cloud-module' ||
    route === 'cloud-labs'
      ? 'cloud-computing'
      : (route === 'subjects' && parts[1] === 'data-science') ||
        route === 'modules' ||
        route === 'module' ||
        route === 'exps'
      ? 'data-science'
      : activeSubject;

  const renderMainView = () => {
    if (route === 'subjects') {
      return (
        <SubjectsPage
          activeSubject={resolvedSubject}
          onSelectSubject={handleSelectSubject}
          onNavigate={goTo}
          onOpenLab={handleOpenLab}
          onOpenSandbox={handleOpenSandbox}
        />
      );
    }

    if (route === 'modules') {
      return (
        <ModulesPage
          subjectId="data-science"
          moduleId={1}
          onNavigate={goTo}
          onSwitchSubject={(subId) => {
            updateActiveSubject(subId);
            goTo(subId === 'cloud-computing' ? '#/cloud-modules' : '#/modules');
          }}
        />
      );
    }

    if (route === 'module') {
      const modId = parseInt(parts[1], 10) || 1;
      return (
        <ModulesPage
          subjectId="data-science"
          moduleId={modId}
          onNavigate={goTo}
          onSwitchSubject={(subId) => {
            updateActiveSubject(subId);
            goTo(subId === 'cloud-computing' ? '#/cloud-modules' : '#/modules');
          }}
        />
      );
    }

    if (route === 'cloud-modules') {
      return (
        <ModulesPage
          subjectId="cloud-computing"
          moduleId={1}
          onNavigate={goTo}
          onSwitchSubject={(subId) => {
            updateActiveSubject(subId);
            goTo(subId === 'cloud-computing' ? '#/cloud-modules' : '#/modules');
          }}
        />
      );
    }

    if (route === 'cloud-module') {
      const modId = parseInt(parts[1], 10) || 1;
      return (
        <ModulesPage
          subjectId="cloud-computing"
          moduleId={modId}
          onNavigate={goTo}
          onSwitchSubject={(subId) => {
            updateActiveSubject(subId);
            goTo(subId === 'cloud-computing' ? '#/cloud-modules' : '#/modules');
          }}
        />
      );
    }

    if (route === 'exps') {
      return (
        <ExperimentsListPage
          subjectId="data-science"
          onNavigate={navigateToExperiment}
          onOpenLab={handleOpenLab}
          onBack={() => goTo('#/subjects/data-science')}
          onSwitchSubject={(subId) => {
            updateActiveSubject(subId);
            goTo(subId === 'cloud-computing' ? '#/cloud-labs' : '#/exps');
          }}
        />
      );
    }

    if (route === 'cloud-labs') {
      return (
        <ExperimentsListPage
          subjectId="cloud-computing"
          onNavigate={navigateToExperiment}
          onOpenLab={handleOpenLab}
          onBack={() => goTo('#/subjects/cloud-computing')}
          onSwitchSubject={(subId) => {
            updateActiveSubject(subId);
            goTo(subId === 'cloud-computing' ? '#/cloud-labs' : '#/exps');
          }}
        />
      );
    }

    if (route === 'hackathons') {
      return (
        <HackathonsPage
          onOpenPlayground={() => goTo('#/tools')}
          onNavigate={goTo}
          onOpenIdCard={() => setIsIdCardOpen(true)}
        />
      );
    }

    if (route === 'skilllearn') {
      return (
        <SkillLearnPage
          onNavigate={goTo}
          onOpenPlayground={() => goTo('#/tools')}
        />
      );
    }

    if (route === 'careers') {
      return (
        <CareersPage
          onOpenAbout={() => setIsAboutOpen(true)}
          onOpenIdCard={() => setIsIdCardOpen(true)}
          onNavigate={goTo}
        />
      );
    }

    return (
      <HomePage
        activeSubject={resolvedSubject}
        onNavigate={goTo}
        onSelectSubject={handleSelectSubject}
        onOpenExperiment={navigateToExperiment}
        onOpenLab={handleOpenLab}
        onOpenSandbox={handleOpenSandbox}
        onOpenTools={() => goTo('#/tools')}
        onOpenIdCard={() => setIsIdCardOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onZoomAvatar={(src) => setZoomedImage(src)}
      />
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100 font-sans overflow-x-hidden transition-colors duration-300">
      <DataStreamBackground />

      {/* Persistent Restored MBU Header + Two-Tier Glassmorphic Nav Bar */}
      <TopNavBar
        activeTab={activeTab}
        activeSubject={resolvedSubject}
        currentRoute={currentRoute}
        onNavigate={goTo}
        onSelectSubject={handleSelectSubject}
        onOpenIdCard={() => setIsIdCardOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenPlayground={() => goTo('#/tools')}
      />

      {/* Active View */}
      <main className="relative z-10 flex-1">{renderMainView()}</main>

      {/* Unified Footer */}
      <footer className="relative z-10 max-w-[1220px] w-full mx-auto px-4 mt-8 text-center text-xs text-slate-500 dark:text-slate-500 border-t border-slate-200 dark:border-slate-800/80 pt-5 pb-6">
        <p>Mohan Babu University · Department of Computer Science &amp; Engineering (Data Science)</p>
        <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-600">
          Digital Library Platform · Data Science &amp; Cloud Computing · Pyodide Wasm &amp; Cloud Architecture IDE
        </p>
      </footer>

      {/* Global Student ID Card Modal */}
      <IdCardModal
        isOpen={isIdCardOpen}
        onClose={() => {
          setIsIdCardOpen(false);
          if (window.location.hash === '#/id') goTo('#/');
        }}
        onZoomAvatar={(src) => setZoomedImage(src)}
      />

      {/* Global About / Resume Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => {
          setIsAboutOpen(false);
          if (window.location.hash === '#/about') goTo('#/');
        }}
      />

      {/* Global Avatar Zoom Lightbox */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-zoom-out animate-fadeIn"
        >
          <img
            src={zoomedImage}
            alt="Enlarged view"
            className="max-w-[90vw] max-h-[85vh] rounded-2xl border-2 border-cyan-400 shadow-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
};
