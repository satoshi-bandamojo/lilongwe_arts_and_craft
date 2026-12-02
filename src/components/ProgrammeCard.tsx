import { ArrowRight } from 'lucide-react';
import type { Programme } from '../types/lcac';
import { buildProgrammePath } from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface ProgrammeCardProps {
  programme: Programme;
  onNavigate: (path: string) => void;
}

export function ProgrammeCard({ programme, onNavigate }: ProgrammeCardProps) {
  const detailPath = buildProgrammePath(programme.slug);

  return (
    <article className="group flex flex-col bg-[#FAF7F0] border border-[#1F1B18]/14 rounded-sm overflow-hidden transition-colors duration-150 hover:border-[#1A2E4C]/55 shadow-[0_4px_16px_rgba(31,27,24,0.04)]">
      <a
        href={detailPath}
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
            e.preventDefault();
            onNavigate(detailPath);
          }
        }}
        className="block aspect-[4/3] overflow-hidden bg-[#E9DFCB]"
      >
        <EditorialImage
          src={programme.image}
          alt={programme.imageAlt}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-2 text-xs text-[#1F1B18]/65 mb-2.5">
          <span className="font-semibold text-[#A8432A] tabular-nums">
            {programme.numberLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span>{programme.categoryGroup}</span>
        </div>

        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B18] leading-snug">
          <a
            href={detailPath}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate(detailPath);
              }
            }}
            className="hover:text-[#1A2E4C] transition-colors"
          >
            {programme.title}
          </a>
        </h3>

        <p className="mt-2.5 text-sm text-[#1F1B18]/80 leading-relaxed flex-1">
          {programme.shortDescription}
        </p>

        <p className="mt-4 pt-3.5 border-t border-[#1F1B18]/10 text-xs text-[#1F1B18]/70 leading-relaxed">
          <span className="font-medium text-[#1F1B18]">Skills taught: </span>
          {programme.skillsTaught.join(' · ')}
        </p>

        <div className="mt-4">
          <a
            href={detailPath}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate(detailPath);
              }
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A8432A] hover:text-[#86331F] transition-colors whitespace-nowrap"
          >
            <span>Explore discipline</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
