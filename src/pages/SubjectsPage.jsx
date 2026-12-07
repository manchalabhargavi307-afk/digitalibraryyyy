import React from 'react';
import { SubjectWorkspace } from '../components/SubjectWorkspace';
import { getSubjectConfig } from '../data/subjectsConfig';

export const SubjectsPage = ({
  activeSubject = 'data-science',
  onSelectSubject,
  onNavigate,
  onOpenLab,
  onOpenSandbox
}) => {
  const subjectConfig = getSubjectConfig(activeSubject);

  return (
    <SubjectWorkspace
      subjectConfig={subjectConfig}
      onSelectSubject={onSelectSubject}
      onNavigate={onNavigate}
      onOpenLab={onOpenLab}
      onOpenSandbox={onOpenSandbox}
    />
  );
};
