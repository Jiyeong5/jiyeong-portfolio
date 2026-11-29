import { ArchiveCategory, ArchiveEntry } from '../data/archive';
import { ProjectCategoryKey, ProjectItem } from '../data/projects';
import { ResearchNote, ResearchStatus } from '../data/research';
import { Locale } from '../locales/types';

export function filterProjects(
  projects: ProjectItem[],
  query: string,
  categoryKey: ProjectCategoryKey | 'all',
  locale: Locale
): ProjectItem[] {
  const normalized = query.trim().toLowerCase();

  return projects.filter((project) => {
    if (categoryKey !== 'all' && project.categoryKey !== categoryKey) {
      return false;
    }
    if (!normalized) return true;

    const searchable = [
      project.title[locale],
      project.title.ko,
      project.title.en,
      project.title.zh,
      project.summary[locale],
      project.category[locale],
      project.contribution?.[locale] ?? '',
      project.recognition?.[locale] ?? '',
      ...project.tags,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalized);
  });
}

export function filterResearchNotes(
  notes: ResearchNote[],
  status: ResearchStatus | 'all'
): ResearchNote[] {
  if (status === 'all') return notes;
  return notes.filter((n) => n.status === status);
}

export type ArchiveYearFilter = 'all' | 'undated' | string;

export function getArchiveYears(entries: ArchiveEntry[]): string[] {
  const set = new Set<string>();
  for (const e of entries) {
    if (e.year) set.add(e.year);
  }
  return Array.from(set).sort((a, b) => Number(b) - Number(a));
}

export function filterArchiveEntries(
  entries: ArchiveEntry[],
  query: string,
  category: ArchiveCategory | 'all',
  yearFilter: ArchiveYearFilter,
  locale: Locale
): ArchiveEntry[] {
  const normalized = query.trim().toLowerCase();

  return entries.filter((entry) => {
    if (category !== 'all' && entry.category !== category) {
      return false;
    }
    if (yearFilter === 'undated') {
      if (entry.year !== null) return false;
    } else if (yearFilter !== 'all') {
      if (entry.year !== yearFilter) return false;
    }

    if (!normalized) return true;

    const searchable = [
      entry.title[locale],
      entry.title.ko,
      entry.title.en,
      entry.title.zh,
      entry.summary[locale],
      ...entry.tags,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalized);
  });
}
