import { supabase, supabaseConfigurationMessage } from './supabase';

export function getSiteImageUrl(image: string, bucket: string) {
  const imagePath = image.trim();

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  if (!supabase) {
    throw new Error(supabaseConfigurationMessage);
  }

  const bucketPathPrefix = `/storage/v1/object/public/${bucket}/`;
  if (imagePath.startsWith(bucketPathPrefix)) {
    return supabase.storage
      .from(bucket)
      .getPublicUrl(imagePath.slice(bucketPathPrefix.length))
      .data.publicUrl;
  }

  const objectPath = imagePath
    .replace(/^\/src\/assets\/images\//, '')
    .replace(/^\/(?:hero|illustrations)\//, '')
    .replace(/^\/+/, '');

  return supabase.storage.from(bucket).getPublicUrl(objectPath).data.publicUrl;
}
