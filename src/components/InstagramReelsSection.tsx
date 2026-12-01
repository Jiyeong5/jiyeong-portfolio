import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Film, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectInstagramReel } from '../data/projects';

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

interface InstagramReelsSectionProps {
  reels: ProjectInstagramReel[];
}

const EMBED_SCRIPT_ID = 'instagram-official-embed-script';
const EMBED_SCRIPT_SRC = 'https://www.instagram.com/embed.js';

export function InstagramReelsSection({ reels }: InstagramReelsSectionProps) {
  const { locale, t, pick } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadEmbed, setShouldLoadEmbed] = useState(false);

  const d = t.pages.projects.detail;

  // Lazy-load Instagram's official embed.js only when the section enters viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadEmbed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadEmbed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Load official Instagram embed.js once and process blockquotes safely
  useEffect(() => {
    if (!shouldLoadEmbed || reels.length === 0) return;

    const processEmbeds = () => {
      try {
        window.instgrm?.Embeds?.process();
      } catch {
        // Fallback card inside blockquote remains usable if embed processing fails
      }
    };

    const existing = document.getElementById(EMBED_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      if (window.instgrm?.Embeds) {
        processEmbeds();
      } else {
        existing.addEventListener('load', processEmbeds, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.id = EMBED_SCRIPT_ID;
    script.src = EMBED_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.addEventListener('load', processEmbeds, { once: true });
    document.body.appendChild(script);
  }, [shouldLoadEmbed, reels]);

  if (!reels || reels.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="media-recognition-heading"
      data-testid="media-recognition-section"
      className="rounded-3xl border border-[#211B2C]/10 bg-white p-6 shadow-[0_14px_40px_rgba(33,27,44,0.05)] sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#6D4EA6]">
            <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{d.mediaKicker}</span>
          </p>
          <h2
            id="media-recognition-heading"
            className="mt-2 font-editorial text-2xl font-medium text-[#211B2C] sm:text-3xl"
          >
            {d.mediaTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B526B]">
            {d.mediaSubtitle}
          </p>
        </div>

        <div className="text-xs text-[#5B526B]">
          <span>{d.mediaSourceLabel}</span>
          {locale !== 'ko' && (
            <>
              <span aria-hidden="true"> · </span>
              <span className="font-medium text-[#6D4EA6]">{d.mediaKoreanNote}</span>
            </>
          )}
        </div>
      </div>

      {/* 2 vertical Reel cards side-by-side on desktop, stacked on mobile */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 items-start">
        {reels.map((reel) => (
          <article
            key={reel.id}
            data-testid={`instagram-reel-card-${reel.number}`}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#211B2C]/10 bg-[#FAF9FC]"
          >
            {/* Card header */}
            <div className="flex items-center justify-between border-b border-[#211B2C]/8 bg-white px-5 py-3.5 text-xs">
              <span className="font-data font-semibold text-[#6D4EA6]">
                {reel.number} · {d.mediaReelLabel}
              </span>
              <span className="text-[#5B526B]">AI Rookie · Instagram</span>
            </div>

            {/* Official Instagram Embed container (preserves vertical 9:16 proportion + graceful fallback) */}
            <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-b from-[#F4F1FA]/80 to-[#FAF9FC] p-4 sm:p-5">
              <div className="w-full max-w-[380px] overflow-hidden rounded-xl border border-[#211B2C]/8 bg-white shadow-[0_10px_28px_rgba(33,27,44,0.06)]">
                <blockquote
                  className="instagram-media m-0 w-full"
                  data-instgrm-permalink={reel.url}
                  data-instgrm-version="14"
                  style={{
                    background: '#FFFFFF',
                    border: 0,
                    margin: 0,
                    padding: 0,
                    width: '100%',
                    minWidth: '280px',
                  }}
                >
                  {/* Resilient vertical fallback shown while loading or if Instagram restricts embed */}
                  <div className="flex aspect-[9/14] w-full flex-col justify-between bg-gradient-to-br from-[#1B142B] via-[#2B1F47] to-[#171123] p-6 text-white">
                    <div className="flex items-center justify-between text-xs text-[#E5DAFA]/85">
                      <span className="inline-flex items-center gap-1.5 font-data">
                        <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>REEL {reel.number}</span>
                      </span>
                      <Instagram className="h-4 w-4 text-[#E5DAFA]" aria-hidden="true" />
                    </div>

                    <div className="my-auto text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm">
                        <Instagram className="h-6 w-6 text-white" aria-hidden="true" />
                      </div>
                      <p className="mt-5 font-editorial text-2xl font-medium text-white">
                        {pick(reel.label)}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-white/75">
                        {d.mediaSourceLabel}
                      </p>
                      <p className="mt-4 text-[11.5px] leading-relaxed text-white/65">
                        {d.mediaFallbackNote}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 text-center">
                      <a
                        href={reel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#E5DAFA] underline decoration-[#E5DAFA]/45 underline-offset-4 hover:text-white"
                      >
                        <span>{d.mediaViewOnInstagram}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>

            {/* Always-visible direct Instagram link button below each Reel */}
            <div className="border-t border-[#211B2C]/8 bg-white px-5 py-4">
              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`instagram-reel-link-${reel.number}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#211B2C] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#352B49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9273C9] whitespace-nowrap"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{d.mediaViewOnInstagram}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
