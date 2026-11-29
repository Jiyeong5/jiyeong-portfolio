import { useState } from 'react';
import {
  AudioWaveform,
  Bot,
  Cpu,
  FileSearch,
  HeartPulse,
  MapPin,
  PenTool,
  TrendingUp,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';

interface ProjectVisualProps {
  project: ProjectItem;
  aspect?: 'wide' | 'card' | 'detail';
  darkSurface?: boolean;
}

const VISUAL_THEMES: Record<
  string,
  {
    bg: string;
    accent: string;
    Icon: typeof Bot;
    pattern: 'nodes' | 'sonar' | 'grid' | 'wave' | 'orbit' | 'pulse' | 'doc' | 'topo';
    code: string;
  }
> = {
  hunmin: {
    bg: 'radial-gradient(circle at 75% 24%, rgba(186,144,245,0.42), transparent 55%), linear-gradient(145deg, #1E1633 0%, #372463 55%, #161024 100%)',
    accent: '#E5DAFA',
    Icon: AudioWaveform,
    pattern: 'nodes',
    code: 'VOICE · MULTI-AGENT · HITL',
  },
  wheelchair: {
    bg: 'radial-gradient(circle at 26% 74%, rgba(146,115,201,0.45), transparent 55%), linear-gradient(145deg, #161322 0%, #2B2142 52%, #1C1829 100%)',
    accent: '#F7E5EF',
    Icon: Cpu,
    pattern: 'sonar',
    code: 'ARDUINO · HC-SR04 · LCD',
  },
  songul: {
    bg: 'radial-gradient(circle at 72% 30%, rgba(247,202,226,0.45), transparent 58%), linear-gradient(145deg, #271B3B 0%, #52387D 52%, #1D152C 100%)',
    accent: '#F7E5EF',
    Icon: PenTool,
    pattern: 'grid',
    code: 'VLM · HANDWRITING · RAG',
  },
  vacancy: {
    bg: 'radial-gradient(circle at 80% 20%, rgba(146,115,201,0.36), transparent 55%), linear-gradient(145deg, #221B32 0%, #3A2F58 60%, #1B1528 100%)',
    accent: '#E5DAFA',
    Icon: TrendingUp,
    pattern: 'wave',
    code: 'XAI · SHAP · PUBLIC DATA',
  },
  milking: {
    bg: 'radial-gradient(circle at 25% 30%, rgba(169,134,230,0.4), transparent 55%), linear-gradient(145deg, #191529 0%, #30244D 58%, #151120 100%)',
    accent: '#E5DAFA',
    Icon: Bot,
    pattern: 'orbit',
    code: 'PID · VISION · ROBOT CONTROL',
  },
  ecg: {
    bg: 'radial-gradient(circle at 70% 65%, rgba(235,164,210,0.38), transparent 55%), linear-gradient(145deg, #251930 0%, #442854 58%, #191224 100%)',
    accent: '#F7E5EF',
    Icon: HeartPulse,
    pattern: 'pulse',
    code: 'ECG SIGNAL · ML · HEALTHCARE',
  },
  contract: {
    bg: 'radial-gradient(circle at 30% 24%, rgba(146,115,201,0.38), transparent 55%), linear-gradient(145deg, #1E192E 0%, #352B52 55%, #181424 100%)',
    accent: '#E5DAFA',
    Icon: FileSearch,
    pattern: 'doc',
    code: 'OCR · LLM · CLAUSE REVIEW',
  },
  heat: {
    bg: 'radial-gradient(circle at 76% 32%, rgba(244,188,216,0.42), transparent 55%), linear-gradient(145deg, #241934 0%, #463167 55%, #1B1526 100%)',
    accent: '#F7E5EF',
    Icon: MapPin,
    pattern: 'topo',
    code: 'SPATIAL DATA · URBAN HEAT',
  },
};

export function ProjectVisual({
  project,
  aspect = 'card',
  darkSurface = false,
}: ProjectVisualProps) {
  const { pick } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  const firstMedia = project.media && project.media.length > 0 ? project.media[0] : null;
  const theme = VISUAL_THEMES[project.assetKey] ?? VISUAL_THEMES.hunmin;
  const Icon = theme.Icon;

  const aspectClass =
    aspect === 'wide'
      ? 'aspect-[16/10] sm:aspect-[16/11]'
      : aspect === 'detail'
        ? 'aspect-[16/9]'
        : 'aspect-[4/3]';

  if (firstMedia && !imgFailed) {
    const isContain = firstMedia.fit === 'contain';
    const surfaceClass =
      firstMedia.surface === 'lavender'
        ? darkSurface
          ? 'bg-[#F6F3FB] border border-white/15 p-3 sm:p-4'
          : 'bg-[#F6F3FB] border border-[#211B2C]/8 p-3 sm:p-4'
        : firstMedia.surface === 'light'
          ? darkSurface
            ? 'bg-white border border-white/15 p-3 sm:p-4'
            : 'bg-white border border-[#211B2C]/8 p-3 sm:p-4'
          : 'bg-[#181224]';

    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl ${surfaceClass} ${aspectClass}`}
      >
        <img
          src={firstMedia.src}
          alt={pick(firstMedia.caption)}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full ${
            isContain ? 'object-contain rounded-lg' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      style={{ background: theme.bg }}
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-6 sm:p-7 text-white select-none ${aspectClass}`}
    >
      {/* Bespoke geometric technical SVG motif */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 400 280"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {theme.pattern === 'nodes' && (
          <>
            <circle cx="295" cy="95" r="56" stroke={theme.accent} strokeOpacity="0.45" />
            <circle cx="295" cy="95" r="96" stroke={theme.accent} strokeOpacity="0.22" strokeDasharray="3 5" />
            <line x1="120" y1="180" x2="295" y2="95" stroke={theme.accent} strokeOpacity="0.35" />
            <line x1="210" y1="220" x2="295" y2="95" stroke={theme.accent} strokeOpacity="0.3" />
            <circle cx="295" cy="95" r="4.5" fill={theme.accent} />
            <circle cx="120" cy="180" r="3.5" fill={theme.accent} fillOpacity="0.7" />
            <circle cx="210" cy="220" r="3.5" fill={theme.accent} fillOpacity="0.7" />
          </>
        )}
        {theme.pattern === 'sonar' && (
          <>
            <path d="M220 220 A 80 80 0 0 1 360 120" stroke={theme.accent} strokeOpacity="0.55" strokeWidth="1.5" />
            <path d="M180 245 A 125 125 0 0 1 375 80" stroke={theme.accent} strokeOpacity="0.35" strokeDasharray="4 5" />
            <path d="M140 265 A 170 170 0 0 1 390 42" stroke={theme.accent} strokeOpacity="0.2" />
            <rect x="268" y="168" width="76" height="44" rx="6" stroke={theme.accent} strokeOpacity="0.45" />
          </>
        )}
        {theme.pattern === 'grid' && (
          <>
            <path d="M190 40 H365 M190 95 H365 M190 150 H365 M190 205 H365" stroke={theme.accent} strokeOpacity="0.2" />
            <path d="M225 30 V220 M280 30 V220 M335 30 V220" stroke={theme.accent} strokeOpacity="0.2" />
            <path d="M210 155 Q 255 72, 295 135 T 355 88" stroke={theme.accent} strokeWidth="2" strokeOpacity="0.7" />
          </>
        )}
        {theme.pattern === 'wave' && (
          <>
            <path d="M40 210 Q 130 140, 210 170 T 370 78" stroke={theme.accent} strokeWidth="2" strokeOpacity="0.65" />
            <path d="M40 232 Q 145 170, 225 196 T 370 112" stroke={theme.accent} strokeOpacity="0.3" strokeDasharray="3 5" />
          </>
        )}
        {theme.pattern === 'orbit' && (
          <>
            <ellipse cx="275" cy="130" rx="95" ry="48" transform="rotate(-18 275 130)" stroke={theme.accent} strokeOpacity="0.45" />
            <ellipse cx="275" cy="130" rx="58" ry="26" transform="rotate(22 275 130)" stroke={theme.accent} strokeOpacity="0.3" />
            <circle cx="275" cy="130" r="6" fill={theme.accent} fillOpacity="0.8" />
          </>
        )}
        {theme.pattern === 'pulse' && (
          <path
            d="M35 155 H140 L162 128 L182 185 L208 74 L232 195 L254 140 L272 155 H368"
            stroke={theme.accent}
            strokeWidth="2"
            strokeOpacity="0.72"
            strokeLinejoin="round"
          />
        )}
        {theme.pattern === 'doc' && (
          <>
            <rect x="210" y="45" width="136" height="176" rx="10" stroke={theme.accent} strokeOpacity="0.4" />
            <line x1="232" y1="84" x2="322" y2="84" stroke={theme.accent} strokeOpacity="0.5" />
            <line x1="232" y1="112" x2="310" y2="112" stroke={theme.accent} strokeOpacity="0.35" />
            <line x1="232" y1="140" x2="292" y2="140" stroke={theme.accent} strokeOpacity="0.35" />
            <rect x="232" y="164" width="66" height="26" rx="4" stroke={theme.accent} strokeOpacity="0.6" />
          </>
        )}
        {theme.pattern === 'topo' && (
          <>
            <ellipse cx="280" cy="128" rx="92" ry="64" stroke={theme.accent} strokeOpacity="0.22" />
            <ellipse cx="280" cy="128" rx="64" ry="44" stroke={theme.accent} strokeOpacity="0.38" />
            <ellipse cx="280" cy="128" rx="34" ry="24" stroke={theme.accent} strokeOpacity="0.6" />
            <circle cx="280" cy="128" r="4" fill={theme.accent} />
          </>
        )}
      </svg>

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm">
          <Icon className="h-5 w-5 text-[#E5DAFA]" />
        </span>
        <span className="font-data text-[11px] tracking-wider text-white/65">
          {project.period ?? 'ARCHIVE'}
        </span>
      </div>

      {/* Bottom typographic plate */}
      <div className="relative z-10 mt-8">
        <p className="font-data text-[11px] tracking-widest text-[#E5DAFA]/80">
          {theme.code}
        </p>
        <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium tracking-tight text-white">
          {pick(project.title)}
        </p>
      </div>
    </div>
  );
}
