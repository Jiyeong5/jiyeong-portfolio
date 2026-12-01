import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  X,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useLanguage } from '../context/LanguageContext';
import { ProjectPublication } from '../data/projects';
import {
  clampPage,
  clampZoom,
  getPublicationSpreadMeta,
  MAX_VIEWER_ZOOM,
  MIN_VIEWER_ZOOM,
  VIEWER_ZOOM_STEP,
} from '../utils/publicationViewer';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

// StrictMode-safe module cache: prevents premature worker teardown during dev double-mount
// and avoids re-downloading the 5MB whitepaper PDF when revisiting the page.
const pdfDocumentPromiseCache = new Map<string, Promise<pdfjsLib.PDFDocumentProxy>>();

function loadCachedPdfDocument(url: string): Promise<pdfjsLib.PDFDocumentProxy> {
  const existing = pdfDocumentPromiseCache.get(url);
  if (existing) return existing;

  const promise = pdfjsLib.getDocument({ url }).promise.catch((err) => {
    pdfDocumentPromiseCache.delete(url);
    throw err;
  });
  pdfDocumentPromiseCache.set(url, promise);
  return promise;
}

interface PublicationBookViewerProps {
  publication: ProjectPublication;
}

export function PublicationBookViewer({ publication }: PublicationBookViewerProps) {
  const { locale, t, pick } = useLanguage();
  const d = t.pages.projects.detail;

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(publication.totalPages);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRendering, setIsRendering] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);
  const [pdfFailed, setPdfFailed] = useState(false);
  const [pageDataUrls, setPageDataUrls] = useState<Record<number, string>>({
    1: publication.previewImageUrl,
  });

  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);
  const renderIdRef = useRef(0);

  // Load the PDF document once in the background while Page 1 preview PNG is immediately visible
  useEffect(() => {
    let cancelled = false;
    setPdfFailed(false);

    loadCachedPdfDocument(publication.pdfUrl)
      .then((doc) => {
        if (cancelled) return;
        pdfDocRef.current = doc;
        setTotalPages(doc.numPages);
        setPdfReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setPdfFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [publication.pdfUrl]);

  // Render requested page via PDF.js and cache as crisp data URL
  const renderPageToDataUrl = useCallback(async (pageNum: number) => {
    const doc = pdfDocRef.current;
    if (!doc) return;

    const myRenderId = ++renderIdRef.current;
    setIsRendering(true);

    try {
      const page = await doc.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      // Target crisp high-resolution spread width (~1700px) without blowing up memory
      const targetWidth = Math.min(1700, Math.max(1200, baseViewport.width * 1.5));
      const scale = targetWidth / baseViewport.width;
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      await page.render({
        canvasContext: ctx,
        viewport,
        canvas,
      }).promise;

      if (renderIdRef.current !== myRenderId) return;

      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      setPageDataUrls((prev) => ({ ...prev, [pageNum]: dataUrl }));
    } catch {
      if (renderIdRef.current === myRenderId) {
        setPdfFailed(true);
      }
    } finally {
      if (renderIdRef.current === myRenderId) {
        setIsRendering(false);
      }
    }
  }, []);

  // Trigger PDF.js render when switching to a page not yet cached (Page 1 already uses high-res PNG)
  useEffect(() => {
    if (pageDataUrls[currentPage]) return;
    if (!pdfReady) return;
    renderPageToDataUrl(currentPage);
  }, [currentPage, pdfReady, pageDataUrls, renderPageToDataUrl]);

  const goPrev = useCallback(() => {
    setCurrentPage((p) => clampPage(p - 1, totalPages));
  }, [totalPages]);

  const goNext = useCallback(() => {
    setCurrentPage((p) => clampPage(p + 1, totalPages));
  }, [totalPages]);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => clampZoom(z + VIEWER_ZOOM_STEP));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => clampZoom(z - VIEWER_ZOOM_STEP));
  }, []);

  const handleZoomReset = useCallback(() => {
    setZoom(1);
  }, []);

  // Keyboard navigation in fullscreen modal
  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, goPrev, goNext, handleZoomIn, handleZoomOut]);

  const spreadMeta = getPublicationSpreadMeta(
    currentPage,
    totalPages,
    publication.originalStartPdfPage
  );
  const activeImageSrc = pageDataUrls[currentPage] ?? publication.previewImageUrl;
  const zoomPercent = Math.round(zoom * 100);

  const renderSpreadStage = (fullscreenMode: boolean) => (
    <div
      className={`relative overflow-auto ${
        fullscreenMode
          ? 'flex-1 bg-[#EAE5F5] p-4 sm:p-8'
          : 'rounded-2xl border border-[#211B2C]/10 bg-gradient-to-b from-[#F4F1FA] via-[#EFEAF8] to-[#E8E2F4] p-4 sm:p-8'
      }`}
    >
      <div className="flex min-h-full items-center justify-center">
        {/* Authentic open-book frame: preserves original 2-page spread aspect ratio with zero clipping */}
        <div
          style={{
            width: `${zoomPercent}%`,
            maxWidth: zoom === 1 ? (spreadMeta.isTwoPageSpread ? '960px' : '560px') : 'none',
          }}
          className="relative mx-auto transition-[width] duration-200 ease-out"
        >
          <div className="relative overflow-hidden rounded-lg border border-[#211B2C]/14 bg-white shadow-[0_22px_54px_rgba(33,27,44,0.16),0_4px_14px_rgba(33,27,44,0.08)]">
            <img
              key={currentPage}
              src={activeImageSrc}
              alt={`${pick(publication.title)} — ${d.publicationPrintedPages} ${spreadMeta.printedPagesLabel}`}
              className={`block h-auto w-full object-contain select-none transition-opacity duration-200 ${
                isRendering && !pageDataUrls[currentPage] ? 'opacity-45' : 'opacity-100'
              }`}
            />

            {/* Subtle realistic center spine fold shadow for two-page spreads (pages 1–7) */}
            {spreadMeta.isTwoPageSpread && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2"
                style={{
                  background:
                    'linear-gradient(to right, rgba(33,27,44,0) 0%, rgba(33,27,44,0.07) 42%, rgba(33,27,44,0.16) 50%, rgba(255,255,255,0.22) 56%, rgba(33,27,44,0) 100%)',
                }}
              />
            )}

            {/* Loading indicator when switching to an uncached page */}
            {isRendering && !pageDataUrls[currentPage] && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
                <span className="rounded-lg bg-[#211B2C] px-3.5 py-2 text-xs font-medium text-white shadow-sm">
                  {d.publicationLoadingPage}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderControlsBar = (fullscreenMode: boolean) => (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#211B2C]/10 bg-white px-3.5 py-2.5 sm:px-5">
      {/* Page navigation */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={currentPage <= 1 || pdfFailed}
          aria-label={d.publicationPrevPage}
          className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#211B2C]/14 bg-[#FAF9FC] px-3 text-xs font-medium text-[#211B2C] transition-colors hover:bg-[#F4F1FA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">{d.publicationPrevPage}</span>
        </button>

        <div
          data-testid={fullscreenMode ? 'publication-page-indicator-fs' : 'publication-page-indicator'}
          className="px-2 text-center font-data text-xs text-[#211B2C] tabular-nums"
        >
          <span className="font-semibold text-[#6D4EA6]">
            {spreadMeta.excerptPage} / {spreadMeta.totalPages}
          </span>
          <span className="mx-1.5 text-[#5B526B]/60" aria-hidden="true">·</span>
          <span className="text-[#5B526B]">
            p.{spreadMeta.printedPagesLabel}
          </span>
          <span className="hidden md:inline text-[#5B526B]/80">
            {' '}
            ({d.publicationOriginalPdfPage} {spreadMeta.originalPdfPage})
          </span>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={currentPage >= totalPages || pdfFailed}
          aria-label={d.publicationNextPage}
          className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#211B2C]/14 bg-[#FAF9FC] px-3 text-xs font-medium text-[#211B2C] transition-colors hover:bg-[#F4F1FA] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <span className="hidden sm:inline">{d.publicationNextPage}</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Zoom & Fullscreen controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={zoom <= MIN_VIEWER_ZOOM}
          aria-label={d.zoomOut}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#211B2C]/12 bg-[#FAF9FC] text-[#211B2C] transition-colors hover:bg-[#F4F1FA] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ZoomOut className="h-4 w-4" aria-hidden="true" />
        </button>

        <span
          data-testid={fullscreenMode ? 'publication-zoom-level-fs' : 'publication-zoom-level'}
          className="min-w-[48px] text-center font-data text-xs font-medium text-[#211B2C] tabular-nums"
        >
          {zoomPercent}%
        </span>

        <button
          type="button"
          onClick={handleZoomIn}
          disabled={zoom >= MAX_VIEWER_ZOOM}
          aria-label={d.zoomIn}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#211B2C]/12 bg-[#FAF9FC] text-[#211B2C] transition-colors hover:bg-[#F4F1FA] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </button>

        {zoom !== 1 && (
          <button
            type="button"
            onClick={handleZoomReset}
            aria-label={d.zoomReset}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#211B2C]/12 bg-[#FAF9FC] text-[#211B2C] transition-colors hover:bg-[#F4F1FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsFullscreen(!fullscreenMode)}
          aria-label={fullscreenMode ? d.publicationExitFullscreen : d.publicationFullscreen}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#211B2C]/14 bg-[#F4F1FA] px-3 text-xs font-medium text-[#211B2C] transition-colors hover:bg-[#E5DAFA]/70 whitespace-nowrap"
        >
          {fullscreenMode ? (
            <>
              <Minimize2 className="h-3.5 w-3.5 text-[#6D4EA6]" aria-hidden="true" />
              <span className="hidden sm:inline">{d.publicationExitFullscreen}</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5 text-[#6D4EA6]" aria-hidden="true" />
              <span className="hidden sm:inline">{d.publicationFullscreen}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <section
      aria-labelledby="publication-viewer-heading"
      data-testid="publication-book-viewer"
      className="rounded-3xl border border-[#211B2C]/10 bg-white p-6 shadow-[0_14px_40px_rgba(33,27,44,0.06)] sm:p-8 space-y-6"
    >
      {/* Header & Official Publication Metadata */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#6D4EA6]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{d.publicationKicker}</span>
          </p>
          <h2
            id="publication-viewer-heading"
            className="mt-2 font-editorial text-2xl font-medium text-[#211B2C] sm:text-3xl"
          >
            {pick(publication.title)}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B526B]">
            {pick(publication.description)}
          </p>
        </div>

        {/* Direct PDF Actions (Open New Tab & Download) */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="publication-open-pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#211B2C]/15 bg-white px-4 py-2.5 text-xs font-medium text-[#211B2C] transition-colors hover:bg-[#F4F1FA] whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#6D4EA6]" aria-hidden="true" />
            <span>{d.openNewTab}</span>
          </a>
          <a
            href={publication.pdfUrl}
            download={publication.downloadName}
            data-testid="publication-download-pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#211B2C] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#352B49] whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{d.downloadPdf}</span>
          </a>
        </div>
      </div>

      {/* Publication Metadata Strip (clean unboxed grid, no pills) */}
      <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-[#211B2C]/8 bg-[#FAF9FC] p-5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
        <div>
          <dt className="text-[#5B526B]">{d.publicationBookLabel}</dt>
          <dd className="mt-1 font-medium text-[#211B2C]">{pick(publication.title)}</dd>
        </div>
        <div>
          <dt className="text-[#5B526B]">{d.publicationProjectLabel}</dt>
          <dd className="mt-1 font-medium text-[#211B2C]">{pick(publication.projectTitle)}</dd>
        </div>
        <div>
          <dt className="text-[#5B526B]">{d.publicationAwardLabel}</dt>
          <dd className="mt-1 font-medium text-[#6D4EA6]">{pick(publication.awardCategory)}</dd>
        </div>
        <div>
          <dt className="text-[#5B526B]">{d.publicationLocationLabel}</dt>
          <dd className="mt-1 font-data text-[#211B2C]">{pick(publication.locationLabel)}</dd>
        </div>
      </dl>

      {/* Interactive Book Spread Stage */}
      <div className="space-y-3">
        {renderControlsBar(false)}
        {renderSpreadStage(false)}

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B526B]">
          <span>{d.publicationSpreadHint}</span>
          {publication.koreanOnly && locale !== 'ko' && (
            <span className="font-medium text-[#6D4EA6]">{d.koreanDocumentLabel}</span>
          )}
        </div>
      </div>

      {/* Fullscreen Interactive Booklet Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pick(publication.title)}
          className="fixed inset-0 z-50 flex flex-col bg-[#120D1C]/92 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#171123] px-4 py-3 text-white sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-editorial text-lg font-medium text-white">
                {pick(publication.title)}
              </p>
              <p className="font-data text-xs text-[#E5DAFA]/80">
                {d.publicationPageIndicator} {spreadMeta.excerptPage} / {spreadMeta.totalPages} · p.
                {spreadMeta.printedPagesLabel}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={publication.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{d.openNewTab}</span>
              </a>
              <a
                href={publication.pdfUrl}
                download={publication.downloadName}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#6D4EA6] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#7D5DB8] transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{d.downloadPdf}</span>
              </a>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label={d.closeModal}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {renderSpreadStage(true)}

          <div className="border-t border-[#211B2C]/10 bg-[#FAF9FC] p-3 sm:px-6">
            <div className="mx-auto max-w-[1040px]">{renderControlsBar(true)}</div>
          </div>
        </div>
      )}
    </section>
  );
}
