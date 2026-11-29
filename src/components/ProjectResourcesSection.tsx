import { useState } from 'react';
import { Download, ExternalLink, Eye, FileText, ZoomIn } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectPdfResource } from '../data/projects';
import { PdfViewerModal } from './PdfViewerModal';
import { ImageLightbox } from './ImageLightbox';

interface ProjectResourcesSectionProps {
  resources: ProjectPdfResource[];
}

export function ProjectResourcesSection({ resources }: ProjectResourcesSectionProps) {
  const { locale, t, pick } = useLanguage();
  const [activePdf, setActivePdf] = useState<ProjectPdfResource | null>(null);
  const [activePoster, setActivePoster] = useState<ProjectPdfResource | null>(null);

  if (!resources || resources.length === 0) return null;

  const d = t.pages.projects.detail;

  return (
    <section
      aria-labelledby="project-resources-heading"
      className="space-y-6"
    >
      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-[#6D4EA6]">
          {d.resourcesKicker}
        </p>
        <h2
          id="project-resources-heading"
          className="mt-2 font-editorial text-2xl font-medium text-[#211B2C] sm:text-3xl"
        >
          {d.resourcesTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B526B]">
          {d.resourcesSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {resources.map((resource) => {
          const title = pick(resource.title);
          const description = pick(resource.description);
          const isLandscape = resource.orientation === 'landscape';

          return (
            <article
              key={resource.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#211B2C]/10 bg-white shadow-[0_10px_28px_rgba(33,27,44,0.05)] transition-colors hover:border-[#9273C9]/50"
            >
              <div>
                {/* Authentic Document First-Page Preview Stage */}
                <button
                  type="button"
                  onClick={() =>
                    resource.zoomableImage
                      ? setActivePoster(resource)
                      : setActivePdf(resource)
                  }
                  aria-label={
                    resource.zoomableImage
                      ? `${title} — ${d.zoomPoster}`
                      : `${title} — ${d.viewDocument}`
                  }
                  className="group relative flex h-56 w-full cursor-pointer items-center justify-center overflow-hidden border-b border-[#211B2C]/8 bg-gradient-to-br from-[#F4F1FA] to-[#ECE7F6] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9273C9] sm:h-60"
                >
                  <div
                    className={`overflow-hidden rounded-lg border border-[#211B2C]/12 bg-white shadow-md transition-transform duration-300 group-hover:scale-[1.03] ${
                      isLandscape
                        ? 'aspect-[16/9] w-full max-w-[260px]'
                        : 'aspect-[210/297] h-full max-h-[208px]'
                    }`}
                  >
                    <img
                      src={resource.previewImage}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-contain bg-white"
                    />
                  </div>

                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-[#211B2C]/85 px-2.5 py-1 text-[11px] font-medium text-white opacity-95 shadow-sm backdrop-blur-sm transition-opacity group-hover:bg-[#6D4EA6]">
                    {resource.zoomableImage ? (
                      <>
                        <ZoomIn className="h-3 w-3" />
                        <span>{d.zoomPoster}</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3 w-3" />
                        <span>{d.viewDocument}</span>
                      </>
                    )}
                  </span>
                </button>

                {/* Document Metadata */}
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-data font-medium text-[#6D4EA6]">
                      <FileText className="h-3.5 w-3.5" />
                      <span>
                        {resource.number} · {resource.format} · {resource.pages} {d.pagesUnit}
                      </span>
                    </span>
                    {resource.koreanOnly && locale !== 'ko' && (
                      <span className="rounded-md bg-[#F4F1FA] px-2 py-0.5 text-[11px] font-medium text-[#6D4EA6]">
                        {d.koreanDocumentLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-editorial text-xl font-medium text-[#211B2C]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B526B]">
                    {description}
                  </p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="border-t border-[#211B2C]/8 bg-[#FAF9FC]/70 p-4 sm:px-6 sm:py-4 space-y-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActivePdf(resource)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#211B2C] px-3 py-2 text-xs font-medium text-white hover:bg-[#352B49] transition-colors whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{d.viewDocument}</span>
                  </button>

                  <a
                    href={resource.fileUrl}
                    download={resource.downloadName}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#211B2C]/14 bg-white px-3 py-2 text-xs font-medium text-[#211B2C] hover:bg-[#F4F1FA] transition-colors whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{d.downloadPdf}</span>
                  </a>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <a
                    href={resource.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#5B526B] hover:text-[#6D4EA6] transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>{d.openNewTab}</span>
                  </a>

                  {resource.zoomableImage && (
                    <button
                      type="button"
                      onClick={() => setActivePoster(resource)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#6D4EA6] hover:text-[#211B2C] transition-colors"
                    >
                      <ZoomIn className="h-3 w-3" />
                      <span>{d.zoomPoster}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* In-Page PDF Viewer Modal */}
      {activePdf && (
        <PdfViewerModal
          isOpen={true}
          onClose={() => setActivePdf(null)}
          title={pick(activePdf.title)}
          fileUrl={activePdf.fileUrl}
          downloadName={activePdf.downloadName}
          pages={activePdf.pages}
          koreanOnly={activePdf.koreanOnly}
        />
      )}

      {/* Zoomable Poster Lightbox */}
      {activePoster && (
        <ImageLightbox
          isOpen={true}
          onClose={() => setActivePoster(null)}
          src={activePoster.previewImage}
          alt={pick(activePoster.title)}
          title={pick(activePoster.title)}
          subtitle={
            activePoster.koreanOnly && locale !== 'ko'
              ? `${activePoster.format} · ${activePoster.pages} ${d.pagesUnit} · ${d.koreanDocumentLabel}`
              : `${activePoster.format} · ${activePoster.pages} ${d.pagesUnit}`
          }
          originalPdfUrl={activePoster.fileUrl}
          downloadFileName={activePoster.downloadName}
        />
      )}
    </section>
  );
}
