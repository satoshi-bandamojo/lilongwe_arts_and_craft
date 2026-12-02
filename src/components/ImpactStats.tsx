import { PROPOSED_FIVE_YEAR_TARGETS } from '../data/site';

interface ImpactStatsProps {
  tone?: 'indigo' | 'raffia';
}

export function ImpactStats({ tone = 'indigo' }: ImpactStatsProps) {
  const isIndigo = tone === 'indigo';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-current/15">
        <p
          className={`text-xs font-semibold tracking-[0.14em] uppercase ${
            isIndigo ? 'text-[#E09F3E]' : 'text-[#A8432A]'
          }`}
        >
          Proposed Five-Year Institutional Targets
        </p>
        <p
          className={`text-xs ${
            isIndigo ? 'text-[#F4EFE4]/75' : 'text-[#1F1B18]/70'
          }`}
        >
          Projected goals upon establishment — not measured historical results
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {PROPOSED_FIVE_YEAR_TARGETS.map((target) => (
          <div
            key={target.label}
            className={`p-6 sm:p-7 rounded-sm border ${
              isIndigo
                ? 'bg-[#14243D] border-[#F4EFE4]/15 text-[#F4EFE4]'
                : 'bg-[#FAF7F0] border-[#1F1B18]/14 text-[#1F1B18]'
            }`}
          >
            <p
              className={`font-serif text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight ${
                isIndigo ? 'text-[#F2C14E]' : 'text-[#A8432A]'
              }`}
            >
              {target.value}
            </p>
            <h3 className="mt-3 font-serif text-xl font-medium">
              {target.label}
            </h3>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                isIndigo ? 'text-[#F4EFE4]/82' : 'text-[#1F1B18]/75'
              }`}
            >
              {target.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
