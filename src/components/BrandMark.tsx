interface BrandMarkProps {
  variant?: 'dark' | 'light';
}

export function BrandMark({ variant = 'dark' }: BrandMarkProps) {
  return (
    <span
      className={`font-serif text-xl font-semibold tracking-tight whitespace-nowrap ${
        variant === 'light' ? 'text-[#F2EBDD]' : 'text-[#272522]'
      }`}
    >
      logo
    </span>
  );
}
