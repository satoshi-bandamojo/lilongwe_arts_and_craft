interface BrandMarkProps {
  variant?: 'dark' | 'light';
  showSymbol?: boolean;
  label?: string;
  labelClassName?: string;
}

export function BrandMark({
  variant = 'dark',
  showSymbol = true,
  label = 'LCAC',
  labelClassName,
}: BrandMarkProps) {
  const strokeColor = variant === 'light' ? '#F4EFE4' : '#1A2E4C';
  const accentColor = variant === 'light' ? '#E09F3E' : '#A8432A';
  const textColor = variant === 'light' ? 'text-[#F4EFE4]' : 'text-[#1F1B18]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      {showSymbol && (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="2"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d="M7 21V13C7 9.13401 10.134 6 14 6C17.866 6 21 9.13401 21 13V21"
          stroke={accentColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M11 21V14.5C11 12.8431 12.3431 11.5 14 11.5C15.6569 11.5 17 12.8431 17 14.5V21"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="14" cy="8.7" r="1.3" fill="#E09F3E" />
        <line
          x1="5"
          y1="21"
          x2="23"
          y2="21"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        </svg>
      )}
      <span className={`font-serif text-xl font-semibold tracking-tight ${textColor} ${labelClassName ?? ''}`}>
        {label}
      </span>
    </span>
  );
}
