import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESEARCH_NOTES } from '../data/research';
import { GertinButton } from '../components/GertinButton';

export function ResearchDetailPage() {
  const { noteId } = useParams<{ noteId: string }>();
  const { t, pick } = useLanguage();

  const note = RESEARCH_NOTES.find((n) => n.id === noteId);

  if (!note) {
    return (
      <div className="mx-auto max-w-[820px] px-5 py-28 text-center">
        <h1 className="font-editorial text-4xl font-medium text-[#211B2C]">
          {t.pages.research.detail.notFoundTitle}
        </h1>
        <p className="mt-3 text-sm text-[#5B526B]">
          {t.pages.research.detail.notFoundDesc}
        </p>
        <div className="mt-8">
          <GertinButton to="/research" variant="dark">
            {t.pages.research.detail.backToList}
          </GertinButton>
        </div>
      </div>
    );
  }

  return (
    <article className="bg-[#FAF9FC] pb-24">
      <div className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-14 sm:py-20">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B526B] hover:text-[#211B2C] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.pages.research.detail.backToList}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B526B]">
            <span className="font-data">{note.code}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#6D4EA6]">
              {t.researchSection.status[note.status]}
            </span>
          </div>

          <h1 className="mt-3 font-editorial text-3xl sm:text-5xl font-medium leading-tight tracking-tight text-[#211B2C]">
            {pick(note.title)}
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-[920px] px-5 sm:px-8 pt-12 space-y-8">
        <section className="rounded-2xl border border-[#211B2C]/8 bg-white p-7 sm:p-9">
          <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
            {t.pages.research.detail.summaryTitle}
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.85] text-[#211B2C]/90">
            {pick(note.summary)}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-[#211B2C]/8 pt-6 sm:grid-cols-2 text-sm">
            <div>
              <dt className="text-xs text-[#5B526B]">{t.pages.research.detail.statusLabel}</dt>
              <dd className="mt-1 font-medium text-[#211B2C]">
                {t.researchSection.status[note.status]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5B526B]">{t.pages.research.detail.typeLabel}</dt>
              <dd className="mt-1 font-medium text-[#211B2C]">
                {t.pages.research.detail.typeValue}
              </dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-[#211B2C]/8 pt-6">
            <h3 className="text-xs font-semibold tracking-wider text-[#5B526B]">
              {t.pages.research.detail.focusAreasTitle}
            </h3>
            <p className="mt-2 font-data text-xs text-[#211B2C]">
              {note.focusTopics.join(' · ')}
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#9273C9]/30 bg-[#F4F1FA]/80 p-6">
          <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
            {t.pages.research.detail.noticeTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B526B]">
            {t.pages.research.detail.noticeBody}
          </p>
        </section>
      </div>
    </article>
  );
}
