import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  BookOpen,
  FlaskConical,
  Wrench,
  Trophy,
  GraduationCap,
  Briefcase,
  CreditCard,
  User,
  ChevronDown,
  Database,
  Cloud
} from 'lucide-react';
import { MBU_LOGO } from '../data/assets';
import { ThemeToggle } from './ThemeToggle';

export const TopNavBar = ({
  activeTab,
  activeSubject,
  currentRoute = '#/',
  onNavigate,
  onSelectSubject,
  onOpenIdCard,
  onOpenAbout,
  onOpenPlayground
}) => {
  const [subjectsDropdownOpen, setSubjectsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSubjectsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isCloud = activeSubject === 'cloud-computing';

  // Dynamic hero metadata while preserving the exact original styling & structure
  const heroMeta = (() => {
    if (activeTab === 'modules') {
      return isCloud
        ? { emoji: '📚', eyebrow: 'SYLLABUS MODULES · 22CS102014', title: 'CLOUD COMPUTING', subtitle: 'SUBJECT: DIGITAL LIBRARY' }
        : { emoji: '📚', eyebrow: 'SYLLABUS MODULES · 22DS102006', title: 'DATA SCIENCE', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
    }
    if (activeTab === 'experiments') {
      return isCloud
        ? { emoji: '🧪', eyebrow: 'HANDS-ON LABS · 22CS102014', title: 'CLOUD COMPUTING', subtitle: 'SUBJECT: DIGITAL LIBRARY' }
        : { emoji: '🧪', eyebrow: 'LAB EXPERIMENTS · 22DS102006', title: 'DATA SCIENCE', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
    }
    if (activeTab === 'subjects') {
      return isCloud
        ? { emoji: '☁️', eyebrow: 'SUBJECTS · 22CS102014', title: 'CLOUD COMPUTING', subtitle: 'SUBJECT: DIGITAL LIBRARY' }
        : { emoji: '📚', eyebrow: 'SUBJECTS · 22DS102006', title: 'DATA SCIENCE', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
    }
    if (activeTab === 'hackathons') {
      return { emoji: '🏆', eyebrow: 'SHOWCASE & CHALLENGES', title: 'HACKATHON PROJECTS', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
    }
    if (activeTab === 'skilllearn') {
      return { emoji: '🎓', eyebrow: 'LANGUAGES & ROADMAPS', title: 'SKILLLEARN', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
    }
    if (activeTab === 'careers') {
      return { emoji: '💼', eyebrow: 'ROLES & PLACEMENT PREP', title: 'CAREERS HUB', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
    }
    return isCloud
      ? { emoji: '🏠', eyebrow: 'HOME · LAST OPENED SUBJECT (22CS102014)', title: 'CLOUD COMPUTING', subtitle: 'SUBJECT: DIGITAL LIBRARY' }
      : { emoji: '🏠', eyebrow: 'HOME · LAST OPENED SUBJECT (22DS102006)', title: 'DATA SCIENCE', subtitle: 'SUBJECT: DIGITAL LIBRARY' };
  })();

  const primaryItems = [
    { id: 'home', label: 'Home', hash: '#/', icon: Home },
    { id: 'subjects', label: 'Subjects', hash: `#/subjects/${activeSubject || 'data-science'}`, icon: BookOpen, hasDropdown: true },
    { id: 'modules', label: 'Modules', hash: isCloud ? '#/cloud-modules' : '#/modules', icon: BookOpen },
    { id: 'experiments', label: 'Experiments', hash: isCloud ? '#/cloud-labs' : '#/exps', icon: FlaskConical },
    { id: 'hackathons', label: 'Hackathon Projects', hash: '#/hackathons', icon: Trophy },
    { id: 'skilllearn', label: 'SkillLearn', hash: '#/skilllearn', icon: GraduationCap },
    { id: 'careers', label: 'Careers', hash: '#/careers', icon: Briefcase },
    { id: 'idcard', label: 'ID Card', action: onOpenIdCard, icon: CreditCard },
    { id: 'about', label: 'About Me', action: onOpenAbout, icon: User }
  ];

  const subjectOptions = [
    {
      id: 'data-science',
      label: 'Data Science',
      code: '22DS102006',
      desc: '5 Modules · 10 Python Labs · Pyodide IDE',
      icon: Database
    },
    {
      id: 'cloud-computing',
      label: 'Cloud Computing',
      code: '22CS102014',
      desc: '5 Modules · 6 Cloud Labs · YAML Sandbox',
      icon: Cloud
    }
  ];

  // Subject Sub-Nav pills (exact original Modules / Experiments / Tools quick jump)
  const subjectSubNavItems = isCloud
    ? [
        {
          id: 'sub-modules',
          label: 'Modules',
          hash: '#/cloud-modules',
          icon: BookOpen,
          isActive: currentRoute.startsWith('#/cloud-module')
        },
        {
          id: 'sub-exps',
          label: 'Experiments',
          hash: '#/cloud-labs',
          icon: FlaskConical,
          isActive: currentRoute.startsWith('#/cloud-labs') || currentRoute.startsWith('#/cloud-lab/')
        },
        {
          id: 'sub-tools',
          label: 'Tools',
          hash: '#/cloud-sandbox',
          icon: Wrench,
          isActive: currentRoute.startsWith('#/cloud-sandbox')
        }
      ]
    : [
        {
          id: 'sub-modules',
          label: 'Modules',
          hash: '#/modules',
          icon: BookOpen,
          isActive: currentRoute.startsWith('#/module')
        },
        {
          id: 'sub-exps',
          label: 'Experiments',
          hash: '#/exps',
          icon: FlaskConical,
          isActive: currentRoute.startsWith('#/exps')
        },
        {
          id: 'sub-tools',
          label: 'Tools',
          hash: '#/tools',
          icon: Wrench,
          action: onOpenPlayground,
          isActive: currentRoute.startsWith('#/tools')
        }
      ];

  const pillInactive =
    'flex flex-col items-center gap-1 bg-white/85 hover:bg-slate-100 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-400 dark:bg-[#071430]/80 dark:hover:bg-[#0c234e] dark:text-slate-200 dark:hover:text-cyanAccent dark:border-[rgba(125,190,255,0.20)] dark:hover:border-cyanAccent px-3 py-1.5 rounded-xl transition-all text-xs font-medium shadow-sm backdrop-blur-md cursor-pointer';

  const pillActive =
    'flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl border transition-all text-xs font-medium shadow-md backdrop-blur-md cursor-pointer bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-blue-500 ring-2 ring-blue-400/30';

  const handleChooseSubject = (subjectId) => {
    setSubjectsDropdownOpen(false);
    onSelectSubject(subjectId);
  };

  return (
    <header className="relative z-40 w-full">
      <div className="max-w-[1220px] mx-auto px-4 pt-4 md:pt-6 pb-2">
        {/* Centered Mohan Babu University (MBU) Logo Badge */}
        <div className="flex justify-center mb-4">
          <button
            type="button"
            onClick={() => onNavigate('#/')}
            className="bg-white/95 dark:bg-gradient-to-r dark:from-white dark:via-cyan-50 dark:to-white px-6 py-2 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_0_30px_rgba(65,183,255,0.35)] border border-slate-200/80 dark:border-cyan-200/50 transform hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <img
              src={MBU_LOGO}
              alt="Mohan Babu University"
              className="h-12 md:h-14 object-contain"
            />
          </button>
        </div>

        {/* Hero Brand Header (House Icon, Title, SUBJECT: DIGITAL LIBRARY) */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center text-white text-2xl shadow-lg flex-shrink-0">
              {heroMeta.emoji}
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">
                {heroMeta.eyebrow}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-600 dark:from-cyan-300 dark:via-cyan-400 dark:to-blue-400 leading-tight drop-shadow-sm truncate">
                {heroMeta.title}
              </h1>
              <p className="text-xs md:text-sm font-semibold tracking-widest text-slate-600 dark:text-slate-400 uppercase mt-0.5">
                {heroMeta.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* TIER 1: Primary Global Navigation Bar (Original Glassmorphic Icon-Pills + ThemeToggle on Right) */}
        <div className="flex flex-wrap items-center gap-2.5 mt-4">
          <nav className="flex flex-wrap gap-2" aria-label="Primary Navigation">
            {primaryItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              if (item.hasDropdown) {
                return (
                  <div key={item.id} className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setSubjectsDropdownOpen((prev) => !prev)}
                      aria-expanded={subjectsDropdownOpen}
                      aria-haspopup="menu"
                      className={isActive ? pillActive : pillInactive}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-white' : 'text-blue-600 dark:text-cyanAccent'
                        }`}
                      />
                      <span className="inline-flex items-center gap-1">
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-3 h-3 transition-transform duration-200 ${
                            subjectsDropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {subjectsDropdownOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#071430] border border-slate-200 dark:border-cyan-500/30 shadow-2xl p-2 animate-fadeIn z-50"
                      >
                        <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          Select Subject
                        </div>
                        {subjectOptions.map((sub) => {
                          const SubIcon = sub.icon;
                          const selected =
                            activeTab === 'subjects' && activeSubject === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              role="menuitem"
                              onClick={() => handleChooseSubject(sub.id)}
                              className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                                selected
                                  ? 'bg-blue-50 dark:bg-cyan-500/15 border border-blue-200 dark:border-cyan-400/40'
                                  : 'hover:bg-slate-100 dark:hover:bg-[#0c234e]/80 border border-transparent'
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                  sub.id === 'data-science'
                                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-600/25 dark:text-cyan-300'
                                    : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-600/25 dark:text-indigo-300'
                                }`}
                              >
                                <SubIcon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                                    {sub.label}
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                                    {sub.code}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                  {sub.desc}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              if (item.action) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className={pillInactive}
                  >
                    <Icon className="w-4 h-4 text-blue-600 dark:text-cyanAccent" />
                    <span>{item.label}</span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSubjectsDropdownOpen(false);
                    onNavigate(item.hash);
                  }}
                  className={isActive ? pillActive : pillInactive}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : 'text-blue-600 dark:text-cyanAccent'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Prominent Light/Dark Theme Toggle Button on the Right */}
          <div className="flex items-center ml-auto">
            <ThemeToggle />
          </div>
        </div>

        {/* TIER 2: Subject Sub-Nav (Shown whenever Data Science or Cloud Computing is active) */}
        {activeTab === 'subjects' && (
          <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-[rgba(125,190,255,0.16)] flex flex-wrap items-center justify-between gap-2.5 animate-fadeIn">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300 mr-1">
                {isCloud ? 'Cloud Computing Quick Nav:' : 'Data Science Quick Nav:'}
              </span>
              {subjectSubNavItems.map((subItem) => {
                const SubIcon = subItem.icon;
                return (
                  <button
                    key={subItem.id}
                    type="button"
                    onClick={() =>
                      subItem.action ? subItem.action() : onNavigate(subItem.hash)
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all shadow-sm backdrop-blur-md cursor-pointer ${
                      subItem.isActive
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-blue-500 shadow-md'
                        : 'bg-white/85 hover:bg-slate-100 text-slate-700 hover:text-blue-600 border-slate-200 hover:border-blue-400 dark:bg-[#071430]/80 dark:hover:bg-[#0c234e] dark:text-slate-200 dark:hover:text-cyanAccent dark:border-[rgba(125,190,255,0.20)] dark:hover:border-cyanAccent'
                    }`}
                  >
                    <SubIcon
                      className={`w-3.5 h-3.5 ${
                        subItem.isActive ? 'text-white' : 'text-blue-600 dark:text-cyanAccent'
                      }`}
                    />
                    <span>{subItem.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick Subject Switcher Pill */}
            <div className="inline-flex p-0.5 rounded-xl bg-white/80 dark:bg-[#071430]/85 border border-slate-200 dark:border-[rgba(125,190,255,0.20)]">
              <button
                type="button"
                onClick={() => onSelectSubject('data-science')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  !isCloud
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Data Science
              </button>
              <button
                type="button"
                onClick={() => onSelectSubject('cloud-computing')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                  isCloud
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Cloud Computing
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
