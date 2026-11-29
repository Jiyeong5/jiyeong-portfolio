import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  Layers,
  ShieldCheck,
  UserCheck,
  Users,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import { GertinButton } from '../components/GertinButton';
import { ImageLightbox } from '../components/ImageLightbox';
import { ProjectResourcesSection } from '../components/ProjectResourcesSection';
import { ProjectVideoPlayer } from '../components/ProjectVideoPlayer';

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { t, pick } = useLanguage();
  const [archLightboxOpen, setArchLightboxOpen] = useState(false);

  const project = PROJECTS.find((p) => p.id === projectId);
  const d = t.pages.projects.detail;

  if (!project) {
    return (
      <div className="mx-auto max-w-[820px] px-5 py-28 text-center">
        <h1 className="font-editorial text-4xl font-medium text-[#211B2C]">
          {d.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm text-[#5B526B]">{d.notFoundDesc}</p>
        <div className="mt-8">
          <GertinButton to="/projects" variant="dark">
            {d.backToList}
          </GertinButton>
        </div>
      </div>
    );
  }

  const hasLinks = Boolean(project.links.github || project.links.demo || project.links.slides);
  const hasSeparatedContributions = Boolean(
    project.teamOutcomes?.length || project.personalContributions?.length
  );
  const related = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <article className="bg-[#FAF9FC] pb-24">
      {/* Header Band (Light Surface -> Official Dark Logo when provided) */}
      <div className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B526B] hover:text-[#211B2C] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{d.backToList}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B526B]">
            <span className="font-semibold text-[#6D4EA6]">{pick(project.category)}</span>
            {project.period && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-data">{project.period}</span>
              </>
            )}
            {project.inDevelopment && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#6D4EA6]">{d.statusInDevelopment}</span>
              </>
            )}
          </div>

          {project.logo ? (
            <div className="mt-5">
              <h1 className="m-0">
                <div
                  data-testid="project-official-logo"
                  className="relative -ml-3 sm:-ml-4 w-[225px] sm:w-[305px] lg:w-[335px] aspect-[1450/580] overflow-hidden"
                >
                  <img
                    src={project.logo.dark}
                    alt={pick(project.title)}
                    className="h-full w-full object-cover scale-[1.2] select-none"
                  />
                </div>
              </h1>
              {project.tagline && (
                <p className="mt-3 max-w-2xl text-base sm:text-lg lg:text-xl font-medium tracking-tight text-[#211B2C]/82">
                  {pick(project.tagline)}
                </p>
              )}
            </div>
          ) : (
            <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
              {pick(project.title)}
            </h1>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 pt-10 space-y-14">
        {/* Top Showcase: Service Demonstration Video OR System Architecture OR Default Visual Plate */}
        {project.demoVideo ? (
          <ProjectVideoPlayer
            src={project.demoVideo.src}
            poster={project.demoVideo.poster}
            title={pick(project.demoVideo.title)}
            description={pick(project.demoVideo.description)}
          />
        ) : project.architecture ? (
          <section
            aria-labelledby="system-architecture-heading"
            className="rounded-3xl border border-[#211B2C]/10 bg-white p-5 shadow-[0_14px_40px_rgba(33,27,44,0.06)] sm:p-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#6D4EA6]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{d.architectureKicker}</span>
                </p>
                <h2
                  id="system-architecture-heading"
                  className="mt-2 font-editorial text-2xl font-medium text-[#211B2C] sm:text-3xl"
                >
                  {d.architectureTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setArchLightboxOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#211B2C]/14 bg-[#FAF9FC] px-3.5 py-2 text-xs font-medium text-[#211B2C] hover:border-[#9273C9] hover:bg-[#F4F1FA] transition-colors"
              >
                <ZoomIn className="h-3.5 w-3.5 text-[#6D4EA6]" />
                <span>{d.clickToEnlarge}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setArchLightboxOpen(true)}
              aria-label={`${pick(project.architecture.caption)} — ${d.clickToEnlarge}`}
              className="group relative mt-6 block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#211B2C]/10 bg-[#F7F4FC] p-3 text-left transition-colors hover:border-[#9273C9]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] sm:p-5"
            >
              <img
                src={project.architecture.image}
                alt={pick(project.architecture.caption)}
                className="mx-auto block h-auto w-full rounded-xl bg-white object-contain shadow-sm"
              />
              <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#211B2C]/85 px-3 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors group-hover:bg-[#6D4EA6]">
                <ZoomIn className="h-3.5 w-3.5" />
                <span>{d.clickToEnlarge}</span>
              </span>
            </button>

            <p className="mt-3 text-xs text-[#5B526B]">{d.architectureZoomHint}</p>

            {/* Accurate Architecture Explanation */}
            <div className="mt-7 border-t border-[#211B2C]/8 pt-7">
              <p className="text-[15px] leading-[1.85] text-[#211B2C]/88">
                {pick(project.architecture.summary)}
              </p>

              <h3 className="mt-7 text-xs font-semibold tracking-[0.14em] text-[#6D4EA6]">
                {d.architectureLayersTitle}
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {project.architecture.stages.map((stage, index) => (
                  <div
                    key={index}
                    className={`rounded-2xl border border-[#211B2C]/8 bg-[#FAF9FC] p-4 sm:p-5 ${
                      index === project.architecture!.stages.length - 1 &&
                      project.architecture!.stages.length % 2 === 1
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <p className="font-data text-xs font-semibold text-[#6D4EA6]">
                      {pick(stage.title)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#211B2C]/85">
                      {pick(stage.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <div>
            <ProjectVisual project={project} aspect="detail" />
            {!project.media && (
              <p className="mt-3 text-xs text-[#5B526B]">{d.visualNote}</p>
            )}
          </div>
        )}

        {/* Main Content & Metadata Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C]">
                {d.overviewTitle}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.8] text-[#211B2C]/88">
                {pick(project.summary)}
              </p>
            </section>

            {/* Conditionally render single Contribution box ONLY when separated team/personal blocks are NOT used */}
            {project.contribution && !hasSeparatedContributions && (
              <section className="rounded-2xl border border-[#211B2C]/8 bg-white p-6 sm:p-7">
                <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                  {d.contributionTitle}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#211B2C]">
                  {pick(project.contribution)}
                </p>
              </section>
            )}

            {/* Conditionally render Recognition ONLY when provided */}
            {project.recognition && (
              <section className="rounded-2xl border border-[#9273C9]/30 bg-[#F4F1FA]/80 p-6 sm:p-7">
                <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                  {d.recognitionTitle}
                </h2>
                <p className="mt-2 text-base font-medium text-[#211B2C]">
                  {pick(project.recognition)}
                </p>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-6">
              <dl className="divide-y divide-[#211B2C]/8 text-sm">
                <div className="py-3 first:pt-0">
                  <dt className="text-xs text-[#5B526B]">{d.categoryLabel}</dt>
                  <dd className="mt-1 font-medium text-[#211B2C]">
                    {pick(project.category)}
                  </dd>
                </div>

                {project.period && (
                  <div className="py-3">
                    <dt className="text-xs text-[#5B526B]">{d.periodLabel}</dt>
                    <dd className="mt-1 font-data text-[#211B2C]">{project.period}</dd>
                  </div>
                )}

                {project.inDevelopment && (
                  <div className="py-3">
                    <dt className="text-xs text-[#5B526B]">{d.statusLabel}</dt>
                    <dd className="mt-1 font-medium text-[#6D4EA6]">
                      {d.statusInDevelopment}
                    </dd>
                  </div>
                )}

                <div className="py-3 last:pb-0">
                  <dt className="text-xs text-[#5B526B]">{d.keywordsTitle}</dt>
                  <dd className="mt-1.5 font-data text-xs leading-relaxed text-[#211B2C]">
                    {project.tags.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Conditionally render Resource Links ONLY if non-null URLs exist */}
            {hasLinks && (
              <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-6 space-y-3">
                <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                  {d.linksTitle}
                </h2>
                <div className="flex flex-col gap-2.5">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-lg border border-[#211B2C]/12 px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:bg-[#F4F1FA]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        {d.github}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#5B526B]" />
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-lg border border-[#211B2C]/12 px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:bg-[#F4F1FA]"
                    >
                      <span>{d.liveDemo}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#5B526B]" />
                    </a>
                  )}
                  {project.links.slides && (
                    <a
                      href={project.links.slides}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-lg border border-[#211B2C]/12 px-4 py-2.5 text-sm font-medium text-[#211B2C] hover:bg-[#F4F1FA]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        {d.slides}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#5B526B]" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Sandbox Quantitative Metrics (Verified 3 Metrics Only) */}
        {project.metrics && project.metrics.items.length > 0 && (
          <section
            aria-labelledby="project-metrics-heading"
            className="rounded-3xl border border-[#211B2C]/10 bg-gradient-to-br from-[#171123] via-[#211734] to-[#171123] p-6 text-white shadow-[0_18px_48px_rgba(23,17,35,0.16)] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#E5DAFA]">
                  {d.metricsKicker}
                </p>
                <h2
                  id="project-metrics-heading"
                  className="mt-2 font-editorial text-2xl font-medium text-white sm:text-3xl"
                >
                  {d.metricsTitle}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-[#E5DAFA]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{d.metricsSandboxBadge}</span>
              </span>
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
              {pick(project.metrics.note)}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.metrics.items.map((metric, idx) => (
                <div
                  key={idx}
                  data-testid="sandbox-metric-card"
                  className="rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-sm"
                >
                  <p className="text-xs font-medium text-[#E5DAFA]">
                    {pick(metric.label)}
                  </p>
                  <p className="mt-2 font-data text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-white/70">
                    {pick(metric.description)}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Separated Team Development Outcomes & Personal Contributions */}
        {hasSeparatedContributions && (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {project.teamOutcomes && project.teamOutcomes.length > 0 && (
              <div className="rounded-2xl border border-[#211B2C]/10 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4F1FA] text-[#6D4EA6]">
                    <Users className="h-4 w-4" />
                  </span>
                  <h2 className="font-editorial text-xl font-medium text-[#211B2C] sm:text-2xl">
                    {d.teamOutcomesTitle}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {project.teamOutcomes.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#211B2C]/88"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9273C9]" />
                      <span>{pick(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.personalContributions && project.personalContributions.length > 0 && (
              <div className="rounded-2xl border border-[#9273C9]/30 bg-gradient-to-b from-[#F8F5FD] to-white p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#211B2C] text-white">
                    <UserCheck className="h-4 w-4" />
                  </span>
                  <h2 className="font-editorial text-xl font-medium text-[#211B2C] sm:text-2xl">
                    {d.personalContributionsTitle}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {project.personalContributions.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#211B2C]/88"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4EA6]" />
                      <span>{pick(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {/* Project Resources (PDF Cards with Real Previews, Viewer Modal, Download & Poster Zoom) */}
        {project.resources && project.resources.length > 0 && (
          <ProjectResourcesSection resources={project.resources} />
        )}

        {/* Related Projects */}
        <section className="border-t border-[#211B2C]/8 pt-12">
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C]">
            {d.relatedTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/projects/${item.id}`}
                className="group rounded-2xl border border-[#211B2C]/8 bg-white p-5 hover:border-[#9273C9]/50 transition-colors"
              >
                <p className="text-xs text-[#6D4EA6] font-medium">{pick(item.category)}</p>
                <h3 className="mt-1.5 font-editorial text-xl font-medium text-[#211B2C] group-hover:text-[#6D4EA6]">
                  {pick(item.title)}
                </h3>
                <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#5B526B] group-hover:text-[#211B2C]">
                  <span>{t.featuredProjects.viewDetail}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Zoom Lightbox for System Architecture */}
      {project.architecture && (
        <ImageLightbox
          isOpen={archLightboxOpen}
          onClose={() => setArchLightboxOpen(false)}
          src={project.architecture.image}
          alt={pick(project.architecture.caption)}
          title={pick(project.architecture.caption)}
          subtitle={project.tagline ? pick(project.tagline) : undefined}
        />
      )}
    </article>
  );
}
