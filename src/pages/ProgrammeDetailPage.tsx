import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROGRAMMES } from '../data/programmes';
import { ENTREPRENEURSHIP_TOPICS, LIFE_SKILLS_TOPICS } from '../data/site';
import { buildProgrammePath } from '../utils/router';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';

interface ProgrammeDetailPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function ProgrammeDetailPage({
  slug,
  onNavigate,
}: ProgrammeDetailPageProps) {
  const index = PROGRAMMES.findIndex((p) => p.slug === slug);
  const programme = index >= 0 ? PROGRAMMES[index] : PROGRAMMES[0];
  const currentIndex = index >= 0 ? index : 0;
  const prevProgramme =
    PROGRAMMES[(currentIndex - 1 + PROGRAMMES.length) % PROGRAMMES.length];
  const nextProgramme = PROGRAMMES[(currentIndex + 1) % PROGRAMMES.length];

  return (
    <div>
      <section className="bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <a
            href="/programmes"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate('/programmes');
              }
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8432A] hover:text-[#86331F] mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All 14 Programmes</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-medium text-[#1F1B18]/75">
                <span className="font-semibold text-[#A8432A] tabular-nums">
                  Discipline {programme.numberLabel}
                </span>
                <span aria-hidden="true">{' · '}</span>
                <span>{programme.categoryGroup}</span>
                <span aria-hidden="true">{' · '}</span>
                <span>Proposed Programme</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1F1B18] leading-[1.1]">
                {programme.title}
              </h1>

              <p className="text-base sm:text-lg text-[#1F1B18]/85 leading-[1.7]">
                {programme.overview}
              </p>

              <div className="pt-2">
                <Button
                  href={`/contact?programme=${programme.slug}`}
                  onNavigate={onNavigate}
                  variant="primary"
                  size="md"
                >
                  Enquire about this programme
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="relative bg-[#FAF7F0] p-3 border border-[#1F1B18]/14 shadow-[0_12px_30px_rgba(31,27,24,0.08)] md:rotate-[0.9deg]">
                <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                  <EditorialImage
                    src={programme.image}
                    alt={programme.imageAlt}
                    loading="eager"
                    containerClassName="w-full h-full"
                  />
                </div>
                <figcaption className="mt-2 px-1 flex items-baseline justify-between gap-3">
                  <span className="font-hand text-lg text-[#1A2E4C]">
                    {programme.title}
                  </span>
                  <span className="text-[11px] text-[#1F1B18]/55">
                    Illustrative craft visual
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-7 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                Core Technical Skills Taught
              </h2>
              <p className="text-sm text-[#1F1B18]/75">
                The core skills proposed for this discipline:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {programme.skillsTaught.map((skill) => (
                  <li
                    key={skill}
                    className="p-3.5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/10 text-sm font-medium text-[#1F1B18]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-7 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                Proposed Enterprise &amp; Market Pathways
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#1F1B18]/85 leading-relaxed">
                {programme.enterprisePathways.map((pathway) => (
                  <li key={pathway} className="flex items-start gap-2.5">
                    <span className="text-[#A8432A] font-bold" aria-hidden="true">•</span>
                    <span>{pathway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-sm bg-[#1A2E4C] text-[#F4EFE4] space-y-3">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E09F3E]">
                Proposed Programme Status
              </p>
              <h3 className="font-serif text-xl font-semibold">
                Establishment Phase Notice
              </h3>
              <p className="text-sm text-[#F4EFE4]/85 leading-relaxed">
                LCAC is currently a proposed institution in Mtandire Township, Lilongwe. Specific
                course durations, fee or scholarship policies, admission requirements, and intake
                dates have not yet been finalised and are intentionally omitted here.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#1F1B18]">
                Integrated Beyond-Craft Support
              </h3>
              <p className="text-sm text-[#1F1B18]/80 leading-relaxed">
                Participants in {programme.title} would also study the proposed cross-cutting
                entrepreneurship and life skills subjects:
              </p>
              <div className="text-xs text-[#1F1B18]/80 space-y-2 pt-2 border-t border-[#1F1B18]/10">
                <p>
                  <strong className="text-[#1F1B18]">Entrepreneurship:</strong>{' '}
                  {ENTREPRENEURSHIP_TOPICS.slice(0, 6).join(', ')} &amp; export readiness.
                </p>
                <p>
                  <strong className="text-[#1F1B18]">Life Skills:</strong>{' '}
                  {LIFE_SKILLS_TOPICS.slice(0, 6).join(', ')} &amp; civic responsibility.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Sequential Discipline Navigation */}
      <section className="py-10 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <a
            href={buildProgrammePath(prevProgramme.slug)}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate(buildProgrammePath(prevProgramme.slug));
              }
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1F1B18] hover:text-[#A8432A]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>
              Previous: {prevProgramme.numberLabel} · {prevProgramme.title}
            </span>
          </a>

          <a
            href={buildProgrammePath(nextProgramme.slug)}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                onNavigate(buildProgrammePath(nextProgramme.slug));
              }
            }}
            className="inline-flex items-center justify-end gap-2 text-sm font-medium text-[#1F1B18] hover:text-[#A8432A]"
          >
            <span>
              Next: {nextProgramme.numberLabel} · {nextProgramme.title}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
