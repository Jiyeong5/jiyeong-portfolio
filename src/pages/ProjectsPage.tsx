import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, ProjectCategoryKey } from '../data/projects';
import { filterProjects } from '../utils/filters';
import { ProjectVisual } from '../components/ProjectVisual';

export function ProjectsPage() {
  const { locale, t, pick } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryKey | 'all'>('all');

  const categoryOptions = useMemo(() => {
    const seen = new Map<ProjectCategoryKey, typeof PROJECTS[number]['category']>();
    for (const p of PROJECTS) {
      if (!seen.has(p.categoryKey)) {
        seen.set(p.categoryKey, p.category);
      }
    }
    return Array.from(seen.entries());
  }, []);

  const filtered = useMemo(
    () => filterProjects(PROJECTS, query, selectedCategory, locale),
    [query, selectedCategory, locale]
  );

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="bg-[#FAF9FC] pb-24">
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {t.nav.projects} · {PROJECTS.length}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.projects.title}
          </h1>
          <p className="mt-4 text-base text-[#5B526B] max-w-2xl leading-relaxed">
            {t.pages.projects.subtitle}
          </p>

          {/* Search & Category Controls */}
          <div className="mt-9 flex flex-col gap-4">
            <div className="relative max-w-lg">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B526B]"
              />
              <label htmlFor="project-search" className="sr-only">
                {t.pages.projects.searchPlaceholder}
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.pages.projects.searchPlaceholder}
                className="w-full rounded-xl border border-[#211B2C]/12 bg-white py-3 pl-10 pr-10 text-sm text-[#211B2C] placeholder:text-[#5B526B]/70 focus:border-[#9273C9] focus:outline-none focus:ring-2 focus:ring-[#9273C9]/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t.pages.projects.resetFilters}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5B526B] hover:text-[#211B2C] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#211B2C] text-white'
                    : 'border border-[#211B2C]/10 bg-white text-[#5B526B] hover:text-[#211B2C]'
                }`}
              >
                {t.pages.projects.allCategories}
              </button>
              {categoryOptions.map(([key, label]) => {
                const active = selectedCategory === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedCategory(key)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#211B2C] text-white'
                        : 'border border-[#211B2C]/10 bg-white text-[#5B526B] hover:text-[#211B2C]'
                    }`}
                  >
                    {pick(label)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-12">
        <p className="text-xs font-medium text-[#5B526B] mb-6 font-data">
          {filtered.length} {t.pages.projects.countLabel}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-12 text-center">
            <p className="text-sm text-[#5B526B]">{t.pages.projects.emptyState}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 cursor-pointer rounded-lg bg-[#211B2C] px-4 py-2 text-xs font-medium text-white hover:bg-[#352B49] transition-colors"
            >
              {t.pages.projects.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9273C9]/50"
              >
                <div>
                  <ProjectVisual project={project} aspect="card" />

                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B526B]">
                    <span className="font-medium text-[#6D4EA6]">{pick(project.category)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-data">
                      {project.period ?? t.pages.projects.dateUnconfirmed}
                    </span>
                    {project.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#211B2C]">
                          {t.pages.projects.featuredLabel}
                        </span>
                      </>
                    )}
                    {project.inDevelopment && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6D4EA6]">
                          {t.featuredProjects.inDevelopment}
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C] group-hover:text-[#6D4EA6] transition-colors">
                    {pick(project.title)}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B526B]">
                    {pick(project.summary)}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#211B2C]/8 pt-4 text-xs">
                  <span className="font-data text-[#5B526B] truncate pr-3">
                    {project.tags.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#211B2C] group-hover:text-[#6D4EA6] shrink-0">
                    <span>{t.featuredProjects.viewDetail}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
