import { useLanguage } from '../context/LanguageContext';
import { CUMULATIVE_CREDITS_SERIES, SEMESTER_RECORDS } from '../data/academics';
import { getRegularSemesters } from '../utils/academicsCalc';

export function GpaTrendChart({ compact = false }: { compact?: boolean }) {
  const { pick } = useLanguage();
  const data = getRegularSemesters(SEMESTER_RECORDS);

  const width = 480;
  const height = compact ? 150 : 220;
  const padX = 44;
  const padTop = 26;
  const padBottom = 34;
  const minY = 4.15;
  const maxY = 4.55;

  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const points = data.map((item, idx) => {
    const x = padX + (plotW * idx) / Math.max(1, data.length - 1);
    const ratio = ((item.gpa ?? 4.3) - minY) / (maxY - minY);
    const y = padTop + plotH - ratio * plotH;
    return { x, y, item };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath =
    points.length > 0
      ? `M ${points[0].x} ${padTop + plotH} ` +
        points.map((p) => `L ${p.x} ${p.y}`).join(' ') +
        ` L ${points[points.length - 1].x} ${padTop + plotH} Z`
      : '';

  const ticks = [4.2, 4.35, 4.5];

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto min-w-[300px]"
        role="img"
        aria-label="Regular semester GPA trend chart from 2024-1 to 2026-1"
      >
        <defs>
          <linearGradient id="gpa-area-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9273C9" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9273C9" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {ticks.map((tick) => {
          const y = padTop + plotH - ((tick - minY) / (maxY - minY)) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#211B2C"
                strokeOpacity="0.08"
                strokeDasharray="3 4"
              />
              <text
                x={padX - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-[#5B526B] text-[10px] font-data"
              >
                {tick.toFixed(2)}
              </text>
            </g>
          );
        })}

        {/* Area fill & line */}
        <path d={areaPath} fill="url(#gpa-area-grad)" />
        <polyline
          points={polyline}
          fill="none"
          stroke="#6D4EA6"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points & labels */}
        {points.map(({ x, y, item }) => (
          <g key={item.id}>
            <circle cx={x} cy={y} r="5" fill="#FAF9FC" stroke="#6D4EA6" strokeWidth="2.5" />
            <text
              x={x}
              y={y - 11}
              textAnchor="middle"
              className="fill-[#211B2C] text-[11px] font-semibold font-data"
            >
              {item.gpaDisplay}
            </text>
            <text
              x={x}
              y={height - 10}
              textAnchor="middle"
              className="fill-[#5B526B] text-[10.5px]"
            >
              {pick(item.semester)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function CumulativeCreditsChart() {
  const { pick } = useLanguage();
  const data = CUMULATIVE_CREDITS_SERIES;

  const width = 480;
  const height = 220;
  const padX = 44;
  const padTop = 26;
  const padBottom = 36;
  const maxCredits = 120;

  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;
  const barWidth = 44;

  const step = plotW / data.length;
  const y120 = padTop;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto min-w-[300px]"
        role="img"
        aria-label="Cumulative earned credits chart reaching 103 credits"
      >
        <defs>
          <linearGradient id="credits-bar-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9273C9" />
            <stop offset="100%" stopColor="#5C3E99" />
          </linearGradient>
        </defs>

        {/* Reference gridlines including 120 prior-audit benchmark */}
        {[0, 60, 120].map((val) => {
          const y = padTop + plotH - (val / maxCredits) * plotH;
          return (
            <g key={val}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={val === 120 ? '#9273C9' : '#211B2C'}
                strokeOpacity={val === 120 ? '0.35' : '0.08'}
                strokeDasharray="3 4"
              />
              <text
                x={padX - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-[#5B526B] text-[10px] font-data"
              >
                {val}
              </text>
            </g>
          );
        })}

        <text
          x={width - padX}
          y={y120 - 7}
          textAnchor="end"
          className="fill-[#6D4EA6] text-[9.5px] font-data"
        >
          120 (prior audit ref)
        </text>

        {data.map((pt, idx) => {
          const cx = padX + step * idx + step / 2;
          const barH = (pt.credits / maxCredits) * plotH;
          const y = padTop + plotH - barH;
          const isLatest = idx === data.length - 1;
          return (
            <g key={pt.id}>
              <rect
                x={cx - barWidth / 2}
                y={y}
                width={barWidth}
                height={barH}
                rx="7"
                fill={isLatest ? 'url(#credits-bar-grad)' : '#E5DAFA'}
              />
              <text
                x={cx}
                y={y - 8}
                textAnchor="middle"
                className="fill-[#211B2C] text-[11px] font-semibold font-data"
              >
                {pt.credits}
              </text>
              <text
                x={cx}
                y={height - 10}
                textAnchor="middle"
                className="fill-[#5B526B] text-[10px]"
              >
                {pick(pt.label)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
