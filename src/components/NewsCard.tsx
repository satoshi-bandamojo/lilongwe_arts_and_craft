import { ArrowRight } from 'lucide-react';
import type { NewsArticle } from '../types/lcac';
import { EditorialImage } from './EditorialImage';

interface NewsCardProps {
  article: NewsArticle;
  onSelect: (article: NewsArticle) => void;
}

export function NewsCard({ article, onSelect }: NewsCardProps) {
  return (
    <article className="group flex flex-col bg-[#FAF7F0] border border-[#1F1B18]/14 rounded-sm overflow-hidden">
      {article.image && (
        <div className="aspect-[16/10] overflow-hidden bg-[#E9DFCB]">
          <EditorialImage
            src={article.image}
            alt={article.imageAlt ?? article.title}
            containerClassName="w-full h-full"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#1F1B18]/65 mb-2.5">
          <span className="font-semibold text-[#A8432A]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedAt}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#1F1B18] leading-snug">
          {article.title}
        </h3>
        <p className="mt-2.5 text-sm text-[#1F1B18]/80 leading-relaxed flex-1">
          {article.summary}
        </p>
        <div className="mt-4">
          <button
            type="button"
            onClick={() => onSelect(article)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A8432A] hover:text-[#86331F] cursor-pointer"
          >
            <span>Read update</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
