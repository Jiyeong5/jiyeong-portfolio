import { useState } from 'react';
import { Compass, Layers, Rocket, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CORE_VALUES, GOALS, GROWTH_JOURNEY } from '../data/profile';
import { CloudBackdrop } from './CloudBackdrop';

export function GrowthJourneySection({ compact = false }: { compact?: boolean }) {
  const { locale, t, pick } = useLanguage();
  const icons = [Compass, Layers, Rocket, Sparkles];

  return (
    <section
      aria-labelledby="journey-heading"
      className={`relative overflow-hidden gertin-journey-sky sky-grain ${
        compact ? 'py-20 sm:py-24' : 'py-24 sm:py-32'
      }`}
    >
      <CloudBackdrop variant="journey" fadeToColor="#FAF9FC" />

      <div className="relative z-10 mx-auto max-w-[960px] px-5 sm:px-8 pb-14">
        <div className="text-center text-white">
          <p className="text-xs font-medium tracking-[0.18em] text-white/80">
            {t.journeySection.kicker}
          </p>
          <h2
            id="journey-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-white"
          >
            {t.journeySection.headingLead}{' '}
            <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#F7E5EF]`}>
              {t.journeySection.headingEmphasis}
            </span>
          </h2>
        </div>

        <ol className="mt-12 space-y-4">
          {GROWTH_JOURNEY.map((step, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li
                key={step.year}
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 rounded-2xl bg-white/95 p-6 sm:p-7 text-[#211B2C] shadow-[0_14px_40px_rgba(33,27,44,0.12)] backdrop-blur-sm"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#9273C9] to-[#6D4EA6] text-white shadow-sm">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5B526B]">
                    <span className="font-data font-semibold text-[#6D4EA6]">
                      {step.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#211B2C]">{step.theme}</span>
                    {step.isPlan && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#6D4EA6]">
                          {t.journeySection.planBadge}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#211B2C]/88">
                    {pick(step.description)}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-6 text-center text-xs text-white/90">
          {t.journeySection.planNote}
        </p>
      </div>
    </section>
  );
}

export function GoalsVisionSection() {
  const { locale, t, pick } = useLanguage();
  const [activeHorizon, setActiveHorizon] = useState<'short' | 'long'>('short');

  const shortGoals = GOALS.filter((g) => g.horizon === 'short');
  const longGoals = GOALS.filter((g) => g.horizon === 'long');

  return (
    <section aria-labelledby="goals-heading" className="py-20 sm:py-28 bg-[#FAF9FC]">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
            {t.goalsSection.kicker}
          </p>
          <h2
            id="goals-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#211B2C]"
          >
            {t.goalsSection.headingLead}{' '}
            <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
              {t.goalsSection.headingEmphasis}
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#5B526B]">{t.goalsSection.futureNotice}</p>

          {/* Segmented Horizon Toggle (Gertin pricing toggle adaptation) */}
          <div className="mt-7 inline-flex items-center rounded-xl border border-[#211B2C]/10 bg-[#F3F0F9] p-1">
            <button
              type="button"
              onClick={() => setActiveHorizon('short')}
              aria-pressed={activeHorizon === 'short'}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                activeHorizon === 'short'
                  ? 'bg-[#211B2C] text-white shadow-xs'
                  : 'text-[#5B526B] hover:text-[#211B2C]'
              }`}
            >
              {t.goalsSection.shortTab}
            </button>
            <button
              type="button"
              onClick={() => setActiveHorizon('long')}
              aria-pressed={activeHorizon === 'long'}
              className={`cursor-pointer rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                activeHorizon === 'long'
                  ? 'bg-[#211B2C] text-white shadow-xs'
                  : 'text-[#5B526B] hover:text-[#211B2C]'
              }`}
            >
              {t.goalsSection.longTab}
            </button>
          </div>
        </div>

        {/* Dual Light / Dark Gertin-style Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
          {/* Short-term Card (Light) */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-8 sm:p-10 transition-all duration-200 ${
              activeHorizon === 'short'
                ? 'border-[#9273C9] bg-white shadow-[0_14px_40px_rgba(109,78,166,0.10)]'
                : 'border-[#211B2C]/10 bg-white/80 opacity-85 hover:opacity-100'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-data text-xs tracking-wider text-[#6D4EA6]">
                  01 · {t.goalsSection.planTag}
                </span>
                <span className="text-xs text-[#5B526B]">{t.goalsSection.shortTab}</span>
              </div>
              <h3 className="mt-4 font-editorial text-3xl font-medium text-[#211B2C]">
                {t.goalsSection.shortCardTitle}
              </h3>
              <p className="mt-2 text-sm text-[#5B526B] leading-relaxed">
                {t.goalsSection.shortCardSub}
              </p>

              <ul className="mt-8 space-y-4 border-t border-[#211B2C]/8 pt-6">
                {shortGoals.map((goal) => (
                  <li key={goal.id} className="text-[15px] leading-relaxed text-[#211B2C]/90">
                    {goal.category && (
                      <span className="font-semibold text-[#6D4EA6] mr-2">
                        {pick(goal.category)} ·
                      </span>
                    )}
                    <span>{pick(goal.text)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Long-term Card (Obsidian Dark) */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-8 sm:p-10 text-white transition-all duration-200 ${
              activeHorizon === 'long'
                ? 'border-[#9273C9] bg-[#140F20] shadow-[0_18px_46px_rgba(20,15,32,0.28)]'
                : 'border-white/10 bg-[#181224] opacity-90 hover:opacity-100'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-data text-xs tracking-wider text-[#E5DAFA]">
                  02 · {t.goalsSection.planTag}
                </span>
                <span className="text-xs text-white/70">{t.goalsSection.longTab}</span>
              </div>
              <h3 className="mt-4 font-editorial text-3xl font-medium text-white">
                {t.goalsSection.longCardTitle}
              </h3>
              <p className="mt-2 text-sm text-white/72 leading-relaxed">
                {t.goalsSection.longCardSub}
              </p>

              <ul className="mt-8 space-y-4 border-t border-white/10 pt-6">
                {longGoals.map((goal, idx) => (
                  <li key={goal.id} className="flex gap-3 text-[15px] leading-relaxed text-white/90">
                    <span className="font-data text-xs text-[#E5DAFA]/70 pt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{pick(goal.text)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CoreValuesSection() {
  const { locale, t, pick } = useLanguage();

  return (
    <section aria-labelledby="values-heading" className="py-20 sm:py-28 bg-[#F4F1FA]/65 border-y border-[#211B2C]/6">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
            {t.coreValuesSection.kicker}
          </p>
          <h2
            id="values-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-[#211B2C]"
          >
            {t.coreValuesSection.headingLead}{' '}
            <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
              {t.coreValuesSection.headingEmphasis}
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((val, idx) => (
            <article
              key={val.character}
              className="flex flex-col justify-between rounded-2xl border border-[#211B2C]/8 bg-white p-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-baseline justify-between">
                  <span className="font-editorial text-5xl font-medium text-[#211B2C]">
                    {val.character}
                  </span>
                  <span className="font-data text-xs text-[#5B526B]">0{idx + 1}</span>
                </div>
                <p className="mt-5 font-editorial text-xl italic text-[#6D4EA6]">
                  {val.englishVerb}
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#211B2C]">
                  {pick(val.title)}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5B526B]">
                {pick(val.description)}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-[#5B526B] max-w-3xl">
          {t.coreValuesSection.mottoNote}
        </p>
      </div>
    </section>
  );
}
