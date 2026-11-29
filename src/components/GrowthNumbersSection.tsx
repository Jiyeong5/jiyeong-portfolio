import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GROWTH_METRICS } from '../data/profile';
import {
  computeMetricFrame,
  computeStaggeredProgress,
  formatMetricValue,
} from '../utils/countUp';

const STAGGER_MS = 70;

export function GrowthNumbersSection() {
  const { locale, t, pick } = useLanguage();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const hasTriggeredRef = useRef(false);

  const [animationState, setAnimationState] = useState<'idle' | 'running' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'idle';
  });

  const [displayValues, setDisplayValues] = useState<string[]>(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return GROWTH_METRICS.map((m) =>
      prefersReduced
        ? m.value
        : formatMetricValue(m.startValue ?? 0, m.decimals)
    );
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      hasTriggeredRef.current = true;
      setDisplayValues(GROWTH_METRICS.map((m) => m.value));
      setAnimationState('done');
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    let rafId = 0;

    const startCountUp = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;

      setAnimationState('running');
      const startTime = performance.now();
      const totalAnimationMs = Math.max(
        ...GROWTH_METRICS.map((m, idx) => idx * STAGGER_MS + m.durationMs)
      );

      const step = (now: number) => {
        const elapsed = now - startTime;

        const nextValues = GROWTH_METRICS.map((metric, idx) => {
          const progress = computeStaggeredProgress(
            elapsed,
            idx * STAGGER_MS,
            metric.durationMs
          );
          return computeMetricFrame(
            metric.startValue ?? 0,
            metric.numericTarget,
            progress,
            metric.decimals
          );
        });

        setDisplayValues(nextValues);

        if (elapsed < totalAnimationMs) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplayValues(GROWTH_METRICS.map((m) => m.value));
          setAnimationState('done');
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === 'undefined') {
      startCountUp();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startCountUp();
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      data-testid="growth-numbers-section"
      data-animation-state={animationState}
      className="mt-20"
    >
      <div>
        <p className="text-xs font-medium tracking-[0.16em] text-[#6D4EA6]">
          {t.numbersSection.kicker}
        </p>
        <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#211B2C]">
          {t.numbersSection.headingLead}{' '}
          <span className={`${locale === 'en' ? 'italic ' : ''}font-normal text-[#6D4EA6]`}>
            {t.numbersSection.headingEmphasis}
          </span>
        </h3>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
        {GROWTH_METRICS.map((metric, index) => {
          const displayed = displayValues[index] ?? metric.value;
          const label = pick(metric.label);
          const description = metric.description ? pick(metric.description) : null;

          if (metric.featured) {
            return (
              <div
                key={metric.id}
                data-testid={`growth-metric-card-${metric.id}`}
                className="gertin-stat-accent relative flex min-h-[212px] flex-col items-center justify-center overflow-hidden rounded-2xl px-6 py-7 text-center text-white shadow-[0_16px_38px_rgba(109,78,166,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 left-1/2 h-32 w-48 -translate-x-1/2 rounded-full bg-white/15 blur-2xl"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex items-baseline justify-center gap-1.5">
                    <span className="font-editorial text-[3.25rem] sm:text-[3.5rem] font-medium tracking-tight leading-none tabular-nums">
                      {displayed}
                    </span>
                    {metric.suffix && (
                      <span className="font-editorial text-lg text-white/80 tabular-nums">
                        {metric.suffix}
                      </span>
                    )}
                  </div>

                  <p className="mt-3.5 text-sm font-semibold tracking-tight text-white">
                    {label}
                  </p>

                  {description && (
                    <p className="mt-1.5 max-w-[240px] text-[12px] leading-[1.55] text-white/84 break-keep text-balance">
                      {description}
                    </p>
                  )}
                </div>
              </div>
            );
          }

          return (
            <div
              key={metric.id}
              data-testid={`growth-metric-card-${metric.id}`}
              className="group relative flex min-h-[212px] flex-col items-center justify-center rounded-2xl border border-[#211B2C]/8 bg-white px-6 py-7 text-center shadow-[0_6px_22px_rgba(33,27,44,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9273C9]/40 hover:shadow-[0_14px_34px_rgba(109,78,166,0.09)]"
            >
              <div className="flex flex-col items-center">
                <div className="flex items-baseline justify-center gap-1.5">
                  <span className="font-editorial text-[3.25rem] sm:text-[3.5rem] font-medium tracking-tight text-[#211B2C] leading-none tabular-nums transition-colors duration-300 group-hover:text-[#5B3D96]">
                    {displayed}
                  </span>
                  {metric.suffix && (
                    <span className="font-editorial text-lg text-[#6D6280] tabular-nums">
                      {metric.suffix}
                    </span>
                  )}
                </div>

                <p className="mt-3.5 text-sm font-semibold tracking-tight text-[#211B2C]">
                  {label}
                </p>

                {description && (
                  <p className="mt-1.5 max-w-[240px] text-[12px] leading-[1.55] text-[#635975] break-keep text-balance">
                    {description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
