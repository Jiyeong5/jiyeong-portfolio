import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_META,
  CREDIT_TRACKER_ROWS,
  CUMULATIVE_CREDITS_SERIES,
  SEMESTER_RECORDS,
} from '../data/academics';
import {
  computeCreditRow,
  computePriorAuditProgress,
  filterCreditRows,
  getRegularSemesters,
  sumEarnedCredits,
} from './academicsCalc';

test('credit tracker rows sum to exactly 103 confirmed earned credits', () => {
  assert.equal(CREDIT_TRACKER_ROWS.length, 13);
  assert.equal(sumEarnedCredits(CREDIT_TRACKER_ROWS), 103);
  assert.equal(
    SEMESTER_RECORDS.reduce((acc, s) => acc + s.credits, 0),
    103
  );
});

test('prior audit progress calculates 85.8% from 103 / 120 without adding pending credits', () => {
  assert.equal(
    computePriorAuditProgress(
      ACADEMIC_META.confirmedEarnedCredits,
      ACADEMIC_META.priorAuditTotalThreshold
    ),
    85.8
  );
});

test('computeCreditRow handles null required threshold as N/A rather than 0', () => {
  const majorExp = CREDIT_TRACKER_ROWS.find((r) => r.id === 'major-exp')!;
  const computed = computeCreditRow(majorExp);
  assert.equal(computed.remaining, null);
  assert.equal(computed.progress, null);
  assert.equal(computed.status, 'reference');
});

test('computeCreditRow calculates remaining and progress for major rows accurately', () => {
  const primary = CREDIT_TRACKER_ROWS.find((r) => r.id === 'primary-major')!;
  const computedPrimary = computeCreditRow(primary);
  assert.equal(computedPrimary.remaining, 6);
  assert.equal(Math.round(computedPrimary.progress! * 10) / 10, 83.3);
  assert.equal(computedPrimary.status, 'inProgress');

  const chinese = CREDIT_TRACKER_ROWS.find((r) => r.id === 'double-major')!;
  const computedChinese = computeCreditRow(chinese);
  assert.equal(computedChinese.remaining, 14);
  assert.equal(computedChinese.status, 'inProgress');
});

test('filterCreditRows returns expected subsets for unmet, major, and general', () => {
  const computed = CREDIT_TRACKER_ROWS.map(computeCreditRow);
  assert.equal(filterCreditRows(computed, 'all').length, 13);
  assert.equal(filterCreditRows(computed, 'unmet').length, 2);
  assert.equal(filterCreditRows(computed, 'major').length, 2);
  assert.equal(filterCreditRows(computed, 'general').length, 8);
});

test('regular semester GPA trend uses exactly five regular semesters and cumulative series matches spec', () => {
  const regular = getRegularSemesters(SEMESTER_RECORDS);
  assert.equal(regular.length, 5);
  assert.deepEqual(
    regular.map((r) => r.gpa),
    [4.31, 4.5, 4.36, 4.4, 4.5]
  );
  assert.deepEqual(
    CUMULATIVE_CREDITS_SERIES.map((p) => p.credits),
    [34, 55.5, 75, 99, 103]
  );
});
