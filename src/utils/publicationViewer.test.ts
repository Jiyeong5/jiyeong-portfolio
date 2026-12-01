import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampPage,
  clampZoom,
  getPublicationSpreadMeta,
  MAX_VIEWER_ZOOM,
  MIN_VIEWER_ZOOM,
} from './publicationViewer';

test('getPublicationSpreadMeta maps SonGul excerpt pages 1..8 to PDF 33..40 and printed 64–78', () => {
  const first = getPublicationSpreadMeta(1, 8, 33);
  assert.equal(first.excerptPage, 1);
  assert.equal(first.originalPdfPage, 33);
  assert.equal(first.printedPagesLabel, '64–65');
  assert.equal(first.isTwoPageSpread, true);

  const mid = getPublicationSpreadMeta(4, 8, 33);
  assert.equal(mid.originalPdfPage, 36);
  assert.equal(mid.printedPagesLabel, '70–71');
  assert.equal(mid.isTwoPageSpread, true);

  const last = getPublicationSpreadMeta(8, 8, 33);
  assert.equal(last.excerptPage, 8);
  assert.equal(last.originalPdfPage, 40);
  assert.equal(last.printedPagesLabel, '78');
  assert.equal(last.isTwoPageSpread, false);
});

test('clampPage and clampZoom stay within valid bounds', () => {
  assert.equal(clampPage(0, 8), 1);
  assert.equal(clampPage(99, 8), 8);
  assert.equal(clampPage(3, 8), 3);

  assert.equal(clampZoom(0.5), MIN_VIEWER_ZOOM);
  assert.equal(clampZoom(5), MAX_VIEWER_ZOOM);
  assert.equal(clampZoom(1.25), 1.25);
});
