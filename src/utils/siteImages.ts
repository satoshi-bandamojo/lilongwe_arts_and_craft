export function getStorageObjectPath(image: string, bucket: string): string {
  const imagePath = image.trim();
  const escapedBucket = bucket.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const publicUrlMatch = imagePath.match(
    new RegExp(`/storage/v1/object/public/${escapedBucket}/(.+)$`, 'i'),
  );
  if (publicUrlMatch) {
    return publicUrlMatch[1];
  }

  const bucketPrefixMatch = imagePath.match(
    new RegExp(`^/?${escapedBucket}/(.+)$`, 'i'),
  );
  if (bucketPrefixMatch) {
    return bucketPrefixMatch[1];
  }

  return imagePath
    .replace(/^\/src\/assets\/images\//, '')
    .replace(/^\/(?:hero|illustrations)\//, '')
    .replace(/^\/+/, '');
}
