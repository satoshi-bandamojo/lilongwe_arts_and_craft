import { useId } from 'react';

interface CraftPatternStripProps {
  variant?:
    | 'top-border'
    | 'section-divider'
    | 'bead-row'
    | 'chitenje-flow'
    | 'weave-flow';
  className?: string;
  motion?: boolean;
}

const TRACK_WIDTH = 2304; // Divisible by both 64px (36 tiles) and 72px (32 tiles) for seamless 50% looping

/**
 * Signature Malawian chitenje diamond-weave, basketry, and glass-bead pattern strip.
 * Used as a static border along the top/footer, as calm bead dividers, or as steady-gliding
 * woven ribbons framing a single showcase band on the home page.
 */
export function CraftPatternStrip({
  variant = 'section-divider',
  className = '',
  motion = false,
}: CraftPatternStripProps) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'bead-row') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex items-center justify-center gap-2.5 py-2 ${className}`.trim()}
      >
        <span className="h-[1px] flex-1 bg-[#1F1B18]/12" />
        <svg
          width="136"
          height="14"
          viewBox="0 0 136 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <circle cx="8" cy="7" r="4" fill="#1A2E4C" />
          <circle cx="24" cy="7" r="4" fill="#E09F3E" />
          <circle cx="40" cy="7" r="4" fill="#A8432A" />
          <circle cx="56" cy="7" r="4" fill="#254D8F" />
          <path d="M68 2L73 7L68 12L63 7L68 2Z" fill="#E09F3E" stroke="#1A2E4C" strokeWidth="1" />
          <circle cx="80" cy="7" r="4" fill="#2D6A4F" />
          <circle cx="96" cy="7" r="4" fill="#A8432A" />
          <circle cx="112" cy="7" r="4" fill="#E09F3E" />
          <circle cx="128" cy="7" r="4" fill="#1A2E4C" />
        </svg>
        <span className="h-[1px] flex-1 bg-[#1F1B18]/12" />
      </div>
    );
  }

  if (variant === 'chitenje-flow') {
    const h = 14;
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden border-y border-[#1F1B18]/10 bg-[#1A2E4C] ${className}`.trim()}
        style={{ height: `${h}px` }}
      >
        <div className="flex w-max">
          {[0, 1].map((copy) => {
            const patId = `chitenje-flow-${uid}-${copy}`;
            return (
              <svg
                key={copy}
                width={TRACK_WIDTH}
                height={h}
                viewBox={`0 0 ${TRACK_WIDTH} ${h}`}
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 block"
              >
                <defs>
                  <pattern
                    id={patId}
                    width="64"
                    height={h}
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="64" height={h} fill="#1A2E4C" />
                    <polygon points={`0,${h} 8,0 16,${h}`} fill="#E09F3E" />
                    <polygon points={`16,0 24,${h} 32,0`} fill="#A8432A" />
                    <polygon points={`32,${h} 40,0 48,${h}`} fill="#254D8F" />
                    <polygon points={`48,0 56,${h} 64,0`} fill="#2D6A4F" />
                    <path d="M16 3L20 7L16 11L12 7Z" fill="#F4EFE4" />
                    <path d="M48 3L52 7L48 11L44 7Z" fill="#F2C14E" />
                    <circle cx="32" cy={h / 2} r="1.6" fill="#F4EFE4" />
                  </pattern>
                </defs>
                <rect width={TRACK_WIDTH} height={h} fill={`url(#${patId})`} />
              </svg>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === 'weave-flow') {
    const h = 12;
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden border-y border-[#1F1B18]/10 bg-[#E9DFCB] ${className}`.trim()}
        style={{ height: `${h}px` }}
      >
        <div className="flex w-max">
          {[0, 1].map((copy) => {
            const patId = `weave-flow-${uid}-${copy}`;
            return (
              <svg
                key={copy}
                width={TRACK_WIDTH}
                height={h}
                viewBox={`0 0 ${TRACK_WIDTH} ${h}`}
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 block"
              >
                <defs>
                  <pattern
                    id={patId}
                    width="72"
                    height={h}
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="72" height={h} fill="#E9DFCB" />
                    <path
                      d="M0 9 L12 3 L24 9 L36 3 L48 9 L60 3 L72 9"
                      fill="none"
                      stroke="#1A2E4C"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="6" r="2.1" fill="#A8432A" />
                    <circle cx="24" cy="6" r="2.1" fill="#E09F3E" />
                    <circle cx="36" cy="6" r="2.1" fill="#2D6A4F" />
                    <circle cx="48" cy="6" r="2.1" fill="#254D8F" />
                    <circle cx="60" cy="6" r="2.1" fill="#A8432A" />
                    <circle cx="72" cy="6" r="2.1" fill="#1A2E4C" />
                  </pattern>
                </defs>
                <rect width={TRACK_WIDTH} height={h} fill={`url(#${patId})`} />
              </svg>
            );
          })}
        </div>
      </div>
    );
  }

  const height = variant === 'top-border' ? 8 : 10;

  if (motion) {
    return (
      <div
        aria-hidden="true"
        className={`w-full overflow-hidden ${className}`.trim()}
        style={{ height: `${height}px` }}
      >
        <div className="flex w-max will-change-transform animate-pattern-left">
          {[0, 1].map((copy) => (
            <svg
              key={copy}
              width={TRACK_WIDTH}
              height={height}
              viewBox={`0 0 ${TRACK_WIDTH} ${height}`}
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 block"
            >
              <defs>
                <pattern
                  id={`moving-chitenje-weave-${variant}-${uid}-${copy}`}
                  width="48"
                  height={height}
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="48" height={height} fill="#1A2E4C" />
                  <polygon points={`0,${height} 6,0 12,${height}`} fill="#E09F3E" />
                  <polygon points={`12,0 18,${height} 24,0`} fill="#A8432A" />
                  <polygon points={`24,${height} 30,0 36,${height}`} fill="#254D8F" />
                  <polygon points={`36,0 42,${height} 48,0`} fill="#2D6A4F" />
                  <circle cx="12" cy={height / 2} r="1.5" fill="#F4EFE4" />
                  <circle cx="36" cy={height / 2} r="1.5" fill="#F2C14E" />
                </pattern>
              </defs>
              <rect
                width={TRACK_WIDTH}
                height={height}
                fill={`url(#moving-chitenje-weave-${variant}-${uid}-${copy})`}
              />
            </svg>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden ${className}`.trim()}
      style={{ height: `${height}px` }}
    >
      <svg
        width="100%"
        height={height}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`chitenje-weave-${variant}-${uid}`}
            width="48"
            height={height}
            patternUnits="userSpaceOnUse"
          >
            <rect width="48" height={height} fill="#1A2E4C" />
            <polygon points={`0,${height} 6,0 12,${height}`} fill="#E09F3E" />
            <polygon points={`12,0 18,${height} 24,0`} fill="#A8432A" />
            <polygon points={`24,${height} 30,0 36,${height}`} fill="#254D8F" />
            <polygon points={`36,0 42,${height} 48,0`} fill="#2D6A4F" />
            <circle cx="12" cy={height / 2} r="1.5" fill="#F4EFE4" />
            <circle cx="36" cy={height / 2} r="1.5" fill="#F2C14E" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height={height}
          fill={`url(#chitenje-weave-${variant}-${uid})`}
        />
      </svg>
    </div>
  );
}
