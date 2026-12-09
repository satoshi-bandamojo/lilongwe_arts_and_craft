import { useEffect, useState } from 'react';
import type { GalleryItem } from '../types/lcac';
import { fetchGalleryItems } from '../lib/gallery';

interface GalleryItemsState {
  items: GalleryItem[];
  isLoading: boolean;
  error: string | null;
}

export function useGalleryItems(): GalleryItemsState {
  const [state, setState] = useState<GalleryItemsState>({
    items: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;

    fetchGalleryItems()
      .then((items) => {
        if (active) {
          setState({ items, isLoading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            items: [],
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : 'An unexpected error occurred while loading gallery items.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
