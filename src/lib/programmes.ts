import type { Programme, ProgrammeCategoryGroup } from '../types/lcac';
import { supabase, supabaseConfigurationMessage } from './supabase';
import { getSiteImageUrl } from './siteImages';

interface ProgrammeRecord {
  id: string;
  slug: string;
  title: string;
  category_group: ProgrammeCategoryGroup;
  short_description: string;
  overview: string;
  skills_taught: string[];
  enterprise_pathways: string[];
  image: string;
  image_alt: string;
}

const PROGRAMME_FIELDS =
  'id,slug,title,category_group,short_description,overview,skills_taught,enterprise_pathways,image,image_alt';

export async function fetchProgrammes(): Promise<Programme[]> {
  if (!supabase) {
    throw new Error(supabaseConfigurationMessage);
  }

  const { data, error } = await supabase
    .from('programmes')
    .select(PROGRAMME_FIELDS)
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('title', { ascending: true });

  if (error) {
    throw new Error(`Could not load programmes: ${error.message}`);
  }

  return ((data ?? []) as ProgrammeRecord[]).map((record) => ({
    id: record.id,
    slug: record.slug,
    title: record.title,
    categoryGroup: record.category_group,
    shortDescription: record.short_description,
    overview: record.overview,
    skillsTaught: record.skills_taught,
    enterprisePathways: record.enterprise_pathways,
    image: getSiteImageUrl(record.image, 'programme-images'),
    imageAlt: record.image_alt,
  }));
}
