import { useState } from 'react';
import { Search } from 'lucide-react';
import { PROGRAMME_CATEGORIES } from '../data/programmes';
import { BEYOND_SKILLS_PILLARS, ENTREPRENEURSHIP_TOPICS, LIFE_SKILLS_TOPICS } from '../data/site';
import { useProgrammes } from '../hooks/useProgrammes';
import type { ProgrammeCategoryGroup } from '../types/lcac';
import { filterProgrammes } from '../utils/filters';
import { CraftPatternStrip } from '../components/CraftPatternStrip';
import { HeroSection } from '../components/HeroSection';
import { ProgrammeCard } from '../components/ProgrammeCard';
import { SectionHeading } from '../components/SectionHeading';

interface ProgrammesPageProps {
  onNavigate: (path: string) => void;
}

export function ProgrammesPage({ onNavigate }: ProgrammesPageProps) {
  const { programmes, isLoading, error } = useProgrammes();
  const [selectedCategory, setSelectedCategory] = useState<
    ProgrammeCategoryGroup | 'All'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterProgrammes(programmes, selectedCategory, searchQuery);

  return (
    <div>
      <HeroSection
        kicker="Proposed Creative Curriculum"
        title="Creative & Craft Disciplines."
        description="Browse the proposed disciplines, from traditional Malawian crafts to fashion, digital media and performing arts."
        note="Proposed Curriculum Notice: Course durations, tuition or bursary structures, admission criteria, and intake dates are not yet confirmed and will be determined as LCAC progresses toward establishment."
      />

      {/* Filter Toolbar & Grid */}
      <section className="py-12 sm:py-16 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter programmes by category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                aria-pressed={selectedCategory === 'All'}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                  selectedCategory === 'All'
                    ? 'bg-[#1A2E4C] text-[#F4EFE4]'
                    : 'bg-[#FAF7F0] text-[#1F1B18] border border-[#1F1B18]/16 hover:border-[#1A2E4C]'
                }`}
              >
                All Disciplines
              </button>
              {PROGRAMME_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                    selectedCategory === category
                      ? 'bg-[#A8432A] text-[#F4EFE4]'
                      : 'bg-[#FAF7F0] text-[#1F1B18] border border-[#1F1B18]/16 hover:border-[#A8432A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="programme-search" className="sr-only">
                Search creative disciplines or skills
              </label>
              <Search
                className="w-4 h-4 text-[#1F1B18]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="programme-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search discipline or skill..."
                className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/20 text-sm text-[#1F1B18] placeholder:text-[#1F1B18]/50 focus:border-[#254D8F] focus:outline-none min-h-[42px]"
              />
            </div>
          </div>

          {isLoading ? (
            <p role="status" className="p-10 rounded-sm bg-[#FAF7F0] text-center text-sm text-[#1F1B18]/75">
              Loading programmes...
            </p>
          ) : error ? (
            <p role="alert" className="p-10 rounded-sm bg-[#FAF7F0] border border-[#A8432A]/30 text-center text-sm text-[#A8432A]">
              {error}
            </p>
          ) : filtered.length === 0 ? (
            <div className="p-10 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 text-center">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                {programmes.length === 0 ? 'No programmes are currently available' : 'No matching disciplines found'}
              </h2>
              <p className="mt-2 text-sm text-[#1F1B18]/75">
                {programmes.length === 0
                  ? 'Please check back later for published programme information.'
                  : 'Try clearing your search term or selecting “All Disciplines”.'}
              </p>
              {programmes.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-sm bg-[#A8432A] text-[#F4EFE4] text-sm font-medium cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filtered.map((programme) => (
                <ProgrammeCard
                  key={programme.id}
                  programme={programme}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Complementary Core Training: Entrepreneurship & Life Skills */}
      <section className="py-16 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="Integrated Core Modules"
            title="Entrepreneurship & Life Skills Alongside Every Studio"
            description="LCAC proposes to pair each technical discipline with practical business and life skills learning."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-7 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/14 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#A8432A]">
                Module A · Enterprise Readiness
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                Entrepreneurship Training
              </h3>
              <p className="text-sm text-[#1F1B18]/80 leading-relaxed">
                Equipping emerging makers and artists to price sustainably, build recognisable
                brands, reach digital customers, and prepare products for regional and export trade.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#1F1B18]">
                {ENTREPRENEURSHIP_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-center gap-2">
                    <span className="text-[#A8432A]" aria-hidden="true">•</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/14 space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#2D6A4F]">
                Module B · Holistic Development
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                Life Skills Programme
              </h3>
              <p className="text-sm text-[#1F1B18]/80 leading-relaxed">
                Supporting young people’s health, confidence, communication, and community
                leadership across Mtandire Township.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#1F1B18]">
                {LIFE_SKILLS_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-center gap-2">
                    <span className="text-[#2D6A4F]" aria-hidden="true">•</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <CraftPatternStrip variant="bead-row" />

          <div className="space-y-8">
            <SectionHeading
              kicker="Beyond Creative Skills"
              title="Innovation Hub, Incubation & Market Pathways"
              description="The proposed LCAC model links practical studio training with material experimentation, cooperative enterprise support, and buyer connections."
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {BEYOND_SKILLS_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-6 sm:p-7 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/14 flex flex-col space-y-3"
                >
                  <p className="font-serif text-xl font-semibold text-[#A8432A] tabular-nums">
                    {pillar.number}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1B18]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#1F1B18]/80 leading-relaxed flex-1">
                    {pillar.summary}
                  </p>
                  <ul className="pt-3 border-t border-[#1F1B18]/10 space-y-1.5 text-xs text-[#1A2E4C] font-medium">
                    {pillar.points.map((point) => (
                      <li key={point}>• {point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
