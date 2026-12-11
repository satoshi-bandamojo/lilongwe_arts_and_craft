export type PageKey =
  | 'home'
  | 'about'
  | 'programmes'
  | 'programme-detail'
  | 'gallery'
  | 'news'
  | 'partnerships'
  | 'contact'
  | 'terms'
  | 'privacy'
  | 'admin';

export interface RouteMatch {
  page: PageKey;
  programmeSlug?: string;
}

export interface NavItem {
  label: string;
  path: string;
  pageKey: PageKey;
}

export type ProgrammeCategoryGroup =
  | 'Traditional Arts & Crafts'
  | 'Fashion & Design'
  | 'Digital & Media Arts'
  | 'Music & Performing Arts';

export interface Programme {
  id: string;
  slug: string;
  title: string;
  categoryGroup: ProgrammeCategoryGroup;
  shortDescription: string;
  overview: string;
  skillsTaught: string[];
  enterprisePathways: string[];
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | 'Fine Arts'
  | 'Wood Craft'
  | 'Pottery and Ceramics'
  | 'Fashion and Textile Design'
  | 'Leather Craft'
  | 'Metal Art'
  | 'Basketry'
  | 'Beadwork'
  | 'Recycling Art'
  | 'Digital Arts'
  | 'Music and Performing Arts';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  medium: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'square' | 'tall';
}

export type NewsCategory =
  | 'Institutional Announcements'
  | 'Art Exhibitions'
  | 'Craft Markets'
  | 'Workshops'
  | 'Art Festivals'
  | 'Community Initiatives'
  | 'Partnership Announcements';

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  category: NewsCategory;
  summary: string;
  body: string[];
  publishedAt: string;
  image?: string;
  imageAlt?: string;
  itemType?: 'news' | 'event';
  eventStartsAt?: string;
  eventEndsAt?: string;
  eventLocation?: string;
  registrationUrl?: string;
}

export type EnquiryCategory =
  | 'Programme enquiry'
  | 'General enquiry'
  | 'Partnership opportunity'
  | 'Sponsorship'
  | 'Volunteering'
  | 'Other';

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  category: EnquiryCategory | '';
  programmeSlug: string;
  message: string;
}

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  category?: string;
  programmeSlug?: string;
  message?: string;
}
