import type { NewsArticle } from '../types/lcac';
import { getSiteImageUrl } from './siteImages';
import { supabase, supabaseConfigurationMessage } from './supabase';
import { formatNewsDate } from '../utils/news';
import {
  isNewsEventRecord,
  validateDatabaseRecords,
  type NewsEventRecord,
} from '../utils/databaseRecords';

const NEWS_EVENT_FIELDS =
  'id,slug,item_type,title,category,summary,body,image,image_alt,event_starts_at,event_ends_at,event_location,registration_url,published_at';

export function mapNewsEventRecord(record: NewsEventRecord): NewsArticle {
  return {
    id: record.id,
    slug: record.slug,
    title: record.title,
    category: record.category,
    summary: record.summary,
    body: record.body ?? [],
    publishedAt: formatNewsDate(record.published_at),
    image: record.image
      ? getSiteImageUrl(record.image, 'event-news-images')
      : undefined,
    imageAlt: record.image_alt ?? undefined,
    itemType: record.item_type,
    eventStartsAt: record.event_starts_at ?? undefined,
    eventEndsAt: record.event_ends_at ?? undefined,
    eventLocation: record.event_location ?? undefined,
    registrationUrl: record.registration_url ?? undefined,
  };
}

export async function fetchNewsArticles(): Promise<NewsArticle[]> {
  if (!supabase) {
    throw new Error(supabaseConfigurationMessage);
  }

  const { data, error } = await supabase
    .from('news_events')
    .select(NEWS_EVENT_FIELDS)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false });

  if (error) {
    throw new Error(`Could not load news and events: ${error.message}`);
  }

  const records = validateDatabaseRecords(
    data ?? [],
    isNewsEventRecord,
    'news_events',
  );

  return records.map((record: NewsEventRecord) => mapNewsEventRecord(record));
}
