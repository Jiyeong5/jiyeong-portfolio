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
import { HONORS } from '../data/experiences';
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
  assert.ok(undated.length >= 5);
  assert.ok(undated.every((u) => u.year === null));

  const searchRes = filterArchiveEntries(entries, 'MuJoCo', 'research', 'all', 'en');
  assert.equal(searchRes.length, 1);

  const songulHonors = HONORS.filter((h) => h.projectId === 'songul');
  assert.equal(songulHonors.length, 2);
  assert.equal(songulHonors.filter((h) => h.isSelectionOnly).length, 1);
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


