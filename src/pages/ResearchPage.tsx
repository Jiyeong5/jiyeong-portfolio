import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { RESEARCH_NOTES, ResearchStatus } from '../data/research';
import { filterResearchNotes } from '../utils/filters';

export function ResearchPage() {
  const { t, pick } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<ResearchStatus | 'all'>('all');

  const filtered = useMemo(
    () => filterResearchNotes(RESEARCH_NOTES, statusFilter),
    [statusFilter]
  );

  return (
    <div className="bg-[#FAF9FC] pb-24">
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {t.nav.research} · {RESEARCH_NOTES.length}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.research.title}
          </h1>
          <p className="mt-4 text-base text-[#5B526B] max-w-2xl leading-relaxed">
            {t.pages.research.subtitle}
          </p>

          <div className="mt-6 rounded-xl border border-[#9273C9]/30 bg-white p-4 text-xs sm:text-sm leading-relaxed text-[#5B526B] max-w-3xl">
            {t.pages.research.disclaimerBox}
          </div>

          <div
            role="group"
            aria-label="Research status filter"
            className="mt-8 inline-flex items-center gap-1 rounded-xl border border-[#211B2C]/10 bg-[#F3F0F9] p-1"
          >
            {(['all', 'study', 'inProgress'] as const).map((key) => {
              const active = statusFilter === key;
              const label =
                key === 'all'
                  ? t.pages.research.allStatus
                  : t.researchSection.status[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#211B2C] text-white'
                      : 'text-[#5B526B] hover:text-[#211B2C]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((note) => (
            <Link
              key={note.id}
              to={`/research/${note.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9273C9]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#5B526B]">
                  <span className="font-data">{note.code}</span>
                  <span
                    className={
                      note.status === 'inProgress'
                        ? 'font-semibold text-[#6D4EA6]'
                        : 'font-medium text-[#5B526B]'
                    }
                  >
                    {t.researchSection.status[note.status]}
                  </span>
                </div>

                <h2 className="mt-4 font-editorial text-2xl sm:text-3xl font-medium leading-snug text-[#211B2C] group-hover:text-[#6D4EA6] transition-colors">
                  {pick(note.title)}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5B526B]">
                  {pick(note.summary)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#211B2C]/8 pt-4 text-xs">
                <span className="font-data text-[#5B526B] truncate pr-3">
                  {note.focusTopics.join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[#6D4EA6] shrink-0">
                  <span>{t.researchSection.readNote}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
