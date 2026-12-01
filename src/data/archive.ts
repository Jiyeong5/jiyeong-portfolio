import { LocalizedText } from '../locales/types';
import { PROJECTS } from './projects';
import { RESEARCH_NOTES } from './research';
import {
  GLOBAL_EXPERIENCES,
  HONORS,
  SCHOLARSHIPS,
  SELECTED_EXPERIENCES,
  toLocalizedExperienceDate,
} from './experiences';
import { SEMESTER_RECORDS } from './academics';

export type ArchiveCategory = 'project' | 'academic' | 'experience' | 'honor' | 'research';

export interface ArchiveEntry {
  id: string;
  category: ArchiveCategory;
  year: string | null;
  dateLabel: LocalizedText | null;
  title: LocalizedText;
  summary: LocalizedText;
  tags: string[];
  to: string;
}

export function buildArchiveEntries(): ArchiveEntry[] {
  const entries: ArchiveEntry[] = [];

  // 1. Projects (8)
  for (const p of PROJECTS) {
    entries.push({
      id: `arch-proj-${p.id}`,
      category: 'project',
      year: p.year,
      dateLabel: p.period ? { ko: p.period, en: p.period, zh: p.period } : null,
      title: p.title,
      summary: p.summary,
      tags: p.tags,
      to: `/projects/${p.id}`,
    });
  }

  // 2. Research & Learning Notes (5)
  for (const r of RESEARCH_NOTES) {
    entries.push({
      id: `arch-res-${r.id}`,
      category: 'research',
      year: r.year,
      dateLabel: r.year ? { ko: r.year, en: r.year, zh: r.year } : null,
      title: r.title,
      summary: r.summary,
      tags: r.focusTopics,
      to: `/research/${r.id}`,
    });
  }

  // 3. Selected Experiences (5) & Global Experiences (3)
  for (const e of SELECTED_EXPERIENCES) {
    const tags: string[] = [];
    if (e.sharingKnowledgeOrder !== undefined) {
      tags.push('Sharing Knowledge');
    }
    if (e.awards && e.awards.length > 0) {
      tags.push('Mentoring', 'Award');
    } else if (e.id === 'exp-ta') {
      tags.push('Teaching Assistant', 'PSC');
    }
    entries.push({
      id: `arch-exp-${e.id}`,
      category: 'experience',
      year: e.year,
      dateLabel: toLocalizedExperienceDate(e.date),
      title: e.title,
      summary: e.detail,
      tags,
      to: '/experiences',
    });
  }

  for (const g of GLOBAL_EXPERIENCES) {
    entries.push({
      id: `arch-glob-${g.id}`,
      category: 'experience',
      year: g.year,
      dateLabel: g.date ? { ko: g.date, en: g.date, zh: g.date } : null,
      title: g.text,
      summary: {
        ko: '국제교류 및 어학연수 경험',
        en: 'International exchange & language program',
        zh: '国际交流与海外语言学习经历',
      },
      tags: ['Global'],
      to: '/experiences',
    });
  }

  // 4. Scholarships (2) & Honors (5)
  for (const s of SCHOLARSHIPS) {
    entries.push({
      id: `arch-sch-${s.id}`,
      category: 'honor',
      year: s.year,
      dateLabel: s.date,
      title: s.title,
      summary: { ko: '장학 이력', en: 'Scholarship', zh: '奖学金经历' },
      tags: ['Scholarship'],
      to: '/experiences',
    });
  }

  for (const h of HONORS) {
    entries.push({
      id: `arch-hon-${h.id}`,
      category: 'honor',
      year: h.year,
      dateLabel: h.date ? { ko: h.date, en: h.date, zh: h.date } : null,
      title: h.title,
      summary: h.isSelectionOnly
        ? {
            ko: '본선 진출 (Finalist)',
            en: 'National Competition Finalist',
            zh: '全国竞赛决赛入围',
          }
        : { ko: '수상 이력', en: 'Award recognition', zh: '获奖记录' },
      tags: h.isSelectionOnly
        ? h.projectId === 'songul'
          ? ['Finalist', 'SonGul', 'AI Rookie']
          : ['Finalist']
        : h.projectId === 'songul'
          ? ['Award', 'SonGul', 'PSC White Paper']
          : ['Award'],
      to: h.projectId ? `/projects/${h.projectId}` : '/experiences',
    });
  }

  // 5. Academic Milestones (5 regular semesters + summer 2026)
  for (const sem of SEMESTER_RECORDS.filter((s) => s.isRegular)) {
    entries.push({
      id: `arch-acad-${sem.id}`,
      category: 'academic',
      year: sem.year,
      dateLabel: sem.semester,
      title: {
        ko: `${sem.semester.ko} 학기 성적 기록 (평점 ${sem.gpaDisplay})`,
        en: `${sem.semester.en} Academic Term (GPA ${sem.gpaDisplay})`,
        zh: `${sem.semester.zh} 学期成绩记录（绩点 ${sem.gpaDisplay}）`,
      },
      summary: {
        ko: `취득학점 ${sem.credits}학점 · 백분율 ${sem.percentage?.toFixed(2) ?? '—'}${sem.rank ? ` · 석차 ${sem.rank}` : ''}`,
        en: `${sem.credits} credits earned · Score ${sem.percentage?.toFixed(2) ?? '—'}${sem.rank ? ` · Rank ${sem.rank}` : ''}`,
        zh: `已获 ${sem.credits} 学分 · 百分制 ${sem.percentage?.toFixed(2) ?? '—'}${sem.rank ? ` · 排名 ${sem.rank}` : ''}`,
      },
      tags: ['Academics'],
      to: '/academics',
    });
  }

  return entries;
}
