import React, { createContext, useContext, useState, useCallback } from 'react';
import { getRoleById } from '../data/careerHackathonData';

const TARGET_ROLE_KEY = 'career_target_role';
const SUBMITTED_PROJECTS_KEY = 'stu_submitted_projects';

const CareerContext = createContext({
  targetRoleId: null,
  targetRole: null,
  selectTargetRole: () => {},
  submittedProjects: [],
  addSubmittedProject: () => {},
  removeSubmittedProject: () => {}
});

export const CareerProvider = ({ children }) => {
  const [targetRoleId, setTargetRoleId] = useState(() => {
    try {
      return localStorage.getItem(TARGET_ROLE_KEY) || null;
    } catch {
      return null;
    }
  });

  const [submittedProjects, setSubmittedProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(SUBMITTED_PROJECTS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const selectTargetRole = useCallback((roleId) => {
    setTargetRoleId((prev) => {
      const next = prev === roleId ? null : roleId;
      try {
        if (next) {
          localStorage.setItem(TARGET_ROLE_KEY, next);
        } else {
          localStorage.removeItem(TARGET_ROLE_KEY);
        }
      } catch {}
      return next;
    });
  }, []);

  const addSubmittedProject = useCallback((project) => {
    const newEntry = {
      id: `sub-${Date.now()}`,
      title: project.title.trim(),
      roleIds: project.roleIds?.length ? project.roleIds : ['fullstack-ai-developer'],
      techStack: project.techStack || [],
      repoUrl: project.repoUrl?.trim() || '',
      summary: project.summary?.trim() || '',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };

    setSubmittedProjects((prev) => {
      const next = [newEntry, ...prev];
      try {
        localStorage.setItem(SUBMITTED_PROJECTS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

    return newEntry;
  }, []);

  const removeSubmittedProject = useCallback((id) => {
    setSubmittedProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(SUBMITTED_PROJECTS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const targetRole = getRoleById(targetRoleId);

  return (
    <CareerContext.Provider
      value={{
        targetRoleId,
        targetRole,
        selectTargetRole,
        submittedProjects,
        addSubmittedProject,
        removeSubmittedProject
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => useContext(CareerContext);
