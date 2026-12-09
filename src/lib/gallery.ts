import type { GalleryCategory, GalleryItem } from '../types/lcac';
import { getSiteImageUrl } from './siteImages';
import { supabase, supabaseConfigurationMessage } from './supabase';

interface GalleryRecord {
  id: string;
  title: string;
  category: GalleryCategory;
  medium: string;
  caption: string;
  image: string;
  image_alt: string;
  aspect: GalleryItem['aspect'];
}

export async function fetchGalleryItems(): Promise<GalleryItem[]> {
  if (!supabase) {
    throw new Error(supabaseConfigurationMessage);
  }

  const { data, error } = await supabase
    .from('gallery_items')
    .select('id,title,category,medium,caption,image,image_alt,aspect')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('title', { ascending: true });

  if (error) {
    throw new Error(`Could not load gallery items: ${error.message}`);
  }

  return ((data ?? []) as GalleryRecord[]).map((record) => ({
    id: record.id,
    title: record.title,
    category: record.category,
    medium: record.medium,
    caption: record.caption,
    image: getSiteImageUrl(record.image, 'gallery-images'),
    imageAlt: record.image_alt,
    aspect: record.aspect,
  }));
}
