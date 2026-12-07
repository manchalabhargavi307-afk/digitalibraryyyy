import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  BookOpen,
  Trophy,
  GraduationCap,
  Briefcase,
  ChevronDown,
  Database,
  Cloud,
  CreditCard,
  Terminal,
  Menu,
  X,
  User
} from 'lucide-react';
import { MBU_LOGO } from '../data/assets';
import { ThemeToggle } from './ThemeToggle';

export const TopNavBar = ({
  activeTab,
  activeSubject,
  onNavigate,
  onSelectSubject,
  onOpenIdCard,
  onOpenAbout,
  onOpenPlayground
}) => {
  const [subjectsDropdownOpen, setSubjectsDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  const navTabs = [
    { id: 'home', label: 'Home', hash: '#/', icon: Home },
    { id: 'subjects', label: 'Subjects', hash: `#/subjects/${activeSubject || 'data-science'}`, icon: BookOpen, hasDropdown: true },
    { id: 'hackathons', label: 'Hackathon Projects', hash: '#/hackathons', icon: Trophy },
    { id: 'skilllearn', label: 'SkillLearn', hash: '#/skilllearn', icon: GraduationCap },
    { id: 'careers', label: 'Careers', hash: '#/careers', icon: Briefcase }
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
      desc: '5 Modules · 6 Labs · YAML Sandbox',
      icon: Cloud
    }
  ];

  const handleTabClick = (tab) => {
    setMobileMenuOpen(false);
    if (tab.hasDropdown) {
      setSubjectsDropdownOpen((prev) => !prev);
      return;
    }
    setSubjectsDropdownOpen(false);
    onNavigate(tab.hash);
  };

  const handleChooseSubject = (subjectId) => {
    setSubjectsDropdownOpen(false);
    setMobileMenuOpen(false);
    onSelectSubject(subjectId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-[rgba(125,190,255,0.18)] bg-white/85 dark:bg-[#040d21]/85 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-[1260px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="flex items-center gap-2.5 text-left group flex-shrink-0 cursor-pointer"
        >
          <div className="bg-white px-2 py-1 rounded-xl border border-slate-200/90 dark:border-cyan-300/30 shadow-sm group-hover:scale-[1.02] transition-transform">
            <img src={MBU_LOGO} alt="MBU" className="h-7 w-auto object-contain" />
          </div>
          <div className="hidden sm:block leading-tight">
            <span className="block text-xs font-extrabold tracking-tight text-slate-900 dark:text-white">
              DIGITAL LIBRARY
            </span>
            <span className="block text-[10px] font-mono text-blue-600 dark:text-cyan-400">
              MBU · Student Platform
            </span>
          </div>
        </button>

        {/* Desktop 5-Tab Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            if (tab.hasDropdown) {
              return (
                <div key={tab.id} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => handleTabClick(tab)}
                    aria-expanded={subjectsDropdownOpen}
                    aria-haspopup="menu"
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20'
                        : 'text-slate-700 hover:text-blue-700 hover:bg-slate-100/90 dark:text-slate-200 dark:hover:text-cyan-300 dark:hover:bg-[#0c234e]/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    <span
                      className={`ml-0.5 text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-blue-50 text-blue-700 dark:bg-cyan-950/70 dark:text-cyan-300'
                      }`}
                    >
                      {activeSubject === 'cloud-computing' ? 'Cloud' : 'DS'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        subjectsDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {subjectsDropdownOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#071430] border border-slate-200 dark:border-cyan-500/30 shadow-2xl p-2 animate-fadeIn z-50"
                    >
                      <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Switch Subject
                      </div>
                      {subjectOptions.map((sub) => {
                        const SubIcon = sub.icon;
                        const selected = activeTab === 'subjects' && activeSubject === sub.id;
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

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-700 hover:text-blue-700 hover:bg-slate-100/90 dark:text-slate-200 dark:hover:text-cyan-300 dark:hover:bg-[#0c234e]/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPlayground}
            title="Open Pyodide Wasm Python Playground"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:hover:bg-emerald-500/25 dark:text-emerald-300 dark:border-emerald-500/30 text-xs font-semibold transition-all cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Playground</span>
          </button>

          <button
            type="button"
            onClick={onOpenIdCard}
            title="Student ID Card"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-slate-100 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-400 dark:bg-[#0b152d]/90 dark:hover:bg-[#122246] dark:text-slate-200 dark:hover:text-cyan-300 dark:border-[rgba(125,190,255,0.22)] text-xs font-semibold transition-all cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
            <span className="hidden md:inline">ID Card</span>
          </button>

          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#040d21]/95 backdrop-blur-xl px-4 py-3 space-y-1.5 animate-fadeIn">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            if (tab.hasDropdown) {
              return (
                <div key={tab.id} className="space-y-1">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    <span>Subjects</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pl-2">
                    {subjectOptions.map((sub) => {
                      const SubIcon = sub.icon;
                      const selected = activeTab === 'subjects' && activeSubject === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleChooseSubject(sub.id)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            selected
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-blue-500'
                              : 'bg-slate-50 dark:bg-[#071430] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <SubIcon className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{sub.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#0c234e]/70'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlayground();
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Pyodide Playground</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAbout();
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
