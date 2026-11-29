import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  ACADEMIC_META,
  COURSEWORK,
  CourseTrack,
  CREDIT_TRACKER_ROWS,
  SEMESTER_RECORDS,
} from '../data/academics';
import {
  computeCreditRow,
  computePriorAuditProgress,
  CreditTrackerFilter,
  filterCreditRows,
  sumEarnedCredits,
} from '../utils/academicsCalc';
import { CumulativeCreditsChart, GpaTrendChart } from '../components/AcademicCharts';

const TRACKER_FILTERS: CreditTrackerFilter[] = ['all', 'unmet', 'major', 'general'];
const COURSE_TABS: CourseTrack[] = ['primary', 'chinese', 'aiAgent', 'freeElective'];

export function AcademicsPage() {
  const { locale, t, pick } = useLanguage();
  const [trackerFilter, setTrackerFilter] = useState<CreditTrackerFilter>('all');
  const [activeCourseTab, setActiveCourseTab] = useState<CourseTrack>('primary');

  const computedRows = useMemo(() => CREDIT_TRACKER_ROWS.map(computeCreditRow), []);
  const filteredRows = useMemo(
    () => filterCreditRows(computedRows, trackerFilter),
    [computedRows, trackerFilter]
  );

  const totalConfirmedEarned = sumEarnedCredits(CREDIT_TRACKER_ROWS);
  const priorProgressPct = computePriorAuditProgress(
    ACADEMIC_META.confirmedEarnedCredits,
    ACADEMIC_META.priorAuditTotalThreshold
  );

  const coursesForTab = useMemo(
    () => COURSEWORK.filter((c) => c.track === activeCourseTab),
    [activeCourseTab]
  );

  return (
    <div className="bg-[#FAF9FC] pb-24">
      {/* Page Header */}
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {t.nav.academics} · {ACADEMIC_META.transcriptDate}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.academics.title}
          </h1>
          <p className="mt-4 text-base text-[#5B526B] max-w-3xl leading-relaxed">
            {t.pages.academics.subtitle}
          </p>

          {/* Key KPI Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-5">
              <p className="text-xs text-[#5B526B]">GPA</p>
              <p className="mt-2 font-editorial text-4xl sm:text-[2.6rem] font-medium text-[#211B2C] leading-none">
                {ACADEMIC_META.cumulativeGpa.toFixed(2)}{' '}
                <span className="text-base text-[#5B526B]">/ 4.50</span>
              </p>
            </div>
            <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-5">
              <p className="text-xs text-[#5B526B]">{t.pages.academics.columns.percentage}</p>
              <p className="mt-2 font-editorial text-4xl sm:text-[2.6rem] font-medium text-[#211B2C] leading-none">
                {ACADEMIC_META.percentageScore.toFixed(2)}{' '}
                <span className="text-base text-[#5B526B]">/ 100</span>
              </p>
            </div>
            <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-5">
              <p className="text-xs text-[#5B526B]">{t.pages.academics.totalRowLabel}</p>
              <p className="mt-2 font-editorial text-4xl sm:text-[2.6rem] font-medium text-[#211B2C] leading-none">
                {totalConfirmedEarned}
              </p>
            </div>
            <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-5">
              <p className="text-xs text-[#5B526B]">{t.academicsSummary.totalCreditsLabel}</p>
              <p className="mt-2 font-editorial text-4xl sm:text-[2.6rem] font-medium text-[#6D4EA6] leading-none">
                {priorProgressPct}%{' '}
                <span className="text-base text-[#5B526B]">(103/120)</span>
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#9273C9]/30 bg-white/90 p-4 text-xs sm:text-sm leading-relaxed text-[#5B526B]">
            {t.pages.academics.sourceBanner}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 space-y-16 pt-14">
        {/* 1. Charts Section */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-6 sm:p-8">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C]">
              {t.pages.academics.gpaChartTitle}
            </h2>
            <p className="mt-1.5 text-xs text-[#5B526B]">{t.pages.academics.gpaChartSub}</p>
            <div className="mt-6">
              <GpaTrendChart />
            </div>
          </div>

          <div className="rounded-2xl border border-[#211B2C]/8 bg-white p-6 sm:p-8">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#211B2C]">
              {t.pages.academics.creditsChartTitle}
            </h2>
            <p className="mt-1.5 text-xs text-[#5B526B]">{t.pages.academics.creditsChartSub}</p>
            <div className="mt-6">
              <CumulativeCreditsChart />
            </div>
          </div>
        </section>

        {/* 2. Semester Academic Records Table */}
        <section aria-labelledby="semester-records-heading">
          <h2
            id="semester-records-heading"
            className="font-editorial text-3xl font-medium text-[#211B2C]"
          >
            {t.pages.academics.semesterTableTitle}
          </h2>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-[#211B2C]/8 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-[#211B2C]/8 bg-[#F4F1FA]/80 text-xs font-semibold text-[#5B526B]">
                <tr>
                  <th scope="col" className="px-5 py-3.5">{t.pages.academics.columns.semester}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.columns.credits}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.columns.gpa}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.columns.percentage}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.columns.rank}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#211B2C]/6">
                {SEMESTER_RECORDS.map((sem) => (
                  <tr key={sem.id} className="hover:bg-[#FAF9FC]">
                    <td className="px-5 py-3.5 font-medium text-[#211B2C]">
                      {pick(sem.semester)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#211B2C]">
                      {sem.credits}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#211B2C]">
                      {sem.gpaDisplay}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#5B526B]">
                      {sem.percentage !== null ? sem.percentage.toFixed(2) : '—'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#5B526B]">
                      {sem.rank ?? '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-[#211B2C]/12 bg-[#F4F1FA]/60 font-semibold text-[#211B2C]">
                <tr>
                  <td className="px-5 py-3.5">{t.pages.academics.totalRowLabel}</td>
                  <td className="px-5 py-3.5 text-right font-data">{ACADEMIC_META.confirmedEarnedCredits}</td>
                  <td className="px-5 py-3.5 text-right font-data">{ACADEMIC_META.cumulativeGpa.toFixed(2)}</td>
                  <td className="px-5 py-3.5 text-right font-data">{ACADEMIC_META.percentageScore.toFixed(2)}</td>
                  <td className="px-5 py-3.5 text-right font-data">—</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        {/* 3. Credit Attainment Tracker Table + Filter Controls */}
        <section aria-labelledby="credit-tracker-heading">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                id="credit-tracker-heading"
                className="font-editorial text-3xl font-medium text-[#211B2C]"
              >
                {t.pages.academics.trackerTitle}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#5B526B] max-w-2xl">
                {t.pages.academics.trackerSub}
              </p>
            </div>

            {/* Filter Buttons */}
            <div
              role="group"
              aria-label="Credit tracker filters"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#211B2C]/10 bg-[#F3F0F9] p-1 self-start"
            >
              {TRACKER_FILTERS.map((key) => {
                const active = trackerFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTrackerFilter(key)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#211B2C] text-white shadow-xs'
                        : 'text-[#5B526B] hover:text-[#211B2C]'
                    }`}
                  >
                    {t.pages.academics.filters[key]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-[#211B2C]/8 bg-white">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#211B2C]/8 bg-[#F4F1FA]/80 text-xs font-semibold text-[#5B526B]">
                <tr>
                  <th scope="col" className="px-5 py-3.5">{t.pages.academics.trackerColumns.status}</th>
                  <th scope="col" className="px-5 py-3.5">{t.pages.academics.trackerColumns.category}</th>
                  <th scope="col" className="px-5 py-3.5">{t.pages.academics.trackerColumns.area}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.trackerColumns.required}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.trackerColumns.earned}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.trackerColumns.remaining}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.trackerColumns.progress}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#211B2C]/6">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAF9FC]">
                    <td className="px-5 py-3.5 text-xs font-medium whitespace-nowrap">
                      <span
                        className={
                          row.status === 'met'
                            ? 'text-emerald-700'
                            : row.status === 'inProgress'
                              ? 'text-[#6D4EA6]'
                              : 'text-[#5B526B]'
                        }
                      >
                        {t.pages.academics.statusLabels[row.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-[#5B526B] whitespace-nowrap">
                      {pick(row.category)}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#211B2C]">
                      {pick(row.area)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#5B526B]">
                      {row.required !== null ? row.required : t.pages.academics.notApplicable}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data font-semibold text-[#211B2C]">
                      {row.earned}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#5B526B]">
                      {row.remaining !== null ? row.remaining : t.pages.academics.notApplicable}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#211B2C]">
                      {row.progress !== null ? `${row.progress.toFixed(1)}%` : t.pages.academics.notApplicable}
                    </td>
                  </tr>
                ))}
              </tbody>
              {trackerFilter === 'all' && (
                <tfoot className="border-t border-[#211B2C]/12 bg-[#F4F1FA]/60 font-semibold text-[#211B2C]">
                  <tr>
                    <td colSpan={4} className="px-5 py-3.5">
                      {t.pages.academics.totalRowLabel} (13 rows)
                    </td>
                    <td className="px-5 py-3.5 text-right font-data">{totalConfirmedEarned}</td>
                    <td colSpan={2} className="px-5 py-3.5 text-right font-data text-xs font-normal text-[#5B526B]">
                      103 / 120 = {priorProgressPct}%
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          {/* Separate Non-Additive AI Agent Development Info Card */}
          <div className="mt-6 rounded-2xl border border-[#9273C9]/35 bg-[#F4F1FA]/90 p-6 sm:p-7">
            <p className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
              {t.pages.academics.aiAgentCard.kicker}
            </p>
            <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#211B2C]">
              {t.pages.academics.aiAgentCard.title}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4 border border-[#211B2C]/6">
                <p className="text-xs text-[#5B526B]">{t.pages.academics.aiAgentCard.confirmedLabel}</p>
                <p className="mt-1 text-sm font-semibold text-[#211B2C]">
                  {t.pages.academics.aiAgentCard.confirmedValue}
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-[#211B2C]/6">
                <p className="text-xs text-[#5B526B]">{t.pages.academics.aiAgentCard.pendingLabel}</p>
                <p className="mt-1 text-sm font-semibold text-[#6D4EA6]">
                  {t.pages.academics.aiAgentCard.pendingValue}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#5B526B]">
              {t.pages.academics.aiAgentCard.note}
            </p>
          </div>
        </section>

        {/* 4. Selected Coursework by Major Track */}
        <section aria-labelledby="coursework-heading">
          <h2
            id="coursework-heading"
            className="font-editorial text-3xl font-medium text-[#211B2C]"
          >
            {t.pages.academics.courseworkTitle}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5B526B]">
            {t.pages.academics.courseworkSub}
          </p>

          <div
            role="tablist"
            aria-label="Coursework by academic track"
            className="mt-6 flex flex-wrap gap-2"
          >
            {COURSE_TABS.map((tab) => {
              const active = activeCourseTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCourseTab(tab)}
                  className={`cursor-pointer rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#211B2C] text-white'
                      : 'border border-[#211B2C]/10 bg-white text-[#5B526B] hover:text-[#211B2C]'
                  }`}
                >
                  {t.pages.academics.courseTabs[tab]}
                </button>
              );
            })}
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-[#211B2C]/8 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-[#211B2C]/8 bg-[#F4F1FA]/80 text-xs font-semibold text-[#5B526B]">
                <tr>
                  <th scope="col" className="px-5 py-3.5">{t.pages.academics.courseColumns.course}</th>
                  <th scope="col" className="px-5 py-3.5">{t.pages.academics.courseColumns.term}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.courseColumns.credits}</th>
                  <th scope="col" className="px-5 py-3.5 text-right">{t.pages.academics.courseColumns.grade}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#211B2C]/6">
                {coursesForTab.map((course) => (
                  <tr key={course.id} className="hover:bg-[#FAF9FC]">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#211B2C]">{pick(course.name)}</p>
                      {locale !== 'ko' && course.originalName !== pick(course.name) && (
                        <p className="mt-0.5 text-xs text-[#5B526B]">{course.originalName}</p>
                      )}
                    </td>
                    <td className="px-5 py-3.5 font-data text-xs text-[#5B526B] whitespace-nowrap">
                      {course.term}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data text-[#211B2C]">
                      {course.credits}
                    </td>
                    <td className="px-5 py-3.5 text-right font-data">
                      {course.pending ? (
                        <span className="text-xs font-medium text-[#6D4EA6]">
                          {t.pages.academics.pendingGrade}
                        </span>
                      ) : (
                        <span className="font-semibold text-[#211B2C]">{course.grade}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {activeCourseTab === 'aiAgent' && (
            <p className="mt-3 text-xs text-[#5B526B]">{t.pages.academics.pendingCourseNote}</p>
          )}
        </section>
      </div>
    </div>
  );
}
