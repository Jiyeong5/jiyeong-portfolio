import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MAJORS, PROFILE } from '../data/profile';
import { GertinButton } from './GertinButton';
import { VolumetricClouds } from './VolumetricClouds';

interface FloatingKeywordConfig {
  label: string;
  positionClass: string;
  floatAnim: string;
  duration: string;
  delay: string;
  depthX: number;
  depthY: number;
}

const FLOATING_KEYWORDS: FloatingKeywordConfig[] = [
  {
    label: 'Physical AI',
    positionClass: 'top-[15%] left-[8%] xl:left-[14%]',
    floatAnim: 'hero-float-a',
    duration: '9.2s',
    delay: '-1.6s',
    depthX: 22,
    depthY: 15,
  },
  {
    label: 'Robotics',
    positionClass: 'top-[20%] right-[8%] xl:right-[14%]',
    floatAnim: 'hero-float-b',
    duration: '10.8s',
    delay: '-4.5s',
    depthX: -24,
    depthY: 18,
  },
  {
    label: 'Robot Learning',
    positionClass: 'top-[47%] left-[4%] xl:left-[9%]',
    floatAnim: 'hero-float-c',
    duration: '9.8s',
    delay: '-6.3s',
    depthX: 28,
    depthY: -14,
  },
  {
    label: 'AI Agents',
    positionClass: 'top-[54%] right-[6%] xl:right-[13%]',
    floatAnim: 'hero-float-d',
    duration: '8.4s',
    delay: '-2.9s',
    depthX: -26,
    depthY: -16,
  },
  {
    label: 'Electronics',
    positionClass: 'bottom-[23%] left-[12%] xl:left-[18%]',
    floatAnim: 'hero-float-e',
    duration: '11.6s',
    delay: '-5.8s',
    depthX: 18,
    depthY: -20,
  },
];

const AMBIENT_MOTES = [
  { top: '12%', left: '21%', size: 2.5, dur: '6.5s', delay: '-1.2s' },
  { top: '24%', left: '75%', size: 2.5, dur: '8.2s', delay: '-3.8s' },
  { top: '37%', left: '17%', size: 2, dur: '7.4s', delay: '-2.1s' },
  { top: '19%', left: '54%', size: 2.5, dur: '9.1s', delay: '-4.9s' },
  { top: '59%', left: '83%', size: 3, dur: '7.8s', delay: '-0.8s' },
  { top: '42%', left: '89%', size: 2, dur: '6.8s', delay: '-5.4s' },
  { top: '65%', left: '28%', size: 2.5, dur: '8.6s', delay: '-2.9s' },
  { top: '16%', left: '38%', size: 1.8, dur: '7.1s', delay: '-3.1s' },
  { top: '31%', left: '66%', size: 2, dur: '8.9s', delay: '-1.7s' },
];

export function HeroSection() {
  const { locale, t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      section.style.setProperty('--mx', '0');
      section.style.setProperty('--my', '0');
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;

    const tick = () => {
      currentX += (targetX - currentX) * 0.065;
      currentY += (targetY - currentY) * 0.065;
      section.style.setProperty('--mx', currentX.toFixed(4));
      section.style.setProperty('--my', currentY.toFixed(4));

      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      scheduleTick();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-testid="hero-section"
      style={{ '--mx': 0, '--my': 0 } as React.CSSProperties}
      className="hero-stage relative min-h-[700px] sm:min-h-[760px] lg:min-h-[840px] flex items-center justify-center overflow-hidden pt-14 pb-44 sm:pt-20 sm:pb-52 lg:pb-60 text-white"
    >
      {/* ================================================================
          LAYER 1: ANIMATED AURORA GRADIENT SKY (Deep Contrast + Fluid Light)
          ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-8%] hero-parallax-aurora"
      >
        {/* Deep indigo-violet cosmic canvas */}
        <div className="absolute inset-0 hero-aurora-base" />

        {/* Deep indigo & royal violet tonal pools (contrast anchors) */}
        <div className="hero-aurora-lobe hero-aurora-lobe-indigo" />
        <div className="hero-aurora-lobe hero-aurora-lobe-indigo-left" />
        <div className="hero-aurora-lobe hero-aurora-lobe-violet-core" />

        {/* Luminous warm peach, rose-pink, lavender & coral aurora light lobes */}
        <div className="hero-aurora-lobe hero-aurora-lobe-lavender" />
        <div className="hero-aurora-lobe hero-aurora-lobe-rose" />
        <div className="hero-aurora-lobe hero-aurora-lobe-peach" />
        <div className="hero-aurora-lobe hero-aurora-lobe-coral" />

        {/* Sweeping translucent aurora curtain */}
        <div className="hero-aurora-ribbon" />

        {/* Fine atmospheric starlight grain */}
        <div className="absolute inset-0 sky-grain opacity-75" />
      </div>

      {/* ================================================================
          LAYER 2: DELICATE ORBITAL ARCS & SPARSE AMBIENT LIGHT MOTES
          ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-parallax-orbits"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 860"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="hero-arc-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="68%" stopColor="#F7E5EF" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-arc-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#E5DAFA" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Sweeping gossamer orbital curves matching Gertin's delicate sky rings */}
          <ellipse
            cx="710"
            cy="420"
            rx="470"
            ry="345"
            transform="rotate(-14 710 420)"
            stroke="url(#hero-arc-grad-1)"
            strokeWidth="1.05"
          />
          <ellipse
            cx="700"
            cy="460"
            rx="650"
            ry="435"
            transform="rotate(10 700 460)"
            stroke="url(#hero-arc-grad-2)"
            strokeWidth="0.85"
          />
          <path
            d="M 190 610 Q 520 110 1240 210"
            stroke="url(#hero-arc-grad-1)"
            strokeWidth="0.85"
            strokeOpacity="0.58"
          />
        </svg>

        {/* Sparse twinkling ambient starlight particles */}
        {AMBIENT_MOTES.map((mote, idx) => (
          <span
            key={idx}
            style={{
              top: mote.top,
              left: mote.left,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDuration: mote.dur,
              animationDelay: mote.delay,
            }}
            className="hero-ambient-mote absolute rounded-full bg-white"
          />
        ))}
      </div>

      {/* ================================================================
          LAYER 3: ANIMATED ATMOSPHERIC MIST (Soft Translucent Light Veils)
          ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-parallax-mist"
      >
        <div className="hero-mist-veil hero-mist-veil-1" />
        <div className="hero-mist-veil hero-mist-veil-2" />
        <div className="hero-mist-veil hero-mist-veil-3" />
      </div>

      {/* ================================================================
          LAYER 4: LUMINOUS & VOLUMETRIC MULTI-LAYER CUMULUS CLOUDS
          ================================================================ */}
      <VolumetricClouds />

      {/* ================================================================
          LAYER 5: FLOATING KEYWORDS (Gertin Ethereal Glass + Luminous Square Dot)
          ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 max-w-[1440px] mx-auto z-10"
      >
        {FLOATING_KEYWORDS.map((kw) => (
          <div
            key={kw.label}
            style={
              {
                '--kw-dx': `${kw.depthX}px`,
                '--kw-dy': `${kw.depthY}px`,
              } as React.CSSProperties
            }
            className={`hero-keyword-parallax absolute ${kw.positionClass}`}
          >
            <div
              style={{
                animationName: kw.floatAnim,
                animationDuration: kw.duration,
                animationDelay: kw.delay,
              }}
              className="hero-keyword-float inline-flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-[13px] font-medium tracking-[0.015em] text-white/95"
            >
              <span className="hero-keyword-dot h-[5px] w-[5px] rounded-[1.5px] bg-white shrink-0" />
              <span>{kw.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ================================================================
          LAYER 6: SUBTLE READABILITY VEIL + MAIN TYPOGRAPHY & ACTIONS
          ================================================================ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15] hero-readability-veil"
      />

      <div className="relative z-20 mx-auto max-w-[860px] px-5 sm:px-8 text-center">
        <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium tracking-[0.2em] text-white/94 drop-shadow-[0_1px_12px_rgba(24,14,72,0.34)]">
          <span>{PROFILE.displayName}</span>
          <span aria-hidden="true" className="text-white/65">·</span>
          <span>{PROFILE.subtitle}</span>
        </p>

        <h1
          className={`mt-5 font-editorial font-medium tracking-tight text-white drop-shadow-[0_4px_26px_rgba(24,14,72,0.28)] ${
            locale === 'en'
              ? 'text-5xl sm:text-6xl lg:text-[4.65rem] leading-[1.06]'
              : 'text-4xl sm:text-5xl lg:text-[3.85rem] leading-[1.16]'
          }`}
        >
          {pick(PROFILE.heroTitle)}
        </h1>

        <p className="mt-6 text-sm sm:text-base text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_14px_rgba(24,14,72,0.28)]">
          {pick(PROFILE.identity)} · {pick(PROFILE.university)} ({pick(PROFILE.attendance)})
        </p>

        {/* Three Majors Summary (clean unboxed metadata) */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-white/92 drop-shadow-[0_1px_10px_rgba(24,14,72,0.26)]">
          {MAJORS.map((m, idx) => (
            <span key={m.id} className="inline-flex items-center gap-3">
              <span>{pick(m.name)}</span>
              {idx < MAJORS.length - 1 && (
                <span aria-hidden="true" className="text-white/55">
                  /
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Responsive Floating Keywords Row for Mobile & Tablet (< lg) */}
        <div
          aria-hidden="true"
          className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:hidden"
        >
          {FLOATING_KEYWORDS.map((kw, idx) => (
            <span
              key={kw.label}
              style={{
                animationName: idx % 2 === 0 ? 'hero-float-mobile-a' : 'hero-float-mobile-b',
                animationDuration: `${6.8 + idx * 0.9}s`,
                animationDelay: `${-idx * 1.1}s`,
              }}
              className="hero-keyword-float inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11.5px] font-medium text-white/95"
            >
              <span className="hero-keyword-dot h-[4px] w-[4px] rounded-[1px] bg-white shrink-0" />
              <span>{kw.label}</span>
            </span>
          ))}
        </div>

        {/* Primary & Secondary Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <GertinButton to="/projects" variant="light">
            {t.hero.ctaProjects}
          </GertinButton>
          <Link
            to="/about"
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-white/95 underline decoration-white/50 underline-offset-4 hover:decoration-white transition-colors drop-shadow-[0_1px_12px_rgba(24,14,72,0.3)]"
          >
            {t.hero.ctaAbout}
          </Link>
        </div>
      </div>
    </section>
  );
}
