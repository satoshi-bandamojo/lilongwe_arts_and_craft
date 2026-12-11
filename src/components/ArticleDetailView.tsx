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

      {article.itemType === 'event' && (
        <dl className="mt-8 grid gap-3 rounded-sm border border-[#1F1B18]/14 bg-[#FAF7F0] p-5 text-sm sm:grid-cols-2">
          {article.eventStartsAt && (
            <div>
              <dt className="font-semibold text-[#1F1B18]">Starts</dt>
              <dd className="mt-1 text-[#1F1B18]/75">
                {new Date(article.eventStartsAt).toLocaleString()}
              </dd>
            </div>
          )}
          {article.eventEndsAt && (
            <div>
              <dt className="font-semibold text-[#1F1B18]">Ends</dt>
              <dd className="mt-1 text-[#1F1B18]/75">
                {new Date(article.eventEndsAt).toLocaleString()}
              </dd>
            </div>
          )}
          {article.eventLocation && (
            <div>
              <dt className="font-semibold text-[#1F1B18]">Location</dt>
              <dd className="mt-1 text-[#1F1B18]/75">{article.eventLocation}</dd>
            </div>
          )}
          {article.registrationUrl && (
            <div>
              <dt className="font-semibold text-[#1F1B18]">Registration</dt>
              <dd className="mt-1">
                <a
                  href={article.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#A8432A] underline underline-offset-4"
                >
                  Open registration
                </a>
              </dd>
            </div>
          )}
        </dl>
      )}

      <div className="mt-8 space-y-5 text-base text-[#1F1B18]/85 leading-[1.75] max-w-prose">
        {article.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
