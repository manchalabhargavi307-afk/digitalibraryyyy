import { getSubjectConfig } from '../data/subjectsConfig';

const CUSTOM_MODULES_PREFIX = 'syllabus_custom_modules_';
const OVERRIDE_PREFIX = 'syllabus_module_override_';
export const LAST_SUBJECT_KEY = 'last_opened_subject';

export function getLastOpenedSubject() {
  try {
    const saved = localStorage.getItem(LAST_SUBJECT_KEY);
    if (saved === 'cloud-computing' || saved === 'data-science') {
      return saved;
    }
  } catch {}
  return 'data-science';
}

export function setLastOpenedSubject(subjectId) {
  if (subjectId !== 'data-science' && subjectId !== 'cloud-computing') return;
  try {
    localStorage.setItem(LAST_SUBJECT_KEY, subjectId);
  } catch {}
}

// Convert plain text into clean HTML if user doesn't write raw HTML tags
export function formatSyllabusInput(rawText) {
  const trimmed = (rawText || '').trim();
  if (!trimmed) return '<p>No syllabus content added yet.</p>';
  if (/<[a-z][\s\S]*>/i.test(trimmed)) {
    return trimmed;
  }
  const blocks = trimmed.split(/\n\s*\n/);
  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.every((l) => l.startsWith('- ') || l.startsWith('* '))) {
        const items = lines.map((l) => `<li>${l.slice(2)}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      if (lines.length === 1 && lines[0].startsWith('# ')) {
        return `<h3>${lines[0].slice(2)}</h3>`;
      }
      return `<p>${lines.join('<br/>')}</p>`;
    })
    .join('');
}

// Get full list of modules (built-in with any saved overrides + custom added modules)
export function getSubjectModules(subjectId) {
  const config = getSubjectConfig(subjectId);
  const baseModules = config.modules.map((mod) => {
    const legacyKey =
      subjectId === 'data-science'
        ? `module_content_${mod.id}`
        : `${subjectId}_module_content_${mod.id}`;
    const overrideKey = `${OVERRIDE_PREFIX}${subjectId}_${mod.id}`;

    let title = mod.title;
    let html = mod.html;

    try {
      const overrideRaw = localStorage.getItem(overrideKey);
      if (overrideRaw) {
        const parsed = JSON.parse(overrideRaw);
        if (parsed.title) title = parsed.title;
        if (typeof parsed.html === 'string') html = parsed.html;
      } else {
        const legacyHtml = localStorage.getItem(legacyKey);
        if (legacyHtml) html = legacyHtml;
      }
    } catch {}

    return {
      ...mod,
      title,
      html,
      isCustom: false
    };
  });

  let customModules = [];
  try {
    const raw = localStorage.getItem(`${CUSTOM_MODULES_PREFIX}${subjectId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        customModules = parsed.map((m) => ({ ...m, isCustom: true }));
      }
    }
  } catch {}

  return [...baseModules, ...customModules];
}

export function saveModuleEdit(subjectId, moduleId, { title, html }) {
  const config = getSubjectConfig(subjectId);
  const isBase = config.modules.some((m) => m.id === moduleId);
  const formattedHtml = formatSyllabusInput(html);

  if (isBase) {
    const overrideKey = `${OVERRIDE_PREFIX}${subjectId}_${moduleId}`;
    try {
      localStorage.setItem(
        overrideKey,
        JSON.stringify({ title: title.trim(), html: formattedHtml })
      );
    } catch {}
  } else {
    try {
      const key = `${CUSTOM_MODULES_PREFIX}${subjectId}`;
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      const updated = existing.map((m) =>
        m.id === moduleId ? { ...m, title: title.trim(), html: formattedHtml } : m
      );
      localStorage.setItem(key, JSON.stringify(updated));
    } catch {}
  }

  window.dispatchEvent(new Event('syllabus-updated'));
  return formattedHtml;
}

export function resetBaseModule(subjectId, moduleId) {
  const overrideKey = `${OVERRIDE_PREFIX}${subjectId}_${moduleId}`;
  const legacyKey =
    subjectId === 'data-science'
      ? `module_content_${moduleId}`
      : `${subjectId}_module_content_${moduleId}`;

  try {
    localStorage.removeItem(overrideKey);
    localStorage.removeItem(legacyKey);
  } catch {}

  window.dispatchEvent(new Event('syllabus-updated'));
}

export function addCustomModule(subjectId, { title, content }) {
  const config = getSubjectConfig(subjectId);
  const allModules = getSubjectModules(subjectId);
  const nextId =
    allModules.reduce((max, m) => Math.max(max, Number(m.id) || 0), 0) + 1;

  const cleanTitle = title.trim().startsWith(`Module ${nextId}`)
    ? title.trim()
    : `Module ${nextId}: ${title.trim()}`;

  const newModule = {
    id: nextId,
    title: cleanTitle,
    courseCode: config.courseCode,
    subject: config.name,
    html: formatSyllabusInput(content),
    isCustom: true
  };

  try {
    const key = `${CUSTOM_MODULES_PREFIX}${subjectId}`;
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([...existing, newModule]));
  } catch {}

  window.dispatchEvent(new Event('syllabus-updated'));
  return newModule;
}

export function deleteCustomModule(subjectId, moduleId) {
  try {
    const key = `${CUSTOM_MODULES_PREFIX}${subjectId}`;
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const filtered = existing.filter((m) => m.id !== moduleId);
    localStorage.setItem(key, JSON.stringify(filtered));
  } catch {}

  window.dispatchEvent(new Event('syllabus-updated'));
}
