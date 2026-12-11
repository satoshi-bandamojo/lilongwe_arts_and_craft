import type {
  GalleryCategory,
  GalleryItem,
  NewsCategory,
  ProgrammeCategoryGroup,
} from '../types/lcac';

const PROGRAMME_CATEGORY_GROUPS: ProgrammeCategoryGroup[] = [
  'Traditional Arts & Crafts',
  'Fashion & Design',
  'Digital & Media Arts',
  'Music & Performing Arts',
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Fine Arts',
  'Wood Craft',
  'Pottery and Ceramics',
  'Fashion and Textile Design',
  'Leather Craft',
  'Metal Art',
  'Basketry',
  'Beadwork',
  'Recycling Art',
  'Digital Arts',
  'Music and Performing Arts',
];

const NEWS_CATEGORIES: NewsCategory[] = [
  'Institutional Announcements',
  'Art Exhibitions',
  'Craft Markets',
  'Workshops',
  'Art Festivals',
  'Community Initiatives',
  'Partnership Announcements',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown, maxLength: number): value is string {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    value.trim().length <= maxLength
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export interface ProgrammeRecord {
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

export interface GalleryRecord {
  id: string;
  title: string;
  category: GalleryCategory;
  medium: string;
  caption: string;
  image: string;
  image_alt: string;
  aspect: GalleryItem['aspect'];
}

export interface NewsEventRecord {
  id: string;
  slug: string;
  item_type: 'news' | 'event';
  title: string;
  category: NewsCategory;
  summary: string;
  body: string[];
  image: string | null;
  image_alt: string | null;
  event_starts_at: string | null;
  event_ends_at: string | null;
  event_location: string | null;
  registration_url: string | null;
  published_at: string;
}

export function isProgrammeRecord(value: unknown): value is ProgrammeRecord {
  if (!isRecord(value)) return false;

  return (
    isNonEmptyString(value.id, 36) &&
    isNonEmptyString(value.slug, 100) &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) &&
    isNonEmptyString(value.title, 150) &&
    typeof value.category_group === 'string' &&
    PROGRAMME_CATEGORY_GROUPS.includes(value.category_group as ProgrammeCategoryGroup) &&
    isNonEmptyString(value.short_description, 500) &&
    isNonEmptyString(value.overview, 10000) &&
    isStringArray(value.skills_taught) &&
    isStringArray(value.enterprise_pathways) &&
    isNonEmptyString(value.image, 2048) &&
    isNonEmptyString(value.image_alt, 500)
  );
}

export function isGalleryRecord(value: unknown): value is GalleryRecord {
  if (!isRecord(value)) return false;

  return (
    isNonEmptyString(value.id, 36) &&
    isNonEmptyString(value.title, 200) &&
    typeof value.category === 'string' &&
    GALLERY_CATEGORIES.includes(value.category as GalleryCategory) &&
    isNonEmptyString(value.medium, 500) &&
    isNonEmptyString(value.caption, 1000) &&
    isNonEmptyString(value.image, 2048) &&
    isNonEmptyString(value.image_alt, 500) &&
    (value.aspect === 'wide' ||
      value.aspect === 'square' ||
      value.aspect === 'tall')
  );
}

export function isNewsEventRecord(value: unknown): value is NewsEventRecord {
  if (!isRecord(value)) return false;

  return (
    isNonEmptyString(value.id, 36) &&
    isNonEmptyString(value.slug, 100) &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) &&
    (value.item_type === 'news' || value.item_type === 'event') &&
    isNonEmptyString(value.title, 200) &&
    typeof value.category === 'string' &&
    NEWS_CATEGORIES.includes(value.category as NewsCategory) &&
    isNonEmptyString(value.summary, 1000) &&
    isStringArray(value.body) &&
    (value.image === null || isNonEmptyString(value.image, 2048)) &&
    (value.image_alt === null || isNonEmptyString(value.image_alt, 500)) &&
    (value.event_starts_at === null ||
      isNonEmptyString(value.event_starts_at, 100)) &&
    (value.event_ends_at === null ||
      isNonEmptyString(value.event_ends_at, 100)) &&
    (value.event_location === null ||
      isNonEmptyString(value.event_location, 300)) &&
    (value.registration_url === null ||
      isNonEmptyString(value.registration_url, 2048)) &&
    isNonEmptyString(value.published_at, 100)
  );
}

export function validateDatabaseRecords<T>(
  data: unknown,
  validator: (value: unknown) => value is T,
  tableName: string,
): T[] {
  if (!Array.isArray(data)) {
    throw new Error(`Could not read ${tableName}: the database returned an invalid result.`);
  }

  const invalidRow = data.find((row) => !validator(row));
  if (invalidRow !== undefined) {
    throw new Error(
      `Could not read ${tableName}: a row did not match the expected database schema.`,
    );
  }

  return data as T[];
}
