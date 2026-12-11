import { useState } from 'react';
import { CalendarOff } from 'lucide-react';
import { NEWS_CATEGORIES } from '../data/news';
import type { NewsArticle, NewsCategory } from '../types/lcac';
import { filterNewsArticles } from '../utils/filters';
import { useNewsArticles } from '../hooks/useNewsArticles';
import { ArticleDetailView } from '../components/ArticleDetailView';
import { Button } from '../components/Button';
import { HeroSection } from '../components/HeroSection';
import { NewsCard } from '../components/NewsCard';

interface NewsPageProps {
  onNavigate: (path: string) => void;
}

export function NewsPage({ onNavigate }: NewsPageProps) {
  const { articles, isLoading, error } = useNewsArticles();
  const [selectedCategory, setSelectedCategory] = useState<
    NewsCategory | 'All'
  >('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const filteredArticles = filterNewsArticles(articles, selectedCategory);

  return (
    <div>
      <HeroSection
        kicker="Dispatches & Community Calendar"
        title="News & Events."
        description="Updates from LCAC will be published here after the institution is established and its programmes begin."
        note="Pre-Establishment Status: Because LCAC is currently a proposed institution, no scheduled events, dates, or published announcements are active yet."
      />

      <section className="py-12 sm:py-16 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {activeArticle ? (
            <ArticleDetailView
              article={activeArticle}
              onBack={() => setActiveArticle(null)}
            />
          ) : (
            <>
              <div
                role="group"
                aria-label="Filter announcements and events by category"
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
                  All Updates
                </button>
                {NEWS_CATEGORIES.map((category) => (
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

              {isLoading ? (
                <p
                  role="status"
                  className="p-10 rounded-sm bg-[#FAF7F0] text-center text-sm text-[#1F1B18]/75"
                >
                  Loading news and events...
                </p>
              ) : error ? (
                <p
                  role="alert"
                  className="p-10 rounded-sm bg-[#FAF7F0] border border-[#A8432A]/30 text-center text-sm text-[#A8432A]"
                >
                  {error}
                </p>
              ) : filteredArticles.length === 0 ? (
                <div className="p-10 sm:p-12 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 text-center max-w-3xl mx-auto space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#E9DFCB] text-[#A8432A]">
                    <CalendarOff className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1B18]">
                    No Published {selectedCategory === 'All' ? 'News or Events' : selectedCategory} Yet
                  </h2>
                  <p className="text-sm sm:text-base text-[#1F1B18]/80 leading-relaxed max-w-xl mx-auto">
                    LCAC is in the pre-establishment phase in Mtandire Township, Lilongwe.
                    This page will remain without news or events until official dates and activities are confirmed.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <Button
                      href="/contact"
                      onNavigate={onNavigate}
                      variant="primary"
                      size="md"
                    >
                      Register Establishment Interest
                    </Button>
                    {selectedCategory !== 'All' && (
                      <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={() => setSelectedCategory('All')}
                      >
                        View All Categories
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      onSelect={setActiveArticle}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

    </div>
  );
}
