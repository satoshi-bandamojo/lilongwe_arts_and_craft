interface HeroSectionProps {
  kicker: string;
  title: string;
  description: string;
  note?: string;
}

export function HeroSection({
  kicker,
  title,
  description,
  note,
}: HeroSectionProps) {
  return (
    <section
      data-no-reveal
      className="border-b border-[#1F1B18]/12 bg-[#FAF7F0] craft-grain"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#A8432A] mb-4">
          {kicker}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1F1B18] max-w-4xl">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-[#1F1B18]/80 leading-[1.7] max-w-2xl">
          {description}
        </p>
        {note && (
          <p className="mt-6 pt-5 border-t border-[#1F1B18]/10 text-xs sm:text-sm text-[#1A2E4C] max-w-2xl leading-relaxed">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
