import test from 'node:test';
import assert from 'node:assert/strict';
import { getStorageObjectPath } from './siteImages';

test('getStorageObjectPath resolves seed route paths to bucket filenames', () => {
  assert.equal(
    getStorageObjectPath('/illustrations/photography-studio.svg', 'programme-images'),
    'photography-studio.svg',
  );
  assert.equal(
    getStorageObjectPath('/src/assets/images/craft_painting_studio_hands_1796198525863.jpg', 'programme-images'),
    'craft_painting_studio_hands_1796198525863.jpg',
  );
  assert.equal(
    getStorageObjectPath('/hero/prog_pottery_ceramics_1795640095183.jpg', 'programme-images'),
    'prog_pottery_ceramics_1795640095183.jpg',
  );
});

test('getStorageObjectPath extracts portable paths from Supabase public URLs', () => {
  assert.equal(
    getStorageObjectPath(
      'https://example.supabase.co/storage/v1/object/public/gallery-images/fine-arts.svg',
      'gallery-images',
    ),
    'fine-arts.svg',
  );
  assert.equal(
    getStorageObjectPath('gallery-images/beadwork.svg', 'gallery-images'),
    'beadwork.svg',
  );
});
