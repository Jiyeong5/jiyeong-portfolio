export interface PublicationSpreadMeta {
  excerptPage: number;
  totalPages: number;
  originalPdfPage: number;
  printedPagesLabel: string;
  isTwoPageSpread: boolean;
}

export const MIN_VIEWER_ZOOM = 1;
export const MAX_VIEWER_ZOOM = 2.2;
export const VIEWER_ZOOM_STEP = 0.25;

export function clampPage(page: number, totalPages: number): number {
  if (totalPages <= 0) return 1;
  return Math.max(1, Math.min(Math.round(page), totalPages));
}

export function clampZoom(zoom: number): number {
  const clamped = Math.max(MIN_VIEWER_ZOOM, Math.min(MAX_VIEWER_ZOOM, zoom));
  return Math.round(clamped * 100) / 100;
}

/**
 * Maps excerpt page (1..8) of the SonGul PSC White Paper excerpt
 * to the original PDF page (starting at 33) and printed book pages (64–78).
 * Pages 1–7 are full two-page book spreads (64–65 through 76–77);
 * Page 8 is the single closing summary page (p. 78).
 */
export function getPublicationSpreadMeta(
  excerptPage: number,
  totalPages = 8,
  originalStartPdfPage = 33,
  printedStartPage = 64,
  printedEndPage = 78
): PublicationSpreadMeta {
  const safePage = clampPage(excerptPage, totalPages);
  const originalPdfPage = originalStartPdfPage + (safePage - 1);
  const leftPrinted = printedStartPage + (safePage - 1) * 2;
  const rightPrinted = leftPrinted + 1;

  const isTwoPageSpread = rightPrinted <= printedEndPage;
  const printedPagesLabel = isTwoPageSpread
    ? `${leftPrinted}–${rightPrinted}`
    : `${Math.min(leftPrinted, printedEndPage)}`;

  return {
    excerptPage: safePage,
    totalPages,
    originalPdfPage,
    printedPagesLabel,
    isTwoPageSpread,
  };
}
