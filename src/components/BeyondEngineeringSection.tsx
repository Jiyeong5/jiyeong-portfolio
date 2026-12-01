import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Award,
  ChevronDown,
  Download,
  Eye,
  Lock,
  Play,
  ShieldCheck,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BEYOND_ENGINEERING } from '../data/profile';
import {
  ExperienceAwardItem,
  ExperienceItem,
  ExperiencePublicPdf,
  SELECTED_EXPERIENCES,
  toLocalizedExperienceDate,
} from '../data/experiences';
import {
  formatActivityNumber,
  getSharingKnowledgeActivities,
  resolveVideoPresentation,
  shouldShowKoreanOriginalNote,
} from '../utils/sharingKnowledge';
import { ImageLightbox } from './ImageLightbox';
import { PdfViewerModal } from './PdfViewerModal';

interface ActivityVideoBlockProps {
  activity: ExperienceItem;
  isParentOpen: boolean;
}

function ActivityVideoBlock({ activity, isParentOpen }: ActivityVideoBlockProps) {
  const { locale, t, pick } = useLanguage();
  const [isActivated, setIsActivated] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const video = activity.video;
  const videoState = resolveVideoPresentation(video);

  // Stop & reset video playback cleanly if the parent accordion collapses
  useEffect(() => {
    if (!isParentOpen && isActivated) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      setIsActivated(false);
    }
  }, [isParentOpen, isActivated]);

  // Start playback immediately upon explicit user click (autoplay attribute remains false)
  useEffect(() => {
    if (!isActivated || !videoRef.current) return;
    const playPromise = videoRef.current.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // User can use native controls if browser policy restricts programmatic start
      });
    }
  }, [isActivated]);

  if (videoState.mode === 'none' || !video) return null;

  const s = t.beyondEngineering.sharing;
  const videoTitle = pick(video.title);
  const showKoreanNote = shouldShowKoreanOriginalNote(locale, video.koreanOriginalOnly);

  return (
    <div className="border-t border-[#211B2C]/8 pt-6 space-y-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D4EA6]">
            {s.videoKicker}
          </p>
          <h5 className="mt-1 font-editorial text-xl font-medium text-[#211B2C]">
            {videoTitle}
          </h5>
        </div>
        {showKoreanNote && (
          <span className="text-[11px] font-medium text-[#6D4EA6]">
            {s.videoKoreanNote}
          </span>
        )}
      </div>

      {videoState.mode === 'private-notice' ? (
        <div
          data-testid="mentoring-video-private"
          className="flex items-start gap-3.5 rounded-xl border border-[#211B2C]/10 bg-[#FAF9FC] p-5"
        >
          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1ECFA] text-[#6D4EA6]">
            <Lock className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-[#211B2C]">{s.videoPrivateTitle}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#5B526B]">{s.videoPrivateDesc}</p>
          </div>
        </div>
      ) : (
        <div
          data-testid="mentoring-video-stage"
          className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#211B2C]/10 bg-[#171224] shadow-[0_8px_24px_rgba(33,27,44,0.08)]"
        >
          {!isActivated ? (
            <button
              type="button"
              onClick={() => setIsActivated(true)}
              aria-label={`${s.videoPlayLabel}: ${videoTitle}`}
              className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9273C9]"
            >
              <img
                src={videoState.poster}
                alt={videoTitle}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#161022]/55 via-[#161022]/15 to-transparent transition-opacity duration-300 group-hover:from-[#161022]/65"
                aria-hidden="true"
              />

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/45 bg-[#211B2C]/78 text-white shadow-[0_12px_30px_rgba(18,12,30,0.45)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#6D4EA6]/92 motion-reduce:transition-none">
                  <Play className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6 fill-current" />
                </span>
              </div>

              {/* Restrained Bottom-Right Play Hint (no duplicate title overlap on slide art) */}
              <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#171224]/82 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-white backdrop-blur-sm shadow-sm">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>{s.videoClickToPlay}</span>
                </span>
              </div>
            </button>
          ) : (
            <video
              ref={videoRef}
              controls
              playsInline
              preload="metadata"
              poster={videoState.poster}
              aria-label={videoTitle}
              className="h-full w-full bg-black object-contain"
            >
              <source src={videoState.src} type="video/mp4" />
            </video>
          )}
        </div>
      )}
    </div>
  );
}

interface SharingActivityCardProps {
  activity: ExperienceItem;
  index: number;
  isParentOpen: boolean;
  onSelectAward: (award: ExperienceAwardItem, pdf?: ExperiencePublicPdf) => void;
  onOpenPdf: (pdf: ExperiencePublicPdf) => void;
}

function SharingActivityCard({
  activity,
  index,
  isParentOpen,
  onSelectAward,
  onOpenPdf,
}: SharingActivityCardProps) {
  const { locale, t, pick } = useLanguage();
  const s = t.beyondEngineering.sharing;
  const activityNum = formatActivityNumber(index);

  const orgLabel =
    activity.organizationLabelType === 'host' ? s.hostLabel : s.affiliationLabel;

  const hasAwards = Boolean(activity.awards && activity.awards.length > 0);
  const showAwardsKoreanNote = shouldShowKoreanOriginalNote(
    locale,
    activity.awards?.some((a) => a.koreanOriginalOnly) || activity.publicPdf?.koreanOriginalOnly
  );

  return (
    <article
      data-testid={`sharing-activity-${activity.id}`}
      className="rounded-2xl border border-[#211B2C]/10 bg-white p-5 sm:p-7 shadow-[0_8px_26px_rgba(33,27,44,0.04)] space-y-6"
    >
      {/* Header: Activity Number, Period, Title */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-data text-xs font-medium tracking-[0.14em] text-[#6D4EA6]">
            {s.activityPrefix} {activityNum}
          </span>
          <span className="font-data text-xs text-[#5B526B]">
            {pick(toLocalizedExperienceDate(activity.date))}
          </span>
        </div>

        <h4 className="mt-2 font-editorial text-2xl sm:text-[1.68rem] font-medium leading-snug text-[#211B2C]">
          {pick(activity.title)}
        </h4>
      </div>

      {/* Structured Metadata */}
      <dl
        className={`grid grid-cols-1 gap-x-6 gap-y-3 border-y border-[#211B2C]/8 py-4 ${
          !activity.keyActivities && activity.organization && activity.program && activity.role
            ? 'sm:grid-cols-3'
            : 'sm:grid-cols-2'
        }`}
      >
        {activity.organization && (
          <div>
            <dt className="text-[11px] font-medium tracking-wider text-[#6D4EA6]">
              {orgLabel}
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-[#211B2C]">
              {pick(activity.organization)}
            </dd>
          </div>
        )}
        {activity.program && (
          <div>
            <dt className="text-[11px] font-medium tracking-wider text-[#6D4EA6]">
              {s.programLabel}
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-[#211B2C]">
              {pick(activity.program)}
            </dd>
          </div>
        )}
        {activity.role && (
          <div>
            <dt className="text-[11px] font-medium tracking-wider text-[#6D4EA6]">
              {s.roleLabel}
            </dt>
            <dd className="mt-0.5 text-sm font-medium text-[#211B2C]">
              {pick(activity.role)}
            </dd>
          </div>
        )}
        {activity.keyActivities && (
          <div className="sm:col-span-2">
            <dt className="text-[11px] font-medium tracking-wider text-[#6D4EA6]">
              {s.keyActivitiesLabel}
            </dt>
            <dd className="mt-0.5 text-sm leading-relaxed text-[#4A4258]">
              {pick(activity.keyActivities)}
            </dd>
          </div>
        )}
      </dl>

      {/* Highlighted Achievements (Mentoring awards) */}
      {activity.achievements && activity.achievements.length > 0 && (
        <div className="rounded-xl border border-[#6D4EA6]/18 bg-[#F6F3FC]/90 px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D4EA6]">
            {s.achievementsLabel}
          </p>
          <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {activity.achievements.map((achievement, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm font-medium text-[#211B2C]"
              >
                <Award
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4EA6]"
                  aria-hidden="true"
                />
                <span>{pick(achievement)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Standard Activity Description (e.g., Activity 01 TA) */}
      {activity.fullDescription && (
        <p className="text-[15px] leading-[1.82] text-[#4A4258]">
          {pick(activity.fullDescription)}
        </p>
      )}

      {/* Mentoring Reflection & Highlighted Quote */}
      {activity.reflection && (
        <div className="border-t border-[#211B2C]/8 pt-6 space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D4EA6]">
              {s.reflectionKicker}
            </p>
            <h5 className="mt-1 font-editorial text-xl sm:text-[1.4rem] font-medium text-[#211B2C]">
              {pick(activity.reflection.heading)}
            </h5>
          </div>

          <div className="space-y-3.5 text-[15px] leading-[1.82] text-[#4A4258]">
            {activity.reflection.paragraphs[locale].map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>

          <blockquote
            data-testid="mentoring-reflection-quote"
            className="mt-5 rounded-r-xl border-l-2 border-[#7E5BC2] bg-[#F5F1FC] px-5 py-4 sm:px-6 sm:py-5"
          >
            <p className="font-editorial text-lg sm:text-[1.22rem] font-medium leading-relaxed text-[#241B35]">
              “{pick(activity.reflection.quote)}”
            </p>
          </blockquote>
        </div>
      )}

      {/* Presentation Video (controlled by isPublic flag) */}
      <ActivityVideoBlock activity={activity} isParentOpen={isParentOpen} />

      {/* Awards Previews & Sanitized Public PDF */}
      {hasAwards && activity.awards && (
        <div className="border-t border-[#211B2C]/8 pt-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D4EA6]">
                {s.awardsKicker}
              </p>
              <h5 className="mt-1 font-editorial text-xl font-medium text-[#211B2C]">
                {s.awardsTitle}
              </h5>
            </div>
            {showAwardsKoreanNote && (
              <span className="text-[11px] font-medium text-[#6D4EA6]">
                {s.awardsKoreanNote}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {activity.awards.map((award) => {
              const awardTitle = pick(award.title);
              const awardIssuer = pick(award.issuer);
              return (
                <button
                  key={award.id}
                  type="button"
                  onClick={() => onSelectAward(award, activity.publicPdf)}
                  aria-label={`${awardTitle} (${awardIssuer}) — ${s.awardZoomHint}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#211B2C]/10 bg-[#FAF9FC] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9273C9]/55 hover:shadow-[0_10px_24px_rgba(33,27,44,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] cursor-pointer"
                >
                  <div className="relative flex w-full items-center justify-center border-b border-[#211B2C]/8 bg-[#F4F1FA]/85 p-3.5 sm:p-4">
                    <div className="aspect-[210/297] w-full max-w-[200px] overflow-hidden rounded-md border border-[#211B2C]/10 bg-white shadow-sm">
                      <img
                        src={award.previewImage}
                        alt={`${awardTitle} — ${awardIssuer}`}
                        loading="lazy"
                        className="h-full w-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#211B2C]/82 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#6D4EA6]">
                      <ZoomIn className="h-3 w-3" />
                      <span>{s.awardZoomHint}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between bg-white p-4">
                    <div>
                      <p className="font-editorial text-lg font-medium text-[#211B2C] group-hover:text-[#6D4EA6] transition-colors">
                        {awardTitle}
                      </p>
                      <p className="mt-1 text-xs text-[#5B526B]">{awardIssuer}</p>
                    </div>
                    <p className="mt-2.5 font-data text-[11px] text-[#6D4EA6]">
                      {s.awardDateLabel} · {award.date}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {activity.publicPdf && (
            <div className="rounded-xl border border-[#211B2C]/8 bg-[#FAF9FC] p-4 space-y-3">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenPdf(activity.publicPdf!)}
                  className="inline-flex flex-1 min-w-[180px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#211B2C] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#352B49]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{s.viewPublicPdf}</span>
                </button>
                <a
                  href={activity.publicPdf.url}
                  download={activity.publicPdf.downloadName}
                  className="inline-flex flex-1 min-w-[180px] items-center justify-center gap-2 rounded-lg border border-[#211B2C]/14 bg-white px-4 py-2.5 text-xs font-medium text-[#211B2C] transition-colors hover:bg-[#F4F1FA]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{s.downloadPublicPdf}</span>
                </a>
              </div>
              <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-[#5B526B]">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6D4EA6]" aria-hidden="true" />
                <span>{s.publicPdfPrivacyNote}</span>
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function BeyondEngineeringSection() {
  const { locale, t, pick } = useLanguage();
  const location = useLocation();
  const [openAccordion, setOpenAccordion] = useState<string>(
    location.hash === '#beyond-engineering-sharing' ? 'sharing' : BEYOND_ENGINEERING[0].id
  );
  const [lightboxState, setLightboxState] = useState<{
    award: ExperienceAwardItem;
    pdf?: ExperiencePublicPdf;
  } | null>(null);
  const [activePdf, setActivePdf] = useState<ExperiencePublicPdf | null>(null);

  const sharingActivities = useMemo(
    () => getSharingKnowledgeActivities(SELECTED_EXPERIENCES),
    []
  );

  // Support deep-linking directly to the "배움을 나누다" accordion from /experiences
  useEffect(() => {
    if (location.hash !== '#beyond-engineering-sharing') return;
    setOpenAccordion('sharing');
    const rafId = window.requestAnimationFrame(() => {
      const el = document.getElementById('beyond-engineering');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [location.hash]);

  const s = t.beyondEngineering.sharing;

  return (
    <section
      id="beyond-engineering"
      aria-labelledby="beyond-eng-heading"
      className="py-20 sm:py-28 bg-[#FAF9FC]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
              {t.beyondEngineering.kicker}
            </p>
            <h2
              id="beyond-eng-heading"
              className="mt-3 font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#211B2C]"
            >
              {t.beyondEngineering.headingLead}{' '}
              <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                {t.beyondEngineering.headingEmphasis}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5B526B]">
              {t.beyondEngineering.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#211B2C]/10 border-y border-[#211B2C]/10">
            {BEYOND_ENGINEERING.map((item) => {
              const isOpen = openAccordion === item.id;
              const panelId = `beyond-eng-panel-${item.id}`;
              const isSharing = item.id === 'sharing';

              return (
                <div key={item.id} id={isSharing ? 'beyond-engineering-sharing' : undefined}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] rounded"
                  >
                    <span className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-[#211B2C]">
                      {pick(item.title)}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6D4EA6] transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className={`overflow-hidden ${isOpen ? 'visible' : 'invisible'}`}>
                      {isSharing ? (
                        <div className="pb-8 pt-1 space-y-6">
                          <p className="pr-4 text-[15px] leading-relaxed text-[#5B526B]">
                            {pick(item.description)}
                          </p>
                          <div className="space-y-6">
                            {sharingActivities.map((activity, idx) => (
                              <SharingActivityCard
                                key={activity.id}
                                activity={activity}
                                index={idx}
                                isParentOpen={isOpen}
                                onSelectAward={(award, pdf) =>
                                  setLightboxState({ award, pdf })
                                }
                                onOpenPdf={(pdf) => setActivePdf(pdf)}
                              />
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="pb-6 pr-8 text-[15px] leading-relaxed text-[#5B526B]">
                          {pick(item.description)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Award Certificate Zoom Lightbox */}
      {lightboxState && (
        <ImageLightbox
          isOpen={true}
          onClose={() => setLightboxState(null)}
          src={lightboxState.award.previewImage}
          alt={`${pick(lightboxState.award.title)} — ${pick(lightboxState.award.issuer)}`}
          title={pick(lightboxState.award.title)}
          subtitle={
            shouldShowKoreanOriginalNote(locale, lightboxState.award.koreanOriginalOnly)
              ? `${pick(lightboxState.award.issuer)} · ${lightboxState.award.date} · ${s.awardsKoreanNote}`
              : `${pick(lightboxState.award.issuer)} · ${lightboxState.award.date}`
          }
          originalPdfUrl={lightboxState.pdf?.url}
          downloadFileName={lightboxState.pdf?.downloadName}
        />
      )}

      {/* Sanitized Public Awards PDF Modal Viewer */}
      {activePdf && (
        <PdfViewerModal
          isOpen={true}
          onClose={() => setActivePdf(null)}
          title={pick(activePdf.title)}
          fileUrl={activePdf.url}
          downloadName={activePdf.downloadName}
          pages={activePdf.pages}
          koreanOnly={activePdf.koreanOriginalOnly}
        />
      )}
    </section>
  );
}
