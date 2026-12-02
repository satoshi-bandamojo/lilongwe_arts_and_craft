import { ArrowLeft } from 'lucide-react';
import type { NewsArticle } from '../types/lcac';
import { EditorialImage } from './EditorialImage';

interface ArticleDetailViewProps {
  article: NewsArticle;
  onBack: () => void;
}

export function ArticleDetailView({ article, onBack }: ArticleDetailViewProps) {
  return (
    <article className="max-w-3xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8432A] hover:text-[#86331F] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to News &amp; Events</span>
      </button>

      <div className="text-xs text-[#1F1B18]/70 mb-3">
        <span className="font-semibold text-[#A8432A]">{article.category}</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>{article.publishedAt}</span>
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1B18] leading-tight">
        {article.title}
      </h2>

      {article.image && (
        <div className="mt-8 aspect-[16/9] rounded-sm overflow-hidden border border-[#1F1B18]/14">
          <EditorialImage
            src={article.image}
            alt={article.imageAlt ?? article.title}
            containerClassName="w-full h-full"
          />
        </div>
      )}

      <div className="mt-8 space-y-5 text-base text-[#1F1B18]/85 leading-[1.75] max-w-prose">
        {article.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
