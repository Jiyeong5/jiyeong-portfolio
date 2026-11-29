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

test('projects dataset contains exactly 8 projects with 3 featured', () => {
  assert.equal(PROJECTS.length, 8);
  assert.deepEqual(
    PROJECTS.filter((p) => p.featured).map((p) => p.id),
    ['hunmin', 'wheelchair', 'songul']
  );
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

test('archive builds unified records and handles undated items cleanly', () => {
  const entries = buildArchiveEntries();
  assert.ok(entries.length >= 25);

  const years = getArchiveYears(entries);
  assert.deepEqual(years, ['2026', '2025', '2024']);

  const undated = filterArchiveEntries(entries, '', 'all', 'undated', 'ko');
  assert.ok(undated.length >= 5);
  assert.ok(undated.every((u) => u.year === null));

  const searchRes = filterArchiveEntries(entries, 'MuJoCo', 'research', 'all', 'en');
  assert.equal(searchRes.length, 1);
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

test('songul and vacancy projects configure authentic local mp4 demo videos and posters', () => {
  const songul = PROJECTS.find((p) => p.id === 'songul');
  const vacancy = PROJECTS.find((p) => p.id === 'vacancy');
  assert.equal(songul?.demoVideo?.src, '/assets/projects/songul/demo.mp4');
  assert.equal(songul?.demoVideo?.poster, '/assets/projects/songul/poster.jpg');
  assert.equal(vacancy?.demoVideo?.src, '/assets/projects/public-housing/demo.mp4');
  assert.equal(vacancy?.demoVideo?.poster, '/assets/projects/public-housing/poster.jpg');
});

