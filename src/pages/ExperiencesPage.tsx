import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ExperiencePublicPdf,
  GLOBAL_EXPERIENCES,
  HONORS,
  LANGUAGES_AND_QUALIFICATIONS,
  SCHOLARSHIPS,
  SELECTED_EXPERIENCES,
} from '../data/experiences';
import { PdfViewerModal } from '../components/PdfViewerModal';

export function ExperiencesPage() {
  const { t, pick } = useLanguage();
  const [activePdf, setActivePdf] = useState<ExperiencePublicPdf | null>(null);

  return (
    <div className="bg-[#FAF9FC] pb-24">
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {t.nav.experiences}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.experiences.title}
          </h1>
          <p className="mt-4 text-base text-[#5B526B] max-w-2xl leading-relaxed">
            {t.pages.experiences.subtitle}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 space-y-16">
        {/* 1. Selected Experiences */}
        <section aria-labelledby="exp-selected-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2
              id="exp-selected-heading"
              className="font-editorial text-3xl font-medium text-[#211B2C]"
            >
              {t.pages.experiences.sections.selected}
            </h2>
            <p className="text-xs text-[#5B526B] max-w-md">
              {t.pages.experiences.selectedNotice}
            </p>
          </div>

          <div className="mt-6 divide-y divide-[#211B2C]/8 rounded-2xl border border-[#211B2C]/8 bg-white px-6 sm:px-8">
            {SELECTED_EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="sm:col-span-3 font-data text-xs text-[#6D4EA6]">
                  {exp.date}
                </span>
                <div className="sm:col-span-9 space-y-2">
                  <h3 className="text-base font-semibold text-[#211B2C]">
                    {pick(exp.title)}
                  </h3>
                  {(exp.organization || exp.role) && (
                    <p className="text-xs font-medium text-[#6D4EA6]">
                      {[
                        exp.organization ? pick(exp.organization) : null,
                        exp.program ? pick(exp.program) : null,
                        exp.role ? pick(exp.role) : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                  <p className="text-sm text-[#5B526B] leading-relaxed">
                    {exp.fullDescription ? pick(exp.fullDescription) : pick(exp.detail)}
                  </p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1">
                      {exp.achievements.map((ach, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#211B2C]"
                        >
                          <Award className="h-3.5 w-3.5 text-[#6D4EA6]" aria-hidden="true" />
                          <span>{pick(ach)}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  {exp.publicPdf && (
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setActivePdf(exp.publicPdf!)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#211B2C]/14 bg-[#FAF9FC] px-3 py-1.5 text-xs font-medium text-[#211B2C] hover:bg-[#F4F1FA] transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#6D4EA6]" />
                        <span>{t.beyondEngineering.sharing.viewPublicPdf}</span>
                      </button>
                      <Link
                        to="/#beyond-engineering-sharing"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#6D4EA6] hover:text-[#211B2C] transition-colors"
                      >
                        <span>{t.beyondEngineering.sharing.viewOnHomeSharing}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Global Experiences */}
        <section aria-labelledby="exp-global-heading">
          <h2
            id="exp-global-heading"
            className="font-editorial text-3xl font-medium text-[#211B2C]"
          >
            {t.pages.experiences.sections.global}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {GLOBAL_EXPERIENCES.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#211B2C]/8 bg-[#F4F1FA]/75 p-6 flex flex-col justify-between"
              >
                <p className="font-data text-xs text-[#6D4EA6]">
                  {item.date ?? t.honorsSection.datePending}
                </p>
                <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#211B2C]">
                  {pick(item.text)}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Scholarships & 4. Honors */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-editorial text-3xl font-medium text-[#211B2C]">
              {t.pages.experiences.sections.scholarships}
            </h2>
            <div className="mt-6 space-y-4">
              {SCHOLARSHIPS.map((sch) => (
                <article
                  key={sch.id}
                  className="rounded-2xl border border-[#211B2C]/8 bg-white p-6"
                >
                  <p className="font-data text-xs text-[#6D4EA6]">{pick(sch.date)}</p>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#211B2C]">
                    {pick(sch.title)}
                  </h3>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-editorial text-3xl font-medium text-[#211B2C]">
              {t.pages.experiences.sections.honors}
            </h2>
            <p className="mt-2 text-xs text-[#5B526B]">{t.honorsSection.selectionNotice}</p>
            <div className="mt-5 divide-y divide-[#211B2C]/8 rounded-2xl border border-[#211B2C]/8 bg-white px-6">
              {HONORS.map((honor) => (
                <div
                  key={honor.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5"
                >
                  <div>
                    <h3 className="text-[15px] font-medium text-[#211B2C]">
                      {pick(honor.title)}
                    </h3>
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
        </section>

        {/* 5. Languages & Qualifications */}
        <section aria-labelledby="exp-lang-heading">
          <h2
            id="exp-lang-heading"
            className="font-editorial text-3xl font-medium text-[#211B2C]"
          >
            {t.pages.experiences.sections.languages}
          </h2>
          <p className="mt-2 text-xs text-[#5B526B]">{t.pages.experiences.languageNote}</p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {LANGUAGES_AND_QUALIFICATIONS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#211B2C]/8 bg-white p-6"
              >
                <p className="text-[15px] font-medium text-[#211B2C]">
                  {pick(item.text)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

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
    </div>
  );
}
