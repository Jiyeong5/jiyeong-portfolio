import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeMetricFrame,
  computeStaggeredProgress,
  easeOutQuart,
  formatMetricValue,
} from './countUp';
import { GROWTH_METRICS } from '../data/profile';

test('easeOutQuart stays within [0, 1] and is monotonically increasing', () => {
  assert.equal(easeOutQuart(-0.5), 0);
  assert.equal(easeOutQuart(0), 0);
  assert.equal(easeOutQuart(1), 1);
  assert.equal(easeOutQuart(1.5), 1);

  let prev = 0;
  for (let i = 1; i <= 20; i++) {
    const val = easeOutQuart(i / 20);
    assert.ok(val >= prev, `expected ${val} >= ${prev}`);
    assert.ok(val <= 1);
    prev = val;
  }
});

test('computeStaggeredProgress respects start delay and duration boundaries', () => {
  assert.equal(computeStaggeredProgress(0, 140, 1200), 0);
  assert.equal(computeStaggeredProgress(140, 140, 1200), 0);
  assert.equal(computeStaggeredProgress(740, 140, 1200), 0.5);
  assert.equal(computeStaggeredProgress(1340, 140, 1200), 1);
  assert.equal(computeStaggeredProgress(2000, 140, 1200), 1);
});

test('computeMetricFrame formats decimal and integer milestones accurately', () => {
  assert.equal(computeMetricFrame(0, 4.42, 0, 2), '0.00');
  assert.equal(computeMetricFrame(0, 4.42, 1, 2), '4.42');
  assert.equal(computeMetricFrame(0, 99.2, 0, 2), '0.00');
  assert.equal(computeMetricFrame(0, 99.2, 1, 2), '99.20');
  assert.equal(computeMetricFrame(0, 103, 0, 0), '0');
  assert.equal(computeMetricFrame(0, 103, 1, 0), '103');
  assert.equal(computeMetricFrame(0, 880, 1, 0), '880');

  // Mid-animation value for 4.42 must strictly have 2 decimal places
  const midGpa = computeMetricFrame(0, 4.42, 0.5, 2);
  assert.match(midGpa, /^\d+\.\d{2}$/);
  assert.ok(Number(midGpa) > 0 && Number(midGpa) < 4.42);
});

test('GROWTH_METRICS contains all 8 updated milestones and valid animation targets', () => {
  assert.equal(GROWTH_METRICS.length, 8);
  for (const m of GROWTH_METRICS) {
    assert.equal(formatMetricValue(m.numericTarget, m.decimals), m.value);
    assert.ok(m.durationMs >= 1000 && m.durationMs <= 1600);
  }
  assert.equal(GROWTH_METRICS[0].label.ko, '평점평균');
  assert.equal(
    GROWTH_METRICS[0].description?.ko,
    '부산외국어대학교 · 2024.03–2028.02 졸업 예정'
  );
  assert.equal(GROWTH_METRICS[2].label.ko, '취득학점');
  assert.equal(
    GROWTH_METRICS[3].description?.ko,
    '제1전공 전자인공지능융합학과 외 2개 복수전공'
  );
  assert.equal(GROWTH_METRICS[4].label.ko, '개 프로젝트 참여');
  assert.equal(
    GROWTH_METRICS[7].description?.ko,
    '이공계열 학비감면 및 생활비성 IT인재 장학금 수혜'
  );
});
