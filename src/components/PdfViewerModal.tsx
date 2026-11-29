import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PdfViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fileUrl: string;
  downloadName: string;
  pages: number;
  koreanOnly?: boolean;
}

export function PdfViewerModal({
  isOpen,
  onClose,
  title,
  fileUrl,
  downloadName,
  pages,
  koreanOnly,
}: PdfViewerModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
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

  const d = t.pages.projects.detail;
  const viewerSrc = `${fileUrl}#view=FitH`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120D1C]/88 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-[1160px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#FAF9FC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#211B2C]/10 bg-white px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F1FA] text-[#6D4EA6]">
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate font-editorial text-lg font-medium text-[#211B2C] sm:text-xl">
                {title}
              </h3>
              <p className="flex flex-wrap items-center gap-x-2 text-xs text-[#5B526B]">
                <span className="font-data">
                  PDF · {pages} {d.pagesUnit}
                </span>
                {koreanOnly && locale !== 'ko' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6D4EA6] font-medium">{d.koreanDocumentLabel}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={fileUrl}
              download={downloadName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#211B2C] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#352B49] transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{d.downloadPdf}</span>
            </a>
            <a
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#211B2C]/15 bg-white px-3.5 py-2 text-xs font-medium text-[#211B2C] hover:bg-[#F4F1FA] transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{d.openNewTab}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={d.closeModal}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#211B2C]/12 bg-white text-[#211B2C] hover:bg-[#F4F1FA] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-[#EAE6F3]">
          <iframe
            src={viewerSrc}
            title={title}
            className="h-full w-full border-0"
          />
        </div>

        {/* Graceful Fallback Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#211B2C]/10 bg-white px-4 py-2.5 text-xs text-[#5B526B] sm:px-6">
          <span>{d.pdfFallbackNote}</span>
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#6D4EA6] hover:text-[#211B2C] transition-colors"
          >
            <span>{d.openNewTab}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
