import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isGalleryRecord,
  isProgrammeRecord,
  isNewsEventRecord,
  validateDatabaseRecords,
} from './databaseRecords';

test('programme records are validated against the schema', () => {
  assert.equal(
    isProgrammeRecord({
      id: '00000000-0000-0000-0000-000000000001',
      slug: 'fine-arts',
      title: 'Fine Arts',
      category_group: 'Traditional Arts & Crafts',
      short_description: 'Drawing and painting',
      overview: 'A practical arts programme.',
      skills_taught: ['Drawing'],
      enterprise_pathways: ['Exhibitions'],
      image: 'fine-arts.svg',
      image_alt: 'Fine arts illustration',
    }),
    true,
  );

  assert.equal(
    isProgrammeRecord({
      id: '1',
      slug: 'Fine Arts',
      title: '',
      category_group: 'Unknown',
      short_description: '',
      overview: '',
      skills_taught: 'Drawing',
      enterprise_pathways: [],
      image: '',
      image_alt: '',
    }),
    false,
  );
});

test('gallery records are validated against categories and aspect values', () => {
  assert.equal(
    isGalleryRecord({
      id: '00000000-0000-0000-0000-000000000002',
      title: 'Basketry Concept',
      category: 'Basketry',
      medium: 'Digital illustration',
      caption: 'A proposed basketry programme illustration.',
      image: 'basketry.svg',
      image_alt: 'Basketry illustration',
      aspect: 'tall',
    }),
    true,
  );

  assert.equal(
    isGalleryRecord({
      id: '2',
      title: 'Invalid',
      category: 'Unknown',
      medium: 'Image',
      caption: 'Invalid',
      image: 'invalid.svg',
      image_alt: 'Invalid',
      aspect: 'panorama',
    }),
    false,
  );
});

test('news event records require valid optional column shapes', () => {
  assert.equal(
    isNewsEventRecord({
      id: '00000000-0000-0000-0000-000000000003',
      slug: 'craft-market',
      item_type: 'event',
      title: 'Craft Market',
      category: 'Craft Markets',
      summary: 'A community craft market.',
      body: ['Visitors can meet local makers.'],
      image: null,
      image_alt: null,
      event_starts_at: '2027-02-10T09:00:00Z',
      event_ends_at: null,
      event_location: 'Mtandire',
      registration_url: null,
      published_at: '2026-12-11T10:30:00Z',
    }),
    true,
  );
});

test('validateDatabaseRecords rejects non-array and malformed results', () => {
  assert.throws(
    () =>
      validateDatabaseRecords(
        { title: 'not-an-array' },
        isProgrammeRecord,
        'programmes',
      ),
    /invalid result/,
  );

  assert.throws(
    () =>
      validateDatabaseRecords(
        [{ title: 'missing fields' }],
        isGalleryRecord,
        'gallery_items',
      ),
    /did not match/,
  );
});
