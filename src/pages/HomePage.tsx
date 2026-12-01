import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Mail, Medal, Trophy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ABOUT_PARAGRAPHS,
  EXPERTISE_AREAS,
  LEARNING_INSTITUTIONS,
  MAJORS,
  PROFILE,
} from '../data/profile';
import { ACADEMIC_META, CREDIT_TRACKER_ROWS } from '../data/academics';
import { PROJECTS } from '../data/projects';
import { RESEARCH_NOTES } from '../data/research';
import {
  GLOBAL_EXPERIENCES,
  HONORS,
  LANGUAGES_AND_QUALIFICATIONS,
  SCHOLARSHIPS,
  SELECTED_EXPERIENCES,
} from '../data/experiences';
import { CONTACT_CONFIG } from '../data/contact';
import { computePriorAuditProgress } from '../utils/academicsCalc';
import { CloudBackdrop } from '../components/CloudBackdrop';
import { GertinButton } from '../components/GertinButton';
import { HeroSection } from '../components/HeroSection';
import { ProjectVisual } from '../components/ProjectVisual';
import { GpaTrendChart } from '../components/AcademicCharts';
import {
  CoreValuesSection,
  GoalsVisionSection,
  GrowthJourneySection,
} from '../components/PortfolioSections';
import { GrowthNumbersSection } from '../components/GrowthNumbersSection';
import { BeyondEngineeringSection } from '../components/BeyondEngineeringSection';

export function HomePage() {
  const { locale, t, pick } = useLanguage();
  const [copied, setCopied] = useState(false);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const priorProgressPct = computePriorAuditProgress(
    ACADEMIC_META.confirmedEarnedCredits,
    ACADEMIC_META.priorAuditTotalThreshold
  );

  const primaryMajorRow = CREDIT_TRACKER_ROWS.find((r) => r.id === 'primary-major')!;
  const doubleMajorRow = CREDIT_TRACKER_ROWS.find((r) => r.id === 'double-major')!;

  const handleCopyEmail = async () => {
    if (!CONTACT_CONFIG.gmail) return;
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.gmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* 1. HERO SECTION (Gertin Animated Aurora, Volumetric Clouds & Floating Keywords) */}
      <HeroSection />

      {/* 2. EDUCATIONAL & LEARNING INSTITUTIONS (Gertin Logo Strip Equivalent) */}
      <section aria-label={t.affiliations.caption} className="pt-12 pb-8 sm:pt-16 sm:pb-12 bg-[#FAF9FC]">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-center text-xs font-medium tracking-[0.14em] text-[#5B526B]">
            {t.affiliations.caption}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4 items-stretch">
            {LEARNING_INSTITUTIONS.map((inst) => (
              <div
                key={inst.id}
                className="flex h-full flex-col items-center justify-center rounded-xl border border-[#211B2C]/6 bg-white/80 px-4 py-5 text-center"
              >
                <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight leading-tight text-[#211B2C]/85">
                  {pick(inst.wordmark)}
                </span>
                <span className="mt-1.5 text-xs font-medium leading-snug text-[#211B2C]/75 break-keep">
                  {pick(inst.fullName)}
                </span>
                <span className="mt-1 text-[11px] leading-snug text-[#5B526B] break-keep">
                  {pick(inst.context)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME & 4. MY GROWTH IN NUMBERS (Gertin Editorial Statement + Stats Grid) */}
      <section aria-labelledby="about-home-heading" className="py-16 sm:py-24 bg-[#FAF9FC]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
                {t.aboutSection.kicker}
              </p>
              <p className="mt-3 text-sm text-[#5B526B] leading-relaxed">
                {pick(PROFILE.name)} · {pick(PROFILE.university)}
              </p>
              <div className="mt-6 space-y-2 border-t border-[#211B2C]/8 pt-5">
                <p className="text-xs font-semibold text-[#211B2C]">
                  {t.aboutSection.majorsTitle}
                </p>
                {MAJORS.map((major) => (
                  <p key={major.id} className="text-xs text-[#5B526B]">
                    <span className="font-medium text-[#211B2C]">{pick(major.role)}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{pick(major.name)}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <h2
                id="about-home-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.22] tracking-tight text-[#211B2C]"
              >
                {t.aboutSection.headingLead}{' '}
                <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                  {t.aboutSection.headingEmphasis}
                </span>
              </h2>
              <p className="mt-6 text-[15.5px] leading-[1.75] text-[#5B526B] max-w-3xl">
                {ABOUT_PARAGRAPHS[locale][0]}
              </p>
              <div className="mt-7">
                <GertinButton to="/about" variant="dark">
                  {t.aboutSection.ctaMore}
                </GertinButton>
              </div>
            </div>
          </div>

          {/* 4. My Growth in Numbers (8 Metrics in 2x4 Gertin Card Grid with Count-Up Animation) */}
          <GrowthNumbersSection />
        </div>
      </section>

      {/* 5. MY GROWTH JOURNEY (Gertin Purple Cloud Band) */}
      <GrowthJourneySection />

      {/* 6. ACADEMIC PROGRESS & 7. BEYOND THE CLASSROOM */}
      <section aria-labelledby="academics-summary-heading" className="py-20 sm:py-28 bg-[#FAF9FC]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Academic Progress Summary Card */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-white p-7 sm:p-9">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
                  {t.academicsSummary.kicker}
                </p>
                <h2
                  id="academics-summary-heading"
                  className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#211B2C]"
                >
                  {t.academicsSummary.headingLead}{' '}
                  <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                    {t.academicsSummary.headingEmphasis}
                  </span>
                </h2>

                {/* Prior Audit Progress Bar */}
                <div className="mt-7 rounded-xl bg-[#F4F1FA] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#5B526B]">
                      {t.academicsSummary.totalCreditsLabel}
                    </span>
                    <span className="font-data text-lg font-semibold text-[#211B2C]">
                      {ACADEMIC_META.confirmedEarnedCredits} / {ACADEMIC_META.priorAuditTotalThreshold}{' '}
                      <span className="text-[#6D4EA6]">({priorProgressPct}%)</span>
                    </span>
                  </div>
                  <div
                    className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E5DAFA]"
                    role="progressbar"
                    aria-valuenow={priorProgressPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={t.academicsSummary.totalCreditsLabel}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#6D4EA6] to-[#9273C9]"
                      style={{ width: `${priorProgressPct}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5B526B]">
                    {t.academicsSummary.priorAuditNote}
                  </p>
                </div>

                {/* Majors progress quick view */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#211B2C]/8 p-4">
                    <p className="text-xs text-[#5B526B]">{pick(primaryMajorRow.category)}</p>
                    <p className="mt-1 text-sm font-semibold text-[#211B2C]">
                      {pick(primaryMajorRow.area)}
                    </p>
                    <p className="mt-2 font-data text-sm text-[#6D4EA6]">
                      {primaryMajorRow.earned} / {primaryMajorRow.required} cr
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#211B2C]/8 p-4">
                    <p className="text-xs text-[#5B526B]">{pick(doubleMajorRow.category)}</p>
                    <p className="mt-1 text-sm font-semibold text-[#211B2C]">
                      {pick(doubleMajorRow.area)}
                    </p>
                    <p className="mt-2 font-data text-sm text-[#6D4EA6]">
                      {doubleMajorRow.earned} / {doubleMajorRow.required} cr
                    </p>
                  </div>
                </div>

                {/* Compact GPA Sparkline */}
                <div className="mt-6">
                  <p className="text-xs font-medium text-[#5B526B] mb-2">
                    {t.academicsSummary.gpaTrendLabel}
                  </p>
                  <GpaTrendChart compact />
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#211B2C]/8">
                <GertinButton to="/academics" variant="dark">
                  {t.academicsSummary.ctaDetail}
                </GertinButton>
              </div>
            </div>

            {/* 7. Beyond the Classroom Summary Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-[#F4F1FA]/75 p-7 sm:p-9">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
                  {t.beyondSummary.kicker}
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#211B2C]">
                  {t.beyondSummary.headingLead}{' '}
                  <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                    {t.beyondSummary.headingEmphasis}
                  </span>
                </h2>

                <div className="mt-7 space-y-6">
                  <div className="border-b border-[#211B2C]/8 pb-5">
                    <h3 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                      {t.beyondSummary.globalLabel}
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#211B2C]/85">
                      {GLOBAL_EXPERIENCES.map((g) => (
                        <li key={g.id} className="leading-relaxed">
                          {pick(g.text)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-b border-[#211B2C]/8 pb-5">
                    <h3 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                      {t.beyondSummary.languageLabel}
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#211B2C]/85">
                      {LANGUAGES_AND_QUALIFICATIONS.map((l) => (
                        <li key={l.id}>{pick(l.text)}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                      {t.beyondSummary.activityLabel}
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#211B2C]/85">
                      {SELECTED_EXPERIENCES.slice(1, 4).map((e) => (
                        <li key={e.id} className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-data text-xs text-[#5B526B]">
                            {e.date}
                          </span>
                          <span aria-hidden="true" className="text-[#5B526B]/50">·</span>
                          <span className="font-medium text-[#211B2C]">{pick(e.title)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#211B2C]/8">
                <GertinButton to="/experiences" variant="soft">
                  {t.beyondSummary.ctaDetail}
                </GertinButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EXPERTISE & RESEARCH INTERESTS (Gertin Services 2-over-3 Bento Grid) */}
      <section aria-labelledby="expertise-heading" className="py-16 sm:py-24 bg-[#FAF9FC]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
                {t.expertiseSection.kicker}
              </p>
              <h2
                id="expertise-heading"
                className="mt-2 font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#211B2C]"
              >
                {t.expertiseSection.headingLead}{' '}
                <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                  {t.expertiseSection.headingEmphasis}
                </span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#5B526B]">
              {t.expertiseSection.subtitle}
            </p>
          </div>

          {/* Top 2 Large Feature Cards */}
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {EXPERTISE_AREAS.slice(0, 2).map((area) => (
              <article
                key={area.id}
                className="flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-[#F4F1FA]/85 p-7 sm:p-8"
              >
                <div>
                  <p className="text-xs font-semibold text-[#6D4EA6]">
                    {t.expertiseSection.types[area.experienceType]}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-medium text-[#211B2C]">
                    {pick(area.title)}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-[#5B526B]">
                    {area.tags.join(' · ')}
                  </p>
                </div>

                {/* Clean custom architectural SVG diagram */}
                <div className="mt-7 rounded-xl bg-white/90 border border-[#211B2C]/6 p-5">
                  {area.featuredVisual === 'robotics' ? (
                    <svg
                      viewBox="0 0 420 120"
                      className="w-full h-24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <line x1="52" y1="60" x2="150" y2="60" stroke="#9273C9" strokeWidth="1.5" strokeDasharray="4 4" />
                      <line x1="190" y1="60" x2="278" y2="60" stroke="#9273C9" strokeWidth="1.5" strokeDasharray="4 4" />
                      <line x1="318" y1="60" x2="375" y2="60" stroke="#6D4EA6" strokeWidth="1.5" />
                      <rect x="16" y="34" width="76" height="52" rx="10" fill="#F4F1FA" stroke="#9273C9" />
                      <text x="54" y="64" textAnchor="middle" className="fill-[#211B2C] text-[11px] font-medium">Vision</text>
                      <rect x="134" y="28" width="112" height="64" rx="12" fill="#211B2C" />
                      <text x="190" y="56" textAnchor="middle" className="fill-[#E5DAFA] text-[10px] font-data">VLA POLICY</text>
                      <text x="190" y="72" textAnchor="middle" className="fill-white text-[11px] font-medium">Action Tokens</text>
                      <rect x="288" y="34" width="114" height="52" rx="10" fill="#F7E5EF" stroke="#9273C9" />
                      <text x="345" y="64" textAnchor="middle" className="fill-[#211B2C] text-[11px] font-medium">Physical Control</text>
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 420 120"
                      className="w-full h-24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="210" cy="60" r="34" fill="#6D4EA6" />
                      <text x="210" y="64" textAnchor="middle" className="fill-white text-[11px] font-medium">Orchestrator</text>
                      <line x1="94" y1="34" x2="178" y2="52" stroke="#9273C9" strokeOpacity="0.55" />
                      <line x1="94" y1="88" x2="178" y2="68" stroke="#9273C9" strokeOpacity="0.55" />
                      <line x1="242" y1="52" x2="326" y2="34" stroke="#9273C9" strokeOpacity="0.55" />
                      <line x1="242" y1="68" x2="326" y2="88" stroke="#9273C9" strokeOpacity="0.55" />
                      <rect x="22" y="18" width="84" height="32" rx="8" fill="#F4F1FA" stroke="#211B2C" strokeOpacity="0.12" />
                      <text x="64" y="38" textAnchor="middle" className="fill-[#211B2C] text-[10.5px]">Voice AI</text>
                      <rect x="22" y="70" width="84" height="32" rx="8" fill="#F4F1FA" stroke="#211B2C" strokeOpacity="0.12" />
                      <text x="64" y="90" textAnchor="middle" className="fill-[#211B2C] text-[10.5px]">RAG Index</text>
                      <rect x="314" y="18" width="88" height="32" rx="8" fill="#F7E5EF" stroke="#211B2C" strokeOpacity="0.12" />
                      <text x="358" y="38" textAnchor="middle" className="fill-[#211B2C] text-[10.5px]">Web Actions</text>
                      <rect x="314" y="70" width="88" height="32" rx="8" fill="#F7E5EF" stroke="#211B2C" strokeOpacity="0.12" />
                      <text x="358" y="90" textAnchor="middle" className="fill-[#211B2C] text-[10.5px]">HITL Review</text>
                    </svg>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Bottom 3 Compact Cards */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXPERTISE_AREAS.slice(2).map((area) => (
              <article
                key={area.id}
                className="flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-white p-7"
              >
                <div>
                  <p className="text-xs font-semibold text-[#6D4EA6]">
                    {t.expertiseSection.types[area.experienceType]}
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#211B2C]">
                    {pick(area.title)}
                  </h3>
                </div>
                <p className="mt-5 border-t border-[#211B2C]/8 pt-4 text-xs leading-relaxed text-[#5B526B]">
                  {area.tags.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FEATURED PROJECTS (Gertin Obsidian Dark Showcase Band) */}
      <section aria-labelledby="featured-projects-heading" className="py-24 sm:py-32 bg-[#0F0B17] text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.18em] text-[#E5DAFA]/80">
                {t.featuredProjects.kicker}
              </p>
              <h2
                id="featured-projects-heading"
                className="mt-3 font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-white"
              >
                {t.featuredProjects.headingLead}{' '}
                <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#E5DAFA]`}>
                  {t.featuredProjects.headingEmphasis}
                </span>
              </h2>
            </div>

            <div className="max-w-md space-y-5">
              <p className="text-sm leading-relaxed text-white/75">
                {t.featuredProjects.subtitle}
              </p>
              <GertinButton to="/projects" variant="light">
                {t.featuredProjects.ctaAll}
              </GertinButton>
            </div>
          </div>

          {/* Stacked Split Project Cards (Gertin Signature Dark Project Showcase) */}
          <div className="mt-16 space-y-12">
            {featuredProjects.map((project, index) => (
              <article
                key={project.id}
                className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-center rounded-3xl border border-white/10 bg-[#171123] p-6 sm:p-8"
              >
                <div className="lg:col-span-7">
                  <Link
                    to={`/projects/${project.id}`}
                    aria-label={pick(project.title)}
                    className="block rounded-2xl transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5DAFA]"
                  >
                    <ProjectVisual project={project} aspect="wide" darkSurface />
                  </Link>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#E5DAFA]/75">
                      <span className="font-data">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pick(project.category)}</span>
                      {project.period && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-data">{project.period}</span>
                        </>
                      )}
                      {project.inDevelopment && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#F7E5EF]">
                            {t.featuredProjects.inDevelopment}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-white">
                      {pick(project.title)}
                    </h3>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/80">
                      {pick(project.summary)}
                    </p>

                    {project.contribution && (
                      <div className="mt-5 border-t border-white/10 pt-4">
                        <p className="text-xs font-medium text-[#E5DAFA]/80">
                          {t.featuredProjects.contributionLabel}
                        </p>
                        <p className="mt-1 text-sm text-white/88 leading-relaxed">
                          {pick(project.contribution)}
                        </p>
                      </div>
                    )}

                    {project.featuredAchievements && project.featuredAchievements.length > 0 ? (
                      <div className="mt-5 border-t border-white/10 pt-4 space-y-2.5">
                        <p className="text-xs font-medium text-[#E5DAFA]/80">
                          {t.featuredProjects.achievementsLabel}
                        </p>
                        <ul className="space-y-2">
                          {project.featuredAchievements.map((ach) => (
                            <li
                              key={ach.id}
                              className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug"
                            >
                              {ach.kind === 'award' ? (
                                <Trophy
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F4D58D]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Medal
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9B4F5]"
                                  aria-hidden="true"
                                />
                              )}
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span
                                  className={`font-data text-[11px] font-semibold ${
                                    ach.kind === 'award' ? 'text-[#F4D58D]' : 'text-[#C9B4F5]'
                                  }`}
                                >
                                  {ach.kind === 'award'
                                    ? t.featuredProjects.awardLabel
                                    : t.featuredProjects.finalistLabel}
                                </span>
                                <span aria-hidden="true" className="text-white/35">·</span>
                                <span className="font-medium text-white/92">
                                  {pick(ach.title)}
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      project.recognition && (
                        <p className="mt-3 text-xs font-medium text-[#F7E5EF]">
                          {pick(project.recognition)}
                        </p>
                      )
                    )}

                    <p className="mt-5 font-data text-xs text-white/55">
                      {project.tags.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#E5DAFA] transition-colors group"
                    >
                      <span>{t.featuredProjects.viewDetail}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. HONORS & ACHIEVEMENTS */}
      <section aria-labelledby="honors-heading" className="py-20 sm:py-28 bg-[#FAF9FC]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
                {t.honorsSection.kicker}
              </p>
              <h2
                id="honors-heading"
                className="mt-2 font-editorial text-4xl sm:text-5xl font-medium text-[#211B2C]"
              >
                {t.honorsSection.headingLead}{' '}
                <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                  {t.honorsSection.headingEmphasis}
                </span>
              </h2>
            </div>
            <p className="text-xs text-[#5B526B] max-w-sm">
              {t.honorsSection.selectionNotice}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Scholarships (2) */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                {t.honorsSection.scholarshipsTitle}
              </h3>
              {SCHOLARSHIPS.map((sch) => (
                <article
                  key={sch.id}
                  className="rounded-2xl border border-[#211B2C]/8 bg-[#F4F1FA]/80 p-6"
                >
                  <p className="font-data text-xs text-[#6D4EA6]">{pick(sch.date)}</p>
                  <h4 className="mt-2 font-editorial text-2xl font-medium text-[#211B2C]">
                    {pick(sch.title)}
                  </h4>
                </article>
              ))}
            </div>

            {/* Honors & Finalist Selections (5) */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold tracking-wider text-[#6D4EA6] mb-4">
                {t.honorsSection.honorsTitle}
              </h3>
              <div className="divide-y divide-[#211B2C]/8 rounded-2xl border border-[#211B2C]/8 bg-white px-6">
                {HONORS.map((honor) => (
                  <div
                    key={honor.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5"
                  >
                    <div>
                      <h4 className="text-[15px] font-medium text-[#211B2C]">
                        {pick(honor.title)}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B526B]">
                        <span>
                          {honor.isSelectionOnly
                            ? t.honorsSection.selectionType
                            : t.honorsSection.awardType}
                        </span>
                        {honor.projectId && (
                          <>
                            <span aria-hidden="true">·</span>
                            <Link
                              to={`/projects/${honor.projectId}`}
                              className="inline-flex items-center gap-1 font-medium text-[#6D4EA6] hover:text-[#211B2C] transition-colors"
                            >
                              <span>{t.pages.projects.detail.viewProjectLink}</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="font-data text-xs text-[#5B526B] shrink-0">
                      {honor.date ?? t.honorsSection.datePending}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. RESEARCH & LEARNING NOTES (Gertin Blog Cards Layout) */}
      <section aria-labelledby="research-home-heading" className="py-20 sm:py-24 bg-[#F4F1FA]/60 border-y border-[#211B2C]/6">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
                {t.researchSection.kicker}
              </p>
              <h2
                id="research-home-heading"
                className="mt-2 font-editorial text-4xl sm:text-5xl font-medium text-[#211B2C]"
              >
                {t.researchSection.headingLead}{' '}
                <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
                  {t.researchSection.headingEmphasis}
                </span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#5B526B] leading-relaxed">
                {t.researchSection.disclaimer}
              </p>
            </div>
            <GertinButton to="/research" variant="dark">
              {t.researchSection.ctaAll}
            </GertinButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_NOTES.map((note) => (
              <Link
                key={note.id}
                to={`/research/${note.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9273C9]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5B526B]">
                    <span className="font-data">{note.code}</span>
                    <span
                      className={`font-medium ${
                        note.status === 'inProgress' ? 'text-[#6D4EA6]' : 'text-[#5B526B]'
                      }`}
                    >
                      {t.researchSection.status[note.status]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial text-2xl font-medium leading-snug text-[#211B2C] group-hover:text-[#6D4EA6] transition-colors">
                    {pick(note.title)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5B526B] line-clamp-3">
                    {pick(note.summary)}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#211B2C]/8 pt-4 text-xs font-medium text-[#211B2C]">
                  <span className="text-[#5B526B] truncate pr-3">
                    {note.focusTopics.slice(0, 2).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#6D4EA6] shrink-0">
                    <span>{t.researchSection.readNote}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. BEYOND ENGINEERING (Gertin FAQ Accordion Layout) */}
      <BeyondEngineeringSection />

      {/* 13. MY GOALS & VISION (Gertin Toggle Dual Card) */}
      <GoalsVisionSection />

      {/* 14. MY CORE VALUES (求是创新) */}
      <CoreValuesSection />

      {/* 15. CONTACT & DOCUMENTS CLOUD BANNER */}
      <section aria-labelledby="closing-cta-heading" className="py-14 sm:py-20 bg-[#FAF9FC]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl gertin-cta-sky sky-grain px-6 py-20 sm:px-12 sm:py-28 text-center text-white">
            <CloudBackdrop variant="cta" fadeToColor="#FAF9FC" />

            <div className="relative z-10 max-w-2xl mx-auto pb-8">
              <p className="text-xs font-medium tracking-[0.18em] text-white/85">
                {t.contactBanner.kicker}
              </p>
              <h2
                id="closing-cta-heading"
                className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white"
              >
                {pick(PROFILE.closingSlogan)}
              </h2>

              {CONTACT_CONFIG.gmail && (
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${CONTACT_CONFIG.gmail}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-md border border-white/25 hover:bg-white/25 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{CONTACT_CONFIG.gmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/15 px-3.5 py-2.5 text-xs font-medium text-white backdrop-blur-md border border-white/25 hover:bg-white/25 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.contactBanner.copiedEmail : t.contactBanner.copyEmail}</span>
                  </button>
                </div>
              )}

              <div className="mt-8">
                <GertinButton to="/contact" variant="light">
                  {t.contactBanner.ctaContact}
                </GertinButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
