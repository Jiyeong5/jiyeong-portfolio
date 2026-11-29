import { useLanguage } from '../context/LanguageContext';
import { ABOUT_PARAGRAPHS, MAJORS, PROFILE } from '../data/profile';
import {
  CoreValuesSection,
  GoalsVisionSection,
  GrowthJourneySection,
} from '../components/PortfolioSections';

export function AboutPage() {
  const { locale, t, pick } = useLanguage();

  return (
    <div className="bg-[#FAF9FC]">
      {/* Page Header */}
      <section className="border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA] to-[#FAF9FC] py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-[#6D4EA6]">
            {PROFILE.brand} · {t.nav.about}
          </p>
          <h1 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#211B2C]">
            {t.pages.about.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#5B526B] max-w-2xl leading-relaxed">
            {t.pages.about.subtitle}
          </p>
        </div>
      </section>

      {/* Full Narrative & Profile Card */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Full 3-paragraph Introduction */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <h2 className="font-editorial text-3xl font-medium text-[#211B2C]">
                {t.pages.about.bioHeading}
              </h2>
              <div className="mt-6 space-y-5 text-[15.5px] leading-[1.82] text-[#211B2C]/88">
                {ABOUT_PARAGRAPHS[locale].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Structured Profile Photo, Overview & Majors Sidebar */}
            <aside className="order-1 lg:order-2 lg:col-span-5 space-y-5">
              {/* Unified Vertical Profile Area: Portrait + Profile Summary */}
              <div className="overflow-hidden rounded-[20px] border border-[#211B2C]/8 bg-white shadow-[0_12px_36px_rgba(33,27,44,0.06)]">
                {/* Profile Portrait */}
                <div className="flex justify-center border-b border-[#211B2C]/8 bg-gradient-to-b from-[#F4F1FA]/80 to-white px-7 pt-8 pb-6">
                  <div className="w-full max-w-[232px] sm:max-w-[248px] lg:max-w-[260px] overflow-hidden rounded-[18px] border border-[#211B2C]/8 bg-white shadow-[0_14px_34px_rgba(33,27,44,0.10)]">
                    <img
                      src="/images/profile.jpg"
                      alt={`${pick(PROFILE.name)} (${PROFILE.displayName})`}
                      width={1707}
                      height={2276}
                      className="block w-full h-auto"
                    />
                  </div>
                </div>

                {/* Profile Summary */}
                <div className="p-7">
                  <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                    {t.pages.about.profileCardTitle}
                  </h2>
                  <dl className="mt-5 divide-y divide-[#211B2C]/8 text-sm">
                    <div className="py-3.5">
                      <dt className="text-xs text-[#5B526B]">Name</dt>
                      <dd className="mt-1 font-medium text-[#211B2C]">
                        {pick(PROFILE.name)} ({PROFILE.displayName})
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs text-[#5B526B]">{t.pages.about.universityLabel}</dt>
                      <dd className="mt-1 font-medium text-[#211B2C]">
                        {pick(PROFILE.university)}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs text-[#5B526B]">{t.pages.about.attendanceLabel}</dt>
                      <dd className="mt-1 font-data text-[13.5px] text-[#211B2C]">
                        {pick(PROFILE.attendance)}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs text-[#5B526B]">{t.pages.about.identityLabel}</dt>
                      <dd className="mt-1 text-[#211B2C] leading-relaxed">
                        {pick(PROFILE.identity)}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="rounded-[20px] border border-[#211B2C]/8 bg-[#F4F1FA]/80 p-7">
                <h2 className="text-xs font-semibold tracking-wider text-[#6D4EA6]">
                  {t.aboutSection.majorsTitle}
                </h2>
                <ul className="mt-4 space-y-3.5">
                  {MAJORS.map((m) => (
                    <li key={m.id} className="border-b border-[#211B2C]/8 pb-3 last:border-0 last:pb-0">
                      <p className="text-xs text-[#5B526B]">{pick(m.role)}</p>
                      <p className="mt-0.5 font-medium text-[#211B2C]">{pick(m.name)}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11.5px] leading-relaxed text-[#5B526B]">
                  {t.aboutSection.translationNote}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Growth Journey */}
      <GrowthJourneySection compact />

      {/* Core Values */}
      <CoreValuesSection />

      {/* Goals & Vision */}
      <GoalsVisionSection />
    </div>
  );
}
