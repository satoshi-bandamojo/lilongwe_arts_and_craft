import type { Programme } from '../types/lcac';
import { supabase, supabaseConfigurationMessage } from './supabase';
import { getSiteImageUrl } from './siteImages';
import {
  isProgrammeRecord,
  validateDatabaseRecords,
  type ProgrammeRecord,
} from '../utils/databaseRecords';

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
    .order('title', { ascending: true });

  if (error) {
    throw new Error(`Could not load programmes: ${error.message}`);
  }

  const records = validateDatabaseRecords(
    data ?? [],
    isProgrammeRecord,
    'programmes',
  );

  return records.map((record: ProgrammeRecord) => ({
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
