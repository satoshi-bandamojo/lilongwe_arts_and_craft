import { useEffect, useState } from 'react';
import type { NewsArticle } from '../types/lcac';
import { fetchNewsArticles } from '../lib/news';

interface NewsArticlesState {
  articles: NewsArticle[];
  isLoading: boolean;
  error: string | null;
}

export function useNewsArticles(): NewsArticlesState {
  const [state, setState] = useState<NewsArticlesState>({
    articles: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;

    fetchNewsArticles()
      .then((articles) => {
        if (active) {
          setState({ articles, isLoading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            articles: [],
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : 'An unexpected error occurred while loading news and events.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
