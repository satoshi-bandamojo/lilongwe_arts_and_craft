import { supabase, supabaseConfigurationMessage } from './supabase';
import { getStorageObjectPath } from '../utils/siteImages';

export function getSiteImageUrl(image: string, bucket: string) {
  const imagePath = image.trim();

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  if (imagePath.startsWith('/programme-illustrations/')) {
    return imagePath;
  }

  if (!supabase) {
    throw new Error(supabaseConfigurationMessage);
  }

  const objectPath = getStorageObjectPath(imagePath, bucket);

  return supabase.storage.from(bucket).getPublicUrl(objectPath).data.publicUrl;
}
