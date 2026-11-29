import { Film } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ProjectVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  description: string;
}

export function ProjectVideoPlayer({
  src,
  poster,
  title,
  description,
}: ProjectVideoPlayerProps) {
  const { t } = useLanguage();
  const d = t.pages.projects.detail;

  return (
    <section
      aria-labelledby="service-demo-heading"
      className="rounded-3xl border border-[#211B2C]/10 bg-white p-5 shadow-[0_14px_40px_rgba(33,27,44,0.06)] sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#6D4EA6]">
            <Film className="h-3.5 w-3.5" />
            <span>{d.demoSectionKicker}</span>
          </p>
          <h2
            id="service-demo-heading"
            className="mt-2 font-editorial text-2xl font-medium text-[#211B2C] sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B526B]">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#211B2C]/12 bg-[#140F20]">
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label={title}
          className="block h-auto w-full max-h-[680px] object-contain"
        />
      </div>

      <p className="mt-3 text-xs text-[#5B526B]">
        {d.demoPlaybackHint}
      </p>
    </section>
  );
}
