interface CloudBackdropProps {
  variant?: 'hero' | 'journey' | 'cta';
  fadeToColor?: string;
}

export function CloudBackdrop({
  variant = 'hero',
  fadeToColor = '#FAF9FC',
}: CloudBackdropProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle orbital hairline rings reminiscent of Gertin Hero */}
      {variant === 'hero' && (
        <svg
          className="absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 1440 860"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle
            cx="720"
            cy="430"
            r="350"
            stroke="white"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          <circle
            cx="720"
            cy="430"
            r="510"
            stroke="white"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle
            cx="720"
            cy="430"
            r="680"
            stroke="white"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        </svg>
      )}

      {/* Soft ethereal cloud horizon mist at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-44 sm:h-56">
        <svg
          viewBox="0 0 1440 260"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={`cloud-back-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="100%" stopColor={fadeToColor} stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id={`cloud-front-${variant}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="68%" stopColor={fadeToColor} stopOpacity="1" />
              <stop offset="100%" stopColor={fadeToColor} stopOpacity="1" />
            </linearGradient>
            <filter id={`cloud-blur-${variant}`} x="-10%" y="-20%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
          </defs>

          {/* Back translucent cloud bank */}
          <path
            filter={`url(#cloud-blur-${variant})`}
            d="M-60 210 C 40 120, 170 110, 270 165 C 340 95, 510 85, 620 155 C 720 82, 910 80, 1020 152 C 1140 92, 1300 98, 1480 170 L 1480 280 L -60 280 Z"
            fill={`url(#cloud-back-${variant})`}
          />

          {/* Mid luminous cloud puffs */}
          <path
            filter={`url(#cloud-blur-${variant})`}
            d="M-40 230 C 80 158, 200 156, 310 198 C 430 132, 590 140, 700 195 C 830 130, 995 142, 1110 194 C 1220 144, 1360 154, 1480 206 L 1480 280 L -40 280 Z"
            fill="#FFFFFF"
            fillOpacity="0.65"
          />

          {/* Foreground seamless cloud edge into canvas */}
          <path
            d="M-20 245 C 120 194, 240 202, 360 226 C 480 184, 625 188, 745 224 C 875 186, 1030 192, 1160 226 C 1270 196, 1370 202, 1460 232 L 1460 270 L -20 270 Z"
            fill={`url(#cloud-front-${variant})`}
          />
        </svg>
      </div>
    </div>
  );
}
