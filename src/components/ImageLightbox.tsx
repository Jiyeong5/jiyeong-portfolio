import { useEffect, useState } from 'react';
import { Download, ExternalLink, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  originalPdfUrl?: string;
  downloadFileName?: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.75;
const ZOOM_STEP = 0.35;

export function ImageLightbox({
  isOpen,
  onClose,
  src,
  alt,
  title,
  subtitle,
  originalPdfUrl,
  downloadFileName,
}: ImageLightboxProps) {
  const { t } = useLanguage();
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    setZoom(1);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === '+' || event.key === '=') {
        setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
      } else if (event.key === '-') {
        setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))));
      } else if (event.key === '0') {
        setZoom(1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const zoomPercent = Math.round(zoom * 100);
  const handleZoomIn = () =>
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () =>
    setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))));
  const handleReset = () => setZoom(1);

  const d = t.pages.projects.detail;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex flex-col bg-[#120D1C]/92 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Top Control Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#171123]/95 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate font-editorial text-lg font-medium text-white sm:text-xl">
            {title}
          </p>
          {subtitle && (
            <p className="truncate text-xs text-white/65">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              aria-label={d.zoomOut}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-white/90 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[3.25rem] text-center font-data text-xs text-white/85">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              aria-label={d.zoomIn}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-white/90 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={zoom === 1}
              aria-label={d.zoomReset}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-white/90 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          {originalPdfUrl && (
            <>
              <a
                href={originalPdfUrl}
                download={downloadFileName}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white hover:bg-white/20 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{d.downloadPdf}</span>
              </a>
              <a
                href={originalPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/15 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{d.openNewTab}</span>
              </a>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={d.closeModal}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Zoom Viewport */}
      <div
        className="flex-1 overflow-auto p-4 sm:p-8"
        onClick={onClose}
      >
        <div className="flex min-h-full min-w-full items-center justify-center">
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-2xl bg-white p-3 shadow-2xl sm:p-5 transition-all duration-200"
            style={{
              width: zoom === 1 ? 'min(100%, 1180px)' : `${Math.round(zoom * 100)}%`,
              maxWidth: zoom === 1 ? '1180px' : 'none',
            }}
          >
            <img
              src={src}
              alt={alt}
              className="mx-auto block h-auto w-full max-h-[82vh] object-contain"
              style={zoom > 1 ? { maxHeight: 'none' } : undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
