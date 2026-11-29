import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ArchiveCategory, buildArchiveEntries } from '../data/archive';
import {
  ArchiveYearFilter,
  filterArchiveEntries,
  getArchiveYears,
} from '../utils/filters';

const CATEGORY_KEYS: ArchiveCategory[] = [
  'project',
  'academic',
  'experience',
  'honor',
  'research',
];

export function ArchivePage() {
  const { locale, t, pick } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ArchiveCategory | 'all'>('all');
  const [yearFilter, setYearFilter] = useState<ArchiveYearFilter>('all');

  const allEntries = useMemo(() => buildArchiveEntries(), []);
  const availableYears = useMemo(() => getArchiveYears(allEntries), [allEntries]);

  const filtered = useMemo(
    () => filterArchiveEntries(allEntries, query, category, yearFilter, locale),
    [allEntries, query, category, yearFilter, locale]
  );

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setYearFilter('all');
  };

  return (
    <div className="bg-[#FAF9FC] pb-24">
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {t.nav.archive} · {allEntries.length}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.archive.title}
          </h1>
          <p className="mt-4 text-base text-[#5B526B] max-w-2xl leading-relaxed">
            {t.pages.archive.subtitle}
          </p>

          {/* Search + Category + Year Filters */}
          <div className="mt-9 space-y-4">
            <div className="relative max-w-lg">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B526B]"
              />
              <label htmlFor="archive-search" className="sr-only">
                {t.pages.archive.searchPlaceholder}
              </label>
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.pages.archive.searchPlaceholder}
                className="w-full rounded-xl border border-[#211B2C]/12 bg-white py-3 pl-10 pr-10 text-sm text-[#211B2C] placeholder:text-[#5B526B]/70 focus:border-[#9273C9] focus:outline-none focus:ring-2 focus:ring-[#9273C9]/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t.pages.archive.resetFilters}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B526B] hover:text-[#211B2C] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category filter bar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  category === 'all'
                    ? 'bg-[#211B2C] text-white'
                    : 'border border-[#211B2C]/10 bg-white text-[#5B526B] hover:text-[#211B2C]'
                }`}
              >
                {t.pages.archive.allCategories}
              </button>
              {CATEGORY_KEYS.map((key) => {
                const active = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#211B2C] text-white'
                        : 'border border-[#211B2C]/10 bg-white text-[#5B526B] hover:text-[#211B2C]'
                    }`}
                  >
                    {t.pages.archive.categories[key]}
                  </button>
                );
              })}
            </div>

            {/* Year filter bar (includes Undated) */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setYearFilter('all')}
                aria-pressed={yearFilter === 'all'}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  yearFilter === 'all'
                    ? 'bg-[#6D4EA6] text-white'
                    : 'border border-[#211B2C]/10 bg-[#F3F0F9] text-[#5B526B] hover:text-[#211B2C]'
                }`}
              >
                {t.pages.archive.allYears}
              </button>
              {availableYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  aria-pressed={yearFilter === yr}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 font-data text-xs font-medium whitespace-nowrap transition-colors ${
                    yearFilter === yr
                      ? 'bg-[#6D4EA6] text-white'
                      : 'border border-[#211B2C]/10 bg-[#F3F0F9] text-[#5B526B] hover:text-[#211B2C]'
                  }`}
                >
                  {yr}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setYearFilter('undated')}
                aria-pressed={yearFilter === 'undated'}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  yearFilter === 'undated'
                    ? 'bg-[#6D4EA6] text-white'
                    : 'border border-[#211B2C]/10 bg-[#F3F0F9] text-[#5B526B] hover:text-[#211B2C]'
                }`}
              >
                {t.pages.archive.undatedLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10">
        <p className="font-data text-xs font-medium text-[#5B526B] mb-5">
          {filtered.length} {t.pages.archive.countLabel}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-12 text-center">
            <p className="text-sm text-[#5B526B]">{t.pages.archive.emptyState}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 cursor-pointer rounded-lg bg-[#211B2C] px-4 py-2 text-xs font-medium text-white"
            >
              {t.pages.archive.resetFilters}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#211B2C]/8 rounded-2xl border border-[#211B2C]/8 bg-white">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between hover:bg-[#FAF9FC] transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B526B]">
                    <span className="font-semibold text-[#6D4EA6]">
                      {t.pages.archive.categories[entry.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-data">
                      {entry.dateLabel
                        ? pick(entry.dateLabel)
                        : t.pages.archive.undatedLabel}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-base font-semibold text-[#211B2C]">
                    {pick(entry.title)}
                  </h2>
                  <p className="mt-1 text-sm text-[#5B526B] leading-relaxed line-clamp-2">
                    {pick(entry.summary)}
                  </p>
                </div>

                <Link
                  to={entry.to}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#211B2C] hover:text-[#6D4EA6] shrink-0 whitespace-nowrap"
                >
                  <span>{t.pages.archive.openItem}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
