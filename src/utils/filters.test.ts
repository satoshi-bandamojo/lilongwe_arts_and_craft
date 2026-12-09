import test from 'node:test';
import assert from 'node:assert/strict';
import type { GalleryItem } from '../types/lcac';
import { filterGalleryItems, filterProgrammes } from './filters';

const programmes = [
  {
    id: 'fine-arts',
    slug: 'fine-arts',
    title: 'Fine Arts',
    categoryGroup: 'Traditional Arts & Crafts' as const,
    shortDescription: 'Drawing and painting',
    overview: 'Fine arts overview',
    skillsTaught: ['Drawing', 'Painting'],
    enterprisePathways: [],
    image: '',
    imageAlt: '',
  },
  {
    id: 'fashion',
    slug: 'fashion-and-textile-design',
    title: 'Fashion and Textile Design',
    categoryGroup: 'Fashion & Design' as const,
    shortDescription: 'Garment making and textile dyeing',
    overview: 'Fashion overview',
    skillsTaught: ['Tailoring', 'Dyeing'],
    enterprisePathways: [],
    image: '',
    imageAlt: '',
  },
  {
    id: 'pottery',
    slug: 'pottery-and-ceramics',
    title: 'Pottery and Ceramics',
    categoryGroup: 'Traditional Arts & Crafts' as const,
    shortDescription: 'Preparing clay and making pottery',
    overview: 'Pottery overview',
    skillsTaught: ['Clay modelling'],
    enterprisePathways: [],
    image: '',
    imageAlt: '',
  },
];

const galleryItems: GalleryItem[] = [
  {
    id: 'basketry',
    title: 'Basketry study',
    category: 'Basketry',
    medium: 'Sisal',
    caption: 'A basketry example.',
    image: '',
    imageAlt: 'Basketry example',
    aspect: 'square',
  },
  {
    id: 'fine-arts',
    title: 'Fine arts study',
    category: 'Fine Arts',
    medium: 'Paint',
    caption: 'A fine arts example.',
    image: '',
    imageAlt: 'Fine arts example',
    aspect: 'wide',
  },
];

test('filterProgrammes filters by category group and search query', () => {
  const all = filterProgrammes(programmes, 'All');
  assert.equal(all.length, 3);

  const fashion = filterProgrammes(programmes, 'Fashion & Design');
  assert.equal(fashion.length, 1);

  const potterySearch = filterProgrammes(programmes, 'All', 'clay');
  assert.equal(potterySearch.length, 1);
  assert.equal(potterySearch[0].slug, 'pottery-and-ceramics');
});

test('filterGalleryItems filters by gallery category cleanly', () => {
  const all = filterGalleryItems(galleryItems, 'All');
  assert.equal(all.length, galleryItems.length);

  const basketry = filterGalleryItems(galleryItems, 'Basketry');
  assert.equal(basketry.length, 1);
  assert.equal(basketry[0].category, 'Basketry');
});
