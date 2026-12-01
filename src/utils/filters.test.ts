import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/projects';
import { RESEARCH_NOTES } from '../data/research';
import { buildArchiveEntries } from '../data/archive';
import {
  filterArchiveEntries,
  filterProjects,
  filterResearchNotes,
  getArchiveYears,
} from './filters';

import { PROFILE } from '../data/profile';
import {
  GLOBAL_EXPERIENCES,
  HONORS,
  SELECTED_EXPERIENCES,
  toLocalizedExperienceDate,
} from '../data/experiences';
import { ko } from '../locales/ko';
import { en } from '../locales/en';
import { zh } from '../locales/zh';

test('projects dataset contains exactly 8 projects with 3 featured in hunmin -> songul -> wheelchair order', () => {
  assert.equal(PROJECTS.length, 8);
  assert.deepEqual(
    PROJECTS.filter((p) => p.featured).map((p) => p.id),
    ['hunmin', 'songul', 'wheelchair']
  );
});

test('multilingual name unification enforces 오지영 / OH JIYEONG / 吴智泳 across profile and locales', () => {
  assert.equal(PROFILE.brand, 'JIYEONG.');
  assert.equal(PROFILE.name.ko, '오지영');
  assert.equal(PROFILE.name.en, 'OH JIYEONG');
  assert.equal(PROFILE.name.zh, '吴智泳');

  assert.equal(JSON.stringify(zh).includes('吴志荣'), false);
  assert.equal(JSON.stringify(PROJECTS).includes('吴志荣'), false);
  assert.ok(ko.footer.copyright.includes('오지영'));
  assert.ok(en.footer.copyright.includes('OH JIYEONG'));
  assert.ok(zh.footer.copyright.includes('吴智泳'));
});

test('filterProjects matches multilingual titles, summaries, and tags', () => {
  assert.equal(filterProjects(PROJECTS, '훈민청음', 'all', 'ko').length, 1);
  assert.equal(filterProjects(PROJECTS, 'SHAP', 'all', 'en').length, 1);
  assert.equal(filterProjects(PROJECTS, '手写', 'all', 'zh').length, 1);
  assert.equal(filterProjects(PROJECTS, '', 'embedded', 'en').length, 1);
});

test('filterResearchNotes filters by study vs inProgress', () => {
  assert.equal(filterResearchNotes(RESEARCH_NOTES, 'all').length, 5);
  assert.equal(filterResearchNotes(RESEARCH_NOTES, 'study').length, 3);
  assert.equal(filterResearchNotes(RESEARCH_NOTES, 'inProgress').length, 2);
});

test('archive builds unified records and handles undated items cleanly without duplicating SonGul honors', () => {
  const entries = buildArchiveEntries();
  assert.ok(entries.length >= 25);

  const years = getArchiveYears(entries);
  assert.deepEqual(years, ['2026', '2025', '2024']);

  const undated = filterArchiveEntries(entries, '', 'all', 'undated', 'ko');
  assert.ok(undated.length >= 4);
  assert.ok(undated.every((u) => u.year === null));

  const searchRes = filterArchiveEntries(entries, 'MuJoCo', 'research', 'all', 'en');
  assert.equal(searchRes.length, 1);

  const songulHonors = HONORS.filter((h) => h.projectId === 'songul');
  assert.equal(songulHonors.length, 2);
  assert.equal(songulHonors.filter((h) => h.isSelectionOnly).length, 1);
});

test('experiences and honors reflect ongoing G101 lab, completed AI agent course, clean finalist wording, and e-Tandem award removal', () => {
  const lab = SELECTED_EXPERIENCES.find((e) => e.id === 'exp-lab');
  assert.ok(lab);
  assert.equal(lab.isOngoing, true);
  assert.deepEqual(toLocalizedExperienceDate(lab.date), {
    ko: '2025.03–현재',
    en: '2025.03–Present',
    zh: '2025.03–至今',
  });
  assert.equal(lab.title.ko, '인공지능융합연구소(G101) 학부연구생');
  assert.equal(lab.title.en, 'Undergraduate Researcher, AI Convergence Research Institute (G101)');
  assert.equal(lab.title.zh, '人工智能融合研究所（G101）本科生研究员');

  const agent = SELECTED_EXPERIENCES.find((e) => e.id === 'exp-agent');
  assert.ok(agent);
  assert.equal(agent.date, '2026.09~2026.12');
  assert.equal(agent.title.ko, '다국어 AI 에이전트 개발 고급과정 이수');
  assert.equal(agent.organization?.ko, '부산외국어대학교 AI부트캠프사업단-모두의 연구소');
  assert.equal(agent.organization?.en, 'BUFS AI Bootcamp × MODULABS');
  assert.equal(agent.organization?.zh, '釜山外国语大学AI训练营项目组 × MODULABS');

  // e-Tandem award removed, but global exchange retained
  assert.equal(HONORS.some((h) => h.id === 'hon-etandem'), false);
  assert.equal(GLOBAL_EXPERIENCES.some((g) => g.id === 'glob-etandem'), true);
  const archiveEntries = buildArchiveEntries();
  assert.equal(archiveEntries.some((a) => a.id === 'arch-hon-hon-etandem'), false);
  assert.equal(archiveEntries.some((a) => a.id === 'arch-glob-glob-etandem'), true);

  // AI Rookie keeps isSelectionOnly while removing negative phrases
  const rookie = HONORS.find((h) => h.id === 'hon-ai-rookie');
  assert.ok(rookie);
  assert.equal(rookie.isSelectionOnly, true);
  assert.equal(rookie.title.ko, '전국민 AI 경진대회 AI Rookie 본선 진출');
  assert.equal(rookie.title.en, 'Finalist — AI Rookie National AI Competition');
  assert.equal(rookie.title.zh, '全国AI竞赛 AI Rookie 决赛入围');

  const combinedText = JSON.stringify({ HONORS, PROJECTS, archiveEntries, ko, en, zh });
  assert.equal(/수상 아님|not award|非获奖/i.test(combinedText), false);
  assert.equal(ko.pages.experiences.sections.honors, '수상 이력');
  assert.equal(en.pages.experiences.sections.honors, 'Honors & Awards');
  assert.equal(zh.pages.experiences.sections.honors, '获奖与荣誉');
});

test('hunmin project enforces verified 3 Sandbox metrics, official logo, architecture, and 3 PDF resources', () => {
  const hunmin = PROJECTS.find((p) => p.id === 'hunmin');
  assert.ok(hunmin);
  assert.equal(hunmin.logo?.dark, '/assets/projects/hunmincheongeum/logo-dark.png');
  assert.equal(hunmin.logo?.white, '/assets/projects/hunmincheongeum/logo-white.png');
  assert.equal(hunmin.media?.[0]?.src, '/assets/projects/hunmincheongeum/architecture.png');
  assert.equal(hunmin.media?.[0]?.fit, 'contain');

  assert.equal(hunmin.metrics?.items.length, 3);
  assert.deepEqual(
    hunmin.metrics?.items.map((m) => m.value),
    ['88%', '93%', '92%']
  );

  const metricText = JSON.stringify(hunmin.metrics);
  assert.equal(/recovery|복구율|latency|지연|1,600ms|3\.5s/i.test(metricText), false);

  assert.equal(hunmin.resources?.length, 3);
  assert.deepEqual(
    hunmin.resources?.map((r) => r.fileUrl),
    [
      '/assets/projects/hunmincheongeum/presentation.pdf',
      '/assets/projects/hunmincheongeum/proposal.pdf',
      '/assets/projects/hunmincheongeum/poster.pdf',
    ]
  );
  assert.ok((hunmin.teamOutcomes?.length ?? 0) >= 3);
  assert.ok((hunmin.personalContributions?.length ?? 0) >= 4);
});

test('songul and vacancy projects configure authentic local mp4 demo videos, whitepaper publication, and Instagram Reels', () => {
  const songul = PROJECTS.find((p) => p.id === 'songul');
  const vacancy = PROJECTS.find((p) => p.id === 'vacancy');
  assert.ok(songul);
  assert.equal(songul.period, '2026.03–2026.08');
  assert.equal(songul.demoVideo?.src, '/assets/projects/songul/demo.mp4');
  assert.equal(songul.demoVideo?.poster, '/assets/projects/songul/poster.jpg');
  assert.equal(songul.publication?.pdfUrl, '/assets/projects/songul/psc-whitepaper-excerpt.pdf');
  assert.equal(
    songul.publication?.previewImageUrl,
    '/assets/projects/songul/psc-whitepaper-preview.png'
  );
  assert.deepEqual(
    songul.instagramReels?.map((r) => r.url),
    [
      'https://www.instagram.com/reel/DahkBftT9We/',
      'https://www.instagram.com/reel/DZM1-R-qtbR/',
    ]
  );
  assert.deepEqual(
    songul.userResearch?.metrics.map((m) => m.value),
    ['76', '72', '12', '2', '10']
  );
  assert.equal(songul.contributionPillars?.length, 4);
  assert.equal(songul.honors?.length, 2);

  assert.equal(vacancy?.demoVideo?.src, '/assets/projects/public-housing/demo.mp4');
  assert.equal(vacancy?.demoVideo?.poster, '/assets/projects/public-housing/poster.jpg');
});


