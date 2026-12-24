import React, { useMemo } from 'react';
import { ThemeMode } from '../App';

interface AmbientBackgroundProps {
  theme: ThemeMode;
}

export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({ theme }) => {
  const stars = useMemo(() => {
    return Array.from({ length: 65 }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const seed2 = (i * 4517 + 12347) % 233280;
      const x = ((seed / 233280) * 100).toFixed(2);
      const y = ((seed2 / 233280) * 100).toFixed(2);
      const size = i % 7 === 0 ? 2 : 1.25;
      const opacity = (0.18 + (i % 5) * 0.1).toFixed(2);
      return { id: i, x, y, size, opacity };
    });
  }, []);

  const isLight = theme === 'light';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--obsidian)] transition-colors duration-300"
    >
      {/* Subtle radial atmospheric glows */}
      <div
        className="absolute -top-40 left-1/4 h-[620px] w-[620px] rounded-full blur-[130px]"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(0, 168, 89, 0.11), transparent 70%)'
            : 'radial-gradient(circle, rgba(20, 241, 140, 0.16), transparent 70%)',
        }}
      />
      <div
        className="absolute top-[36%] -right-32 h-[660px] w-[660px] rounded-full blur-[140px]"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(13, 148, 136, 0.09), transparent 70%)'
            : 'radial-gradient(circle, rgba(52, 235, 213, 0.16), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-[15%] h-[560px] w-[560px] rounded-full blur-[135px]"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(0, 168, 89, 0.08), transparent 70%)'
            : 'radial-gradient(circle, rgba(20, 241, 140, 0.14), transparent 70%)',
        }}
      />

      {/* Subtle starfield / architectural dots */}
      <svg className="absolute inset-0 h-full w-full opacity-85" preserveAspectRatio="none">
        {stars.map((s) => (
          <circle
            key={s.id}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.size}
            fill={
              isLight
                ? s.id % 4 === 0
                  ? '#009e54'
                  : '#94b3a3'
                : s.id % 5 === 0
                  ? '#96f5e3'
                  : '#f5fbf8'
            }
            opacity={isLight ? Number(s.opacity) * 0.65 : Number(s.opacity) * 1.1}
          />
        ))}
      </svg>

      {/* Flowing emerald/teal/lime light-ribbon wave weaving vertically */}
      <svg
        viewBox="0 0 1440 2400"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className={`absolute inset-0 h-full w-full ${isLight ? 'opacity-45' : 'opacity-75'}`}
      >
        <defs>
          <linearGradient id="ribbon-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isLight ? '#009e54' : '#b8ff45'} stopOpacity="0.06" />
            <stop offset="25%" stopColor="#00e879" stopOpacity={isLight ? '0.32' : '0.24'} />
            <stop offset="60%" stopColor="#20d9c2" stopOpacity={isLight ? '0.25' : '0.18'} />
            <stop offset="100%" stopColor="#00e879" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="ribbon-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#20d9c2" stopOpacity="0.05" />
            <stop offset="40%" stopColor="#00e879" stopOpacity={isLight ? '0.26' : '0.2'} />
            <stop offset="75%" stopColor={isLight ? '#0d8a7a' : '#8af0dc'} stopOpacity="0.16" />
            <stop offset="100%" stopColor="#b8ff45" stopOpacity="0.04" />
          </linearGradient>
          <filter id="ribbon-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <g filter="url(#ribbon-blur)">
          <path
            d="M1180 -60 C 980 280, 1280 540, 880 860 C 480 1180, 220 1320, 620 1660 C 980 1960, 1180 2120, 740 2460"
            stroke="url(#ribbon-grad-1)"
            strokeWidth="2.5"
          />
          <path
            d="M1210 -60 C 1010 290, 1310 560, 910 880 C 510 1200, 250 1340, 650 1680 C 1010 1980, 1210 2140, 770 2460"
            stroke="url(#ribbon-grad-1)"
            strokeWidth="1.2"
          />
          <path
            d="M1140 -60 C 950 260, 1240 520, 840 840 C 440 1160, 180 1300, 580 1640 C 940 1940, 1140 2100, 700 2460"
            stroke="url(#ribbon-grad-2)"
            strokeWidth="1.4"
          />
          <path
            d="M280 240 C 540 520, 160 880, 680 1160 C 1180 1440, 1280 1760, 820 2140 C 600 2320, 540 2380, 480 2460"
            stroke="url(#ribbon-grad-2)"
            strokeWidth="1.8"
          />
          <path
            d="M310 240 C 570 530, 190 890, 710 1170 C 1210 1450, 1310 1770, 850 2150 C 630 2330, 570 2390, 510 2460"
            stroke="url(#ribbon-grad-1)"
            strokeWidth="0.9"
          />
        </g>
      </svg>
    </div>
  );
};
