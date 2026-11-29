import test from 'node:test';
import assert from 'node:assert/strict';
import { HONORS, SELECTED_EXPERIENCES } from '../data/experiences';
import { buildArchiveEntries } from '../data/archive';
import {
  formatActivityNumber,
  getSharingKnowledgeActivities,
  hasUniqueIds,
  resolveVideoPresentation,
  shouldShowKoreanOriginalNote,
} from './sharingKnowledge';

test('getSharingKnowledgeActivities returns TA (01) and Mentoring (02) in order from single source', () => {
  const activities = getSharingKnowledgeActivities(SELECTED_EXPERIENCES);
  assert.equal(activities.length, 2);
  assert.equal(activities[0].id, 'exp-ta');
  assert.equal(activities[1].id, 'exp-mentor');

  // Activity 01 must NOT carry fake photos, video, or award buttons
  assert.equal(activities[0].video, undefined);
  assert.equal(activities[0].awards, undefined);
  assert.equal(activities[0].publicPdf, undefined);

  // Activity 02 carries reflection, quote, video, 2 awards, and sanitized public PDF
  assert.equal(activities[1].reflection?.paragraphs.ko.length, 3);
  assert.equal(activities[1].reflection?.paragraphs.en.length, 3);
  assert.equal(activities[1].reflection?.paragraphs.zh.length, 3);
  assert.equal(activities[1].awards?.length, 2);
  assert.equal(activities[1].publicPdf?.url, '/assets/experiences/mentoring/awards-public.pdf');
});

test('resolveVideoPresentation respects isPublic flag cleanly', () => {
  const mentor = SELECTED_EXPERIENCES.find((e) => e.id === 'exp-mentor')!;

  const publicState = resolveVideoPresentation(mentor.video);
  assert.equal(publicState.mode, 'playable');
  if (publicState.mode === 'playable') {
    assert.equal(publicState.src, '/assets/experiences/mentoring/demo.mp4');
    assert.equal(publicState.poster, '/assets/experiences/mentoring/video-thumbnail.webp');
  }

  const privateState = resolveVideoPresentation({
    ...mentor.video!,
    isPublic: false,
  });
  assert.equal(privateState.mode, 'private-notice');

  const missingSrcState = resolveVideoPresentation({
    ...mentor.video!,
    isPublic: true,
    src: '   ',
  });
  assert.equal(missingSrcState.mode, 'private-notice');

  assert.equal(resolveVideoPresentation(undefined).mode, 'none');
});

test('shouldShowKoreanOriginalNote enables notice only for EN/ZH on Korean-only materials', () => {
  assert.equal(shouldShowKoreanOriginalNote('ko', true), false);
  assert.equal(shouldShowKoreanOriginalNote('en', true), true);
  assert.equal(shouldShowKoreanOriginalNote('zh', true), true);
  assert.equal(shouldShowKoreanOriginalNote('en', false), false);
});

test('formatActivityNumber produces 2-digit editorial numbering', () => {
  assert.equal(formatActivityNumber(0), '01');
  assert.equal(formatActivityNumber(1), '02');
  assert.equal(formatActivityNumber(9), '10');
});

test('HONORS and Archive contain both distinct mentoring awards with zero duplicates', () => {
  assert.equal(hasUniqueIds(SELECTED_EXPERIENCES), true);
  assert.equal(hasUniqueIds(HONORS), true);

  const dongnae = HONORS.find((h) => h.id === 'hon-mentor-dongnae');
  const bufs = HONORS.find((h) => h.id === 'hon-mentor-bufs');
  assert.ok(dongnae, 'Dongnae Scholarship Foundation award must exist in HONORS');
  assert.ok(bufs, 'BUFS Outstanding Mentor award must exist in HONORS');
  assert.equal(dongnae.date, '2026.06.13');
  assert.equal(bufs.date, '2026.06.13');
  assert.equal(
    HONORS.filter((h) => h.id === 'hon-mentor').length,
    0,
    'Legacy single hon-mentor entry must be replaced without duplication'
  );

  const archiveEntries = buildArchiveEntries();
  assert.equal(hasUniqueIds(archiveEntries), true);
  assert.ok(archiveEntries.some((a) => a.id === 'arch-exp-exp-ta'));
  assert.ok(archiveEntries.some((a) => a.id === 'arch-exp-exp-mentor'));
  assert.ok(archiveEntries.some((a) => a.id === 'arch-hon-hon-mentor-dongnae'));
  assert.ok(archiveEntries.some((a) => a.id === 'arch-hon-hon-mentor-bufs'));
});
